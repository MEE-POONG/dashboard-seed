import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface FraudCheckRequest {
  type: 'bid' | 'post_creation' | 'file_upload';
  resource_id?: string;
  metadata?: Record<string, any>;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get user from JWT
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );

    if (authError || !user) {
      throw new Error('Invalid authentication');
    }

    const requestData: FraudCheckRequest = await req.json();
    const userId = user.id;
    const now = new Date();
    const oneHour = new Date(now.getTime() - 60 * 60 * 1000);
    const oneDay = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    let fraudScore = 0;
    const reasons: string[] = [];

    // Rate limiting checks based on type
    switch (requestData.type) {
      case 'bid': {
        // Check bid frequency
        const { count: recentBids } = await supabase
          .from('audit_logs')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', userId)
          .eq('action', 'bid_placed')
          .gte('created_at', oneHour.toISOString());

        if (recentBids && recentBids > 50) {
          fraudScore += 80;
          reasons.push('Excessive bidding frequency');
        }

        // Check for bid pattern anomalies
        const { data: userBids } = await supabase
          .from('audit_logs')
          .select('metadata')
          .eq('user_id', userId)
          .eq('action', 'bid_placed')
          .gte('created_at', oneDay.toISOString())
          .order('created_at', { ascending: false })
          .limit(10);

        if (userBids && userBids.length > 5) {
          // Check for rapid successive bids (potential bot behavior)
          const timestamps = userBids.map(bid => new Date(bid.metadata?.timestamp || 0));
          let rapidBids = 0;
          
          for (let i = 1; i < timestamps.length; i++) {
            const timeDiff = timestamps[i-1].getTime() - timestamps[i].getTime();
            if (timeDiff < 1000) { // Less than 1 second between bids
              rapidBids++;
            }
          }
          
          if (rapidBids > 3) {
            fraudScore += 60;
            reasons.push('Suspiciously rapid bidding pattern');
          }
        }
        break;
      }

      case 'post_creation': {
        // Check post frequency
        const { count: recentPosts } = await supabase
          .from('news_posts')
          .select('*', { count: 'exact', head: true })
          .eq('author_id', userId)
          .gte('created_at', oneHour.toISOString());

        if (recentPosts && recentPosts > 10) {
          fraudScore += 70;
          reasons.push('Excessive post creation');
        }

        // Check for content similarity (basic duplicate detection)
        if (requestData.metadata?.content) {
          const { data: recentUserPosts } = await supabase
            .from('news_posts')
            .select('content')
            .eq('author_id', userId)
            .gte('created_at', oneDay.toISOString())
            .limit(5);

          if (recentUserPosts) {
            const newContent = requestData.metadata.content.toLowerCase();
            const similarPosts = recentUserPosts.filter(post => {
              const similarity = calculateSimilarity(newContent, post.content.toLowerCase());
              return similarity > 0.8; // 80% similarity threshold
            });

            if (similarPosts.length > 0) {
              fraudScore += 50;
              reasons.push('Duplicate or very similar content detected');
            }
          }
        }
        break;
      }

      case 'file_upload': {
        // Check upload frequency
        const { count: recentUploads } = await supabase
          .from('audit_logs')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', userId)
          .eq('action', 'file_uploaded')
          .gte('created_at', oneHour.toISOString());

        if (recentUploads && recentUploads > 20) {
          fraudScore += 60;
          reasons.push('Excessive file uploads');
        }
        break;
      }
    }

    // Account age check
    const { data: profile } = await supabase
      .from('profiles')
      .select('created_at')
      .eq('user_id', userId)
      .single();

    if (profile) {
      const accountAge = now.getTime() - new Date(profile.created_at).getTime();
      const daysOld = accountAge / (1000 * 60 * 60 * 24);
      
      if (daysOld < 1) {
        fraudScore += 30;
        reasons.push('Very new account');
      }
    }

    // Determine action based on fraud score
    let action: 'allow' | 'flag' | 'block' = 'allow';
    
    if (fraudScore >= 80) {
      action = 'block';
    } else if (fraudScore >= 50) {
      action = 'flag';
    }

    // Log the fraud check
    await supabase.from('audit_logs').insert({
      user_id: userId,
      action: 'fraud_check',
      resource_type: requestData.type,
      resource_id: requestData.resource_id,
      metadata: {
        fraud_score: fraudScore,
        reasons,
        action,
        ip_address: req.headers.get('CF-Connecting-IP') || 'unknown'
      }
    });

    console.log(`Fraud check for user ${userId}: score ${fraudScore}, action ${action}`);

    return new Response(
      JSON.stringify({
        success: true,
        fraud_score: fraudScore,
        action,
        reasons,
        allowed: action === 'allow'
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error in fraud-detection:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Internal server error',
        success: false 
      }),
      { 
        status: 400,
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
})

// Simple similarity calculation using Levenshtein distance
function calculateSimilarity(str1: string, str2: string): number {
  const len1 = str1.length;
  const len2 = str2.length;
  
  if (len1 === 0) return len2 === 0 ? 1 : 0;
  if (len2 === 0) return 0;

  const matrix: number[][] = [];
  
  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  
  const maxLen = Math.max(len1, len2);
  return 1 - matrix[len1][len2] / maxLen;
}
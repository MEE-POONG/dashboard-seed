-- Supabase seed script for development data
-- This script populates the database with sample data for testing

-- Insert sample tags
INSERT INTO public.tags (name, color, description, is_system_tag) VALUES
('Featured', '#FF6B6B', 'Featured content', true),
('Popular', '#4ECDC4', 'Popular among users', true),
('New', '#45B7D1', 'Recently added', true),
('Premium', '#96CEB4', 'Premium content', true),
('Community', '#FFEAA7', 'Community created', false);

-- Insert sample profiles (these would normally be created via auth triggers)
INSERT INTO public.profiles (user_id, username, display_name, bio, role) VALUES
('11111111-1111-1111-1111-111111111111', 'admin_user', 'Admin User', 'System administrator', 'admin'),
('22222222-2222-2222-2222-222222222222', 'john_doe', 'John Doe', 'Avid collector and seller', 'user'),
('33333333-3333-3333-3333-333333333333', 'jane_smith', 'Jane Smith', 'Art enthusiast and curator', 'user'),
('44444444-4444-4444-4444-444444444444', 'mike_wilson', 'Mike Wilson', 'Professional photographer', 'user');

-- Insert sample guilds
INSERT INTO public.guilds (id, name, display_name, description, motto, is_public, created_by) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'art_collectors', 'Art Collectors Guild', 'A community for art enthusiasts and collectors', 'Collecting beauty, one piece at a time', true, '22222222-2222-2222-2222-222222222222'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'photographers', 'Photography Masters', 'Professional and amateur photographers', 'Capturing moments, creating memories', true, '44444444-4444-4444-4444-444444444444');

-- Insert guild members
INSERT INTO public.guild_members (guild_id, user_id, role) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 'leader'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333', 'member'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '44444444-4444-4444-4444-444444444444', 'leader'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'member');

-- Insert sample chat rooms
INSERT INTO public.chat_rooms (id, name, description, guild_id, created_by) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'General Discussion', 'Main chat for art collectors', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Photography Tips', 'Share techniques and tips', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '44444444-4444-4444-4444-444444444444');

-- Insert sample news posts
INSERT INTO public.news_posts (id, title, content, excerpt, author_id, guild_id, is_published, is_featured, post_type) VALUES
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Welcome to Art Collectors Guild', 'Welcome to our amazing community of art lovers! Here you can share your collections, discover new pieces, and connect with fellow enthusiasts.', 'Welcome to our art community!', '22222222-2222-2222-2222-222222222222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', true, true, 'news'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Photography Contest Announcement', 'We are excited to announce our monthly photography contest! Submit your best shots and win amazing prizes.', 'Monthly photography contest is here!', '44444444-4444-4444-4444-444444444444', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', true, false, 'news');

-- Insert sample messages
INSERT INTO public.messages (id, room_id, sender_id, content) VALUES
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'Hello everyone! Welcome to the Art Collectors Guild chat.'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'cccccccc-cccc-cccc-cccc-cccccccccccc', '33333333-3333-3333-3333-333333333333', 'Thank you! Excited to be here and share my collection.'),
('iiiiiiii-iiii-iiii-iiii-iiiiiiiiiiii', 'dddddddd-dddd-dddd-dddd-dddddddddddd', '44444444-4444-4444-4444-444444444444', 'Welcome to Photography Tips! Feel free to ask questions and share your work.');

-- Insert sample trophies
INSERT INTO public.trophies (id, name, description, category, rarity, requirements) VALUES
('jjjjjjjj-jjjj-jjjj-jjjj-jjjjjjjjjjjj', 'First Post', 'Created your first post in the community', 'achievement', 1, '{"posts_created": 1}'),
('kkkkkkkk-kkkk-kkkk-kkkk-kkkkkkkkkkkk', 'Guild Leader', 'Successfully created and lead a guild', 'achievement', 3, '{"guild_created": 1, "members_recruited": 5}'),
('llllllll-llll-llll-llll-llllllllllll', 'Active Member', 'Posted 10 messages in guild chats', 'social', 2, '{"messages_sent": 10}');

-- Insert sample user trophies
INSERT INTO public.user_trophies (user_id, trophy_id) VALUES
('22222222-2222-2222-2222-222222222222', 'jjjjjjjj-jjjj-jjjj-jjjj-jjjjjjjjjjjj'),
('22222222-2222-2222-2222-222222222222', 'kkkkkkkk-kkkk-kkkk-kkkk-kkkkkkkkkkkk'),
('44444444-4444-4444-4444-444444444444', 'jjjjjjjj-jjjj-jjjj-jjjj-jjjjjjjjjjjj'),
('44444444-4444-4444-4444-444444444444', 'kkkkkkkk-kkkk-kkkk-kkkk-kkkkkkkkkkkk');

-- Insert sample user tags
INSERT INTO public.user_tags (user_id, tag_id) VALUES
('22222222-2222-2222-2222-222222222222', (SELECT id FROM public.tags WHERE name = 'Featured' LIMIT 1)),
('33333333-3333-3333-3333-333333333333', (SELECT id FROM public.tags WHERE name = 'Popular' LIMIT 1)),
('44444444-4444-4444-4444-444444444444', (SELECT id FROM public.tags WHERE name = 'Premium' LIMIT 1));

-- Insert sample audit logs
INSERT INTO public.audit_logs (user_id, action, resource_type, resource_id, metadata) VALUES
('22222222-2222-2222-2222-222222222222', 'guild_created', 'guild', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '{"guild_name": "Art Collectors Guild"}'),
('44444444-4444-4444-4444-444444444444', 'guild_created', 'guild', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '{"guild_name": "Photography Masters"}'),
('33333333-3333-3333-3333-333333333333', 'guild_joined', 'guild', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '{"guild_name": "Art Collectors Guild"}');

-- Update guild member counts
UPDATE public.guilds SET member_count = (
  SELECT COUNT(*) FROM public.guild_members WHERE guild_id = guilds.id
);
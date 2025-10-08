import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Edit2, Save, User, Settings } from "lucide-react";

interface Profile {
  id: string;
  user_id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string;
  cover_url: string;
  role: string;
  theme: string;
  social_links: any;
  created_at: string;
  updated_at: string;
}

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    display_name: "",
    bio: "",
    avatar_url: "",
    cover_url: ""
  });

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user?.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setProfile(data);
        setFormData({
          username: data.username || "",
          display_name: data.display_name || "",
          bio: data.bio || "",
          avatar_url: data.avatar_url || "",
          cover_url: data.cover_url || ""
        });
      }
    } catch (error: any) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลโปรไฟล์ได้",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .update({
          username: formData.username,
          display_name: formData.display_name,
          bio: formData.bio,
          avatar_url: formData.avatar_url,
          cover_url: formData.cover_url,
        })
        .eq("user_id", user.id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      setEditing(false);
      toast({
        title: "สำเร็จ",
        description: "อัปเดตโปรไฟล์เรียบร้อยแล้ว",
      });
    } catch (error: any) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message || "ไม่สามารถอัปเดตโปรไฟล์ได้",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-48 bg-muted rounded-lg"></div>
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">ไม่พบข้อมูลโปรไฟล์</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-6">
      {/* Cover Image & Avatar */}
      <div className="relative">
        <div 
          className="h-48 rounded-lg bg-gradient-to-r from-primary/20 to-primary/10 bg-cover bg-center"
          style={{
            backgroundImage: profile.cover_url ? `url(${profile.cover_url})` : undefined
          }}
        />
        <div className="absolute -bottom-12 left-8">
          <Avatar className="h-24 w-24 border-4 border-background">
            <AvatarImage src={profile.avatar_url} />
            <AvatarFallback className="text-2xl">
              {profile.display_name?.[0] || profile.username?.[0] || "U"}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="absolute bottom-4 right-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(!editing)}
            className="bg-background/80 backdrop-blur-sm"
          >
            {editing ? <Save className="h-4 w-4 mr-2" /> : <Edit2 className="h-4 w-4 mr-2" />}
            {editing ? "บันทึก" : "แก้ไข"}
          </Button>
        </div>
      </div>

      <div className="pt-16">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList>
            <TabsTrigger value="profile">
              <User className="h-4 w-4 mr-2" />
              โปรไฟล์
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              การตั้งค่า
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>ข้อมูลโปรไฟล์</CardTitle>
                <CardDescription>
                  จัดการข้อมูลส่วนตัวของคุณ
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="username">ชื่อผู้ใช้</Label>
                    {editing ? (
                      <Input
                        id="username"
                        value={formData.username}
                        onChange={(e) => handleInputChange("username", e.target.value)}
                        placeholder="ชื่อผู้ใช้"
                      />
                    ) : (
                      <p className="px-3 py-2 bg-muted rounded-md">{profile.username}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="display_name">ชื่อที่แสดง</Label>
                    {editing ? (
                      <Input
                        id="display_name"
                        value={formData.display_name}
                        onChange={(e) => handleInputChange("display_name", e.target.value)}
                        placeholder="ชื่อที่แสดง"
                      />
                    ) : (
                      <p className="px-3 py-2 bg-muted rounded-md">{profile.display_name || "-"}</p>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="bio">เกี่ยวกับคุณ</Label>
                    {editing ? (
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        placeholder="เขียนเกี่ยวกับตัวคุณ..."
                        rows={3}
                      />
                    ) : (
                      <p className="px-3 py-2 bg-muted rounded-md min-h-[80px]">
                        {profile.bio || "ยังไม่มีข้อมูล"}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="avatar_url">URL รูปโปรไฟล์</Label>
                    {editing ? (
                      <Input
                        id="avatar_url"
                        value={formData.avatar_url}
                        onChange={(e) => handleInputChange("avatar_url", e.target.value)}
                        placeholder="https://example.com/avatar.jpg"
                      />
                    ) : (
                      <p className="px-3 py-2 bg-muted rounded-md text-sm break-all">
                        {profile.avatar_url || "-"}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cover_url">URL รูปปก</Label>
                    {editing ? (
                      <Input
                        id="cover_url"
                        value={formData.cover_url}
                        onChange={(e) => handleInputChange("cover_url", e.target.value)}
                        placeholder="https://example.com/cover.jpg"
                      />
                    ) : (
                      <p className="px-3 py-2 bg-muted rounded-md text-sm break-all">
                        {profile.cover_url || "-"}
                      </p>
                    )}
                  </div>
                </div>

                {editing && (
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleUpdateProfile} disabled={loading}>
                      <Save className="h-4 w-4 mr-2" />
                      บันทึกการเปลี่ยนแปลง
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          username: profile.username || "",
                          display_name: profile.display_name || "",
                          bio: profile.bio || "",
                          avatar_url: profile.avatar_url || "",
                          cover_url: profile.cover_url || ""
                        });
                      }}
                    >
                      ยกเลิก
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>การตั้งค่าบัญชี</CardTitle>
                <CardDescription>
                  จัดการการตั้งค่าบัญชีของคุณ
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>อีเมล</Label>
                    <p className="px-3 py-2 bg-muted rounded-md">{user?.email}</p>
                  </div>

                  <div className="space-y-2">
                    <Label>บทบาท</Label>
                    <p className="px-3 py-2 bg-muted rounded-md capitalize">{profile.role}</p>
                  </div>

                  <div className="space-y-2">
                    <Label>สมาชิกเมื่อ</Label>
                    <p className="px-3 py-2 bg-muted rounded-md">
                      {new Date(profile.created_at).toLocaleDateString('th-TH')}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>อัปเดตล่าสุด</Label>
                    <p className="px-3 py-2 bg-muted rounded-md">
                      {new Date(profile.updated_at).toLocaleDateString('th-TH')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
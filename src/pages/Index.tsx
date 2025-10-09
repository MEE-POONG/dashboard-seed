import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Store, Users, ShoppingCart, BarChart3 } from "lucide-react";
import Header from "@/components/layout/Header";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              แพลตฟอร์ม E-Commerce 
              <span className="text-primary"> ที่สมบูรณ์แบบ</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              เริ่มต้นธุรกิจออนไลน์ของคุณด้วยระบบจัดการที่ครบครัน 
              พร้อมเครื่องมือสำหรับผู้ขาย ผู้ดูแลระบบ และลูกค้า
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="text-lg px-8">
                  เริ่มต้นใช้งาน
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  เข้าสู่ระบบ
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              ฟีเจอร์ครบครันสำหรับทุกความต้องการ
            </h2>
            <p className="text-lg text-muted-foreground">
              ระบบที่ออกแบบมาเพื่อรองรับธุรกิจทุกขนาด
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <Store className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Seller Panel</CardTitle>
                <CardDescription>
                  จัดการร้านค้าและสินค้าอย่างง่ายดาย
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Admin Dashboard</CardTitle>
                <CardDescription>
                  ควบคุมและจัดการระบบทั้งหมดจากจุดเดียว
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <ShoppingCart className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>ระบบสั่งซื้อ</CardTitle>
                <CardDescription>
                  ระบบสั่งซื้อที่รวดเร็วและปลอดภัย
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>รายงานยอดขาย</CardTitle>
                <CardDescription>
                  วิเคราะห์ข้อมูลและสถิติแบบเรียลไทม์
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="text-center py-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                พร้อมเริ่มต้นแล้วหรือยัง?
              </h2>
              <p className="text-lg mb-8 opacity-90">
                สร้างบัญชีและเริ่มใช้งานแพลตฟอร์มได้ทันที
              </p>
              <Link to="/register">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  สมัครสมาชิกฟรี
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;

import { PrismaClient } from "../../generated/prisma/index.js";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: {
    id: string;
    email: string;
    name: string;
    role: "admin" | "superadmin";
  };
  token?: string;
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<LoginResponse> {
  try {
    // Try to find user in Admin collection
    let user = await prisma.admin.findUnique({
      where: { email },
    });

    let role: "admin" | "superadmin" = "admin";

    // If not found in Admin, try SuperAdmin
    if (!user) {
      const superAdminUser = await prisma.superAdmin.findUnique({
        where: { email },
      });
      if (superAdminUser) {
        user = superAdminUser;
        role = "superadmin";
      }
    }

    if (!user) {
      return {
        success: false,
        message: "ไม่พบผู้ใช้งานในระบบ",
      };
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return {
        success: false,
        message: "รหัสผ่านไม่ถูกต้อง",
      };
    }

    // Generate simple token (in production, use JWT)
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64");

    return {
      success: true,
      message: "เข้าสู่ระบบสำเร็จ",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role,
      },
      token,
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ",
    };
  }
}

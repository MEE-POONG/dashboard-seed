import { PrismaClient } from "../generated/prisma";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Hash password
  const hashedPassword = await bcrypt.hash("123456", 10);

  // Create Admin user
  const admin = await prisma.admin.upsert({
    where: { email: "yasusimt@gmail.com" },
    update: {},
    create: {
      email: "yasusimt@gmail.com",
      password: hashedPassword,
      name: "Admin User",
    },
  });

  console.log("Admin created:", admin);

  // Optionally create a SuperAdmin user
  const superAdmin = await prisma.superAdmin.upsert({
    where: { email: "superadmin@gmail.com" },
    update: {},
    create: {
      email: "superadmin@gmail.com",
      password: hashedPassword,
      name: "Super Admin",
    },
  });

  console.log("SuperAdmin created:", superAdmin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

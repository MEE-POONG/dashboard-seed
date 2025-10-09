# ขั้นตอนการใช้งานระบบ Login

## ✅ สิ่งที่ได้ติดตั้งแล้ว:
1. ✓ Database Models (Admin & SuperAdmin)
2. ✓ Backend API Server (Express + Prisma)
3. ✓ Seed Data สำหรับ Admin
4. ✓ หน้า Login ที่ใช้ API endpoint

## 🚀 วิธีเริ่มใช้งาน:

### 1. เริ่ม Backend Server (Terminal 1)
```bash
npm run dev:server
```
ควรเห็นข้อความ: `Server is running on port 3001`

### 2. เริ่ม Frontend (Terminal 2)
```bash
npm run dev
```
ควรเห็นข้อความ: `Local: http://localhost:5173/`

### 3. เปิด Browser
เข้าไปที่: `http://localhost:5173/login`

### 4. Login ด้วยข้อมูลนี้:
- **Email:** `yasusimt@gmail.com`
- **Password:** `123456`

## 🔍 การตรวจสอบปัญหา:

### ถ้า Login ไม่ได้ ให้ตรวจสอบ:

1. **Backend Server รันอยู่หรือไม่?**
   ```bash
   curl http://localhost:3001/api/health
   ```
   ควรได้: `{"status":"ok"}`

2. **ทดสอบ Login API โดยตรง:**
   ```bash
   curl -X POST http://localhost:3001/api/login \
     -H "Content-Type: application/json" \
     -d "{\"email\":\"yasusimt@gmail.com\",\"password\":\"123456\"}"
   ```
   ควรได้ response success: `{"success":true,...}`

3. **เช็ค Browser Console (F12):**
   - เปิด Developer Tools
   - ไปที่ Tab Console
   - ดู error message (ถ้ามี)

### ปัญหาที่พบบ่อย:

#### ❌ CORS Error
หาก Browser Console แสดง CORS error:
- ตรวจสอบว่า Backend Server เปิดอยู่
- Backend มี `cors()` enabled แล้ว

#### ❌ Network Error / Failed to fetch
- Backend Server ไม่ได้รัน หรือรันที่ port อื่น
- ตรวจสอบว่า URL ใน Login.tsx คือ `http://localhost:3001/api/login`

#### ❌ "ไม่พบผู้ใช้งานในระบบ"
- Database ยังไม่มีข้อมูล Admin
- รัน: `npm run seed` อีกครั้ง

#### ❌ "รหัสผ่านไม่ถูกต้อง"
- ตรวจสอบว่าพิมพ์รหัสผ่านถูกต้อง: `123456`

## 📝 บัญชีที่มีในระบบ:

### Admin
- Email: `yasusimt@gmail.com`
- Password: `123456`
- Role: admin

### SuperAdmin
- Email: `superadmin@gmail.com`
- Password: `123456`
- Role: superadmin

## 🛠 คำสั่งเพิ่มเติม:

```bash
# สร้างข้อมูล Admin ใหม่
npm run seed

# Generate Prisma Client
npm run prisma:generate

# Push schema ไปยัง MongoDB
npm run prisma:push

# เริ่ม Backend Server
npm run dev:server

# เริ่ม Frontend
npm run dev
```

## 📂 ไฟล์สำคัญ:

- `src/pages/Login.tsx` - หน้า Login
- `src/server/api.ts` - Backend API Server
- `src/server/auth.ts` - Login Logic
- `prisma/schema.prisma` - Database Schema
- `prisma/seed.ts` - Seed Data Script

## 💡 Tips:

1. ต้องเปิด Backend Server ก่อนเสมอ ก่อนที่จะเปิด Frontend
2. หาก Server crash ให้ดู error ใน Terminal
3. ข้อมูล user จะถูกเก็บใน localStorage หลัง login สำเร็จ
4. สามารถเช็ค localStorage ใน Browser DevTools > Application > Local Storage

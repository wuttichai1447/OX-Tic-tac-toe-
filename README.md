# OX Tic-Tac-Toe Game

โปรเจกต์เกม OX (Tic-Tac-Toe) ปะทะ Bot พร้อมระบบเก็บสถิติและยืนยันตัวตน

## 🚀 เทคโนโลยีที่ใช้ (Tech Stack)
- **Frontend/Backend:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Authentication:** Auth0
- **Database:** Prisma ORM กับ SQLite

## 📋 สิ่งที่ต้องมีก่อนติดตั้ง (Prerequisites)
- Node.js (เวอร์ชัน 18 ขึ้นไป)
- npm

## 🛠️ วิธีการติดตั้งและรันโปรเจกต์ (Installation & Setup)

1. **Clone repository:**
   ```bash
   git clone https://github.com/wuttichai1447/OX-Tic-tac-toe-.git
   cd OX-Tic-tac-toe-
   ```

2. **ติดตั้ง Dependencies:**
   ```bash
   npm install
   ```

3. **ตั้งค่า Environment Variables (.env.local):**
   สร้างไฟล์ `.env.local` ในโฟลเดอร์ root ของโปรเจกต์ และใส่ค่าสำหรับการเชื่อมต่อ Auth0 ดังนี้:
   ```env
   AUTH0_SECRET='(ใส่รหัสสุ่มความยาว 32 ตัวอักษร)'
   AUTH0_BASE_URL='http://localhost:3000'
   AUTH0_ISSUER_BASE_URL='(ใส่ Domain จาก Auth0 ของคุณ)'
   AUTH0_CLIENT_ID='(ใส่ Client ID จาก Auth0)'
   AUTH0_CLIENT_SECRET='(ใส่ Client Secret จาก Auth0)'
   ```
   *(หมายเหตุ: ไฟล์ฐานข้อมูล `dev.db` จะถูกสร้างขึ้นอัตโนมัติเมื่อรัน Prisma หรือใช้งานระบบ)*

4. **อัปเดตและสร้างฐานข้อมูล (Prisma):**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **รันเซิร์ฟเวอร์:**
   ```bash
   npm run dev
   ```
   จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:3000` เพื่อเริ่มเล่นเกมได้เลย!
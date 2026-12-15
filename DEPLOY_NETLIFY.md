# คู่มือการ Deploy โปรเจกต์ BU Quality Quest ขึ้น Netlify (DEMO Mode)

เอกสารนี้สรุปขั้นตอนการนำขึ้นระบบบน **Netlify** สำหรับโปรเจกต์ **BU Quality Quest: AUN-QA Challenge** ในสถานะ **DEMO Release** เท่านั้น (ยังไม่ใช่ระบบแข่งขันจริงหรือระบบลงทะเบียนจริงจนกว่า Modules 03–07 และ Backend Firebase จะพร้อมและได้รับอนุมัติจากผู้ดูแลระบบ)

---

## 1. ข้อมูลพื้นฐานของโปรเจกต์

| รายการ | ค่าที่ตรวจสอบแล้วจากโปรเจกต์ |
|---|---|
| Framework | React 19 + TypeScript + Vite 8 (`vite build`) |
| Package Manager & Lockfile | `npm` + `package-lock.json` |
| Node.js Version | `22` (กำหนดไว้ใน `.nvmrc`, `netlify.toml` และ `package.json` `engines`) |
| Build Command | `npm run build` |
| Publish Directory | `dist` |
| Base Directory | `/` (รากของโปรเจกต์) |
| SPA Routing Support | ใช้ Hash Routing (`#/`) ร่วมกับ Netlify fallback `/* /index.html 200` (มีทั้ง `netlify.toml` และ `public/_redirects`) |
| Gemini / AI Key Requirement | **ไม่จำเป็นต้องใช้** (`GEMINI_API_KEY` ไม่ถูกใช้งานในโค้ดฝั่ง Frontend และไม่ควรนำคีย์ลับมาใส่ใน `VITE_*`) |

> **ข้อควรจำสำคัญ:** ควรสำรองโค้ด (Export / Commit Git) ก่อนเปลี่ยนแปลงหรือ Deploy ทุกครั้ง

---

## 2. ทางเลือกที่ A (แนะนำ): เชื่อมต่อ Git Repository / Continuous Deployment

1. **ส่งออกโค้ดและสร้าง Repository**
   - ดาวน์โหลด/Export โค้ดจาก Google AI Studio (หรือส่งขึ้น Git repository ส่วนตัวของหน่วยงาน)
   - แนะนำให้ตั้งค่า Repository เป็น **Private** และตรวจสอบว่า **ไม่มีไฟล์ `.env` หรือ Secret Key** ถูก Commit ขึ้นไป (ไฟล์ `.gitignore` ป้องกัน `.env` และ `.env.*` ไว้แล้ว โดยคงไว้เฉพาะ `.env.example`)
   - ตรวจสอบว่าไฟล์ต่อไปนี้ถูก Commit ครบ: `package.json`, `package-lock.json`, `netlify.toml`, `public/_redirects`, `.nvmrc`, `.env.example` และโฟลเดอร์ `src/`
2. **นำเข้าโปรเจกต์ใน Netlify**
   - เข้าหน้า Netlify Dashboard → เลือก **Add new project / Add new site** → **Import an existing project**
   - เชื่อมต่อ Git provider (GitHub / GitLab / Bitbucket) และเลือก Repository + Branch หลัก (เช่น `main`)
3. **ตรวจสอบค่า Build Settings** (Netlify จะอ่านจาก `netlify.toml` ให้อัตโนมัติ แต่ควรตรวจซ้ำ)
   - **Base directory:** ว่าง (หรือ `.`)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **ตั้งค่า Environment Variables (Build-time)**
   - ไปที่ **Site configuration → Environment variables**
   - เพิ่มตัวแปร:
     - `VITE_APP_MODE` = `demo`
     - `NODE_VERSION` = `22`
   - **ห้าม** ตั้ง `VITE_APP_MODE=production` ในรุ่นปัจจุบัน เพราะระบบออกแบบแบบ Fail-Closed และจะหยุดทำงานเพื่อความปลอดภัยเมื่อยังไม่มี Firebase/Backend (Modules 03–07)
   - *หมายเหตุ:* ตัวแปร `VITE_*` ถูกฝังตอน Build หากเปลี่ยนค่าต้องกด **Trigger deploy → Clear cache and deploy site**
5. **Deploy และตรวจสอบผล**
   - กด Deploy Site แล้วตรวจสอบ **Deploy log** ว่า `npm ci` และ `vite build` ผ่านสำเร็จ
   - จดบันทึก **Deploy ID / Commit Hash** ที่สำเร็จไว้สำหรับการ Rollback
   - เปิดลิงก์ `https://<site-name>.netlify.app` ทดสอบทั้งบน Desktop และ Mobile

---

## 3. ทางเลือกที่ B: Deploy แบบ Manual Drag-and-Drop (`dist/`)

เหมาะสำหรับการทดสอบ DEMO ชั่วคราวอย่างรวดเร็วโดยยังไม่ผูก Git:

1. ส่งออกซอร์สโค้ดลงเครื่อง และเปิด Terminal ที่โฟลเดอร์รากของโปรเจกต์ (ใช้ Node.js v22 LTS)
2. ติดตั้งแพ็กเกจและสร้างไฟล์ Build:
   ```bash
   npm ci
   npm run lint
   npm test
   npm run build
   ```
3. (แนะนำ) ทดสอบ Production build บนเครื่องก่อนอัปโหลด:
   ```bash
   npm run preview
   ```
4. ตรวจสอบโฟลเดอร์ `dist/` ว่ามีไฟล์ `index.html`, `_redirects` และโฟลเดอร์ `assets/` อยู่ครบ
5. เปิดเว็บไซต์ **https://app.netlify.com/drop**
6. ลากโฟลเดอร์ **`dist`** เพียงโฟลเดอร์เดียวลงในหน้า Netlify Drop
   - **ห้าม** ลากทั้งโฟลเดอร์โปรเจกต์, `node_modules/`, `src/` หรือไฟล์ `.env` ขึ้นไป
   - หากมีการแก้ไขค่า `.env` หรือโค้ด ต้องรัน `npm run build` ใหม่แล้วอัปโหลดโฟลเดอร์ `dist/` ซ้ำ
   - Netlify Drop ไม่รองรับการรัน Build บน Cloud และไม่ Deploy Firebase Cloud Functions ให้อัตโนมัติ

---

## 4. Environment Variables ที่รองรับ

ดูตัวอย่างทั้งหมดใน `.env.example`:

| ตัวแปร | Scope | จำเป็นใน DEMO หรือไม่ | คำอธิบาย |
|---|---|---|---|
| `VITE_APP_MODE` | Build-time (Client) | แนะนำ (`demo`) | กำหนดโหมด UI/Build (`demo` เป็นค่าเริ่มต้น; หากตั้ง `production` โดยไม่มี Modules 03–07 ระบบจะ Fail-Closed) |
| `VITE_FIREBASE_API_KEY` | Build-time (Client) | ยังไม่ใช้ | Public Web API Key สำหรับ Firebase (Modules 03–07) |
| `VITE_FIREBASE_AUTH_DOMAIN` | Build-time (Client) | ยังไม่ใช้ | Firebase Auth Domain (Modules 03–07) |
| `VITE_FIREBASE_PROJECT_ID` | Build-time (Client) | ยังไม่ใช้ | Firebase Project ID (Modules 03–07) |
| `VITE_FIREBASE_STORAGE_BUCKET` | Build-time (Client) | ยังไม่ใช้ | Firebase Storage Bucket (Modules 03–07) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Build-time (Client) | ยังไม่ใช้ | Firebase Sender ID (Modules 03–07) |
| `VITE_FIREBASE_APP_ID` | Build-time (Client) | ยังไม่ใช้ | Firebase App ID (Modules 03–07) |
| `VITE_FIREBASE_FUNCTIONS_REGION` | Build-time (Client) | ไม่บังคับ | Region ของ Cloud Functions (เช่น `asia-southeast1`) |
| `VITE_FIREBASE_APP_CHECK_SITE_KEY` | Build-time (Client) | ไม่บังคับ | Public reCAPTCHA Site Key สำหรับ App Check |

> **คำเตือนด้านความปลอดภัย:** ตัวแปรที่ขึ้นต้นด้วย `VITE_` จะถูกฝังลงในโค้ด JavaScript ฝั่งเบราว์เซอร์ที่ทุกคนเปิดอ่านได้ **ห้าม** ใส่ Firebase Admin SDK Service Account JSON, Private Key, HMAC Secret, Gemini API Key หรือ Token สิทธิ์สูงลงใน `VITE_*` เด็ดขาด

---

## 5. รายการเตรียมความพร้อมสำหรับ Firebase (Modules 03–07 ในอนาคต)

Netlify ทำหน้าที่ให้บริการไฟล์ Frontend แบบ Static เท่านั้น ไม่ได้ตั้งค่า Firestore หรือ Deploy Cloud Functions ให้โดยอัตโนมัติ เมื่อพัฒนา Modules 03–07 ทีมพัฒนาและเจ้าของระบบต้องดำเนินการเพิ่มเติม:

1. **ตั้งค่า Firebase Project แยก Staging และ Production**
   - เปิดใช้ Firebase Authentication, Cloud Firestore, Cloud Functions (กำหนด Region ใกล้ไทย เช่น `asia-southeast1` ตามการอนุมัติ), App Check และการแจ้งเตือนงบประมาณ (Budget Alerts)
   - Deploy `firestore.rules`, `firestore.indexes.json` และ Cloud Functions ผ่าน Firebase CLI ด้วยสิทธิ์ที่ได้รับอนุญาต
2. **เพิ่ม Authorized Domains ใน Firebase Authentication**
   - ไปที่ `Firebase Console → Authentication → Settings → Authorized domains`
   - เพิ่มเฉพาะโดเมนจริงของ Netlify (เช่น `<site-name>.netlify.app`) และ Custom Domain ที่ได้รับอนุมัติ เพื่อรองรับ Email Link Sign-in (`https://.../`) — หลีกเลี่ยงการเปิดกว้างสำหรับ Preview URL ที่ไม่น่าเชื่อถือ และแยก Test/Staging Project ออกจาก Production
3. **App Check & CORS**
   - เปิด App Check ให้ตรงกับโดเมนจริง (ใช้ Debug token เฉพาะระหว่างพัฒนาเท่านั้น)
   - จำกัด Allowed Origins / CORS สำหรับ HTTP Endpoints และบังคับสิทธิ์ใน Cloud Functions เสมอ (CORS และ App Check ไม่ใช่ตัวแทนการตรวจ Authorization)
4. **ความถูกต้องและยุติธรรมฝั่ง Backend (Server-Authoritative)**
   - บังคับตรวจสิทธิ์อีเมล `@bu.ac.th` / `@bumail.net`, จำกัด 1 สิทธิ์แข่งขันจริงต่อกิจกรรม, จับเวลาและคำนวณคะแนนฝั่งเซิร์ฟเวอร์, ป้องกันการส่งคำตอบซ้ำด้วย Idempotency Key และเก็บ Audit Log
   - **ห้าม** เชื่อถือคะแนน Practice, Timestamp จากฝั่ง Client หรือค่า `VITE_APP_MODE` เป็นตัวตัดสินสิทธิ์
5. **นโยบายคุ้มครองข้อมูลส่วนบุคคลและการอนุมัติก่อนเปิดจริง**
   - เปิดระบบลงทะเบียนจริง, กระดานอันดับสาธารณะที่ตัด PII ออกแล้ว, การรับรองผู้ชนะ และการออกบัตร QR เฉพาะเมื่อแต่ละ Module ผ่านการทดสอบ Rules/Concurrency/Accessibility ข้ามเบราว์เซอร์และได้รับอนุมัติจากมหาวิทยาลัย

---

## 6. การแก้ไขปัญหาเบื้องต้น (Troubleshooting) และ Rollback

- **เข้า URL ตรงเช่น `/ranking` หรือ `/event/demo-aunqa-001` แล้วขึ้น 404 ของ Netlify:**
  - ตรวจสอบว่าไฟล์ `netlify.toml` อยู่ที่ Root ของ Repo และไฟล์ `dist/_redirects` ถูกสร้างจาก `public/_redirects` แล้ว
- **หน้าเว็บขึ้นข้อความ "ไม่สามารถเปิดระบบในโหมด Production ได้":**
  - เกิดจากการตั้ง `VITE_APP_MODE=production` ซึ่งระบบปิดกั้นแบบ Fail-Closed เพราะ Modules 03–07 ยังไม่พร้อม ให้เปลี่ยนกลับเป็น `VITE_APP_MODE=demo` แล้ว Build ใหม่
- **`npm ci` ล้มเหลวเพราะ Node Version ไม่ตรง:**
  - ตรวจสอบ `NODE_VERSION = "22"` ใน Netlify Environment Variables หรือรัน `nvm use 22` บนเครื่องก่อน Build
- **การ Rollback เวอร์ชันบน Netlify:**
  - เข้า Netlify Dashboard → **Deploys** → เลือก Deploy ก่อนหน้าที่ผ่านการตรวจสอบแล้ว → กด **Publish deploy** เพื่อย้อนกลับได้ทันที (หรือสำหรับ Manual Drop ให้อัปโหลดโฟลเดอร์ `dist/` ของเวอร์ชันเดิม)

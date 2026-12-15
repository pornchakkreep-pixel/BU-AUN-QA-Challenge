# รายงานความพร้อมสำหรับการ Deploy — BU Quality Quest: AUN-QA Challenge

**วันที่ตรวจสอบ:** 15 ธันวาคม 2026  
**สถานะรวม:**
- **DEMO BUILD READY:** พร้อมสำหรับเผยแพร่รุ่นทดลองใช้งาน (Static DEMO) บน Netlify
- **NETLIFY DEMO DEPLOYED:** ยังไม่ได้เผยแพร่ขึ้นโดเมนสาธารณะ (ต้องให้เจ้าของระบบอัปโหลดหรือเชื่อม Git บน Netlify ด้วยตนเอง)
- **PRODUCTION NOT READY:** ยังไม่พร้อมสำหรับโหมดแข่งขันจริงและการเก็บข้อมูลผู้เข้าร่วม จนกว่า Modules 02–07, Firebase Backend, การตรวจความปลอดภัย/ความเป็นส่วนตัว และการอนุมัติจากสำนักมาตรฐานคุณภาพการศึกษา มหาวิทยาลัยกรุงเทพ จะแล้วเสร็จ

---

## 1. ผลการตรวจสอบสถาปัตยกรรมและสถานะโมดูลจริง

| รายการ | สถานะปัจจุบัน (Observed) | หมายเหตุ |
|---|---|---|
| Stack | React 19.0.1 + TypeScript + Vite 8.4.3 + Tailwind CSS v4 | Static client-side SPA (`dist/`) ไม่มี Node/Express server ที่ต้องรันในโปรดักชัน |
| Module 01: Event Showcase & Dashboard | **IMPLEMENTED (DEMO)** | รองรับ 3 ภาษา (`th`, `en`, `zh`), ธีมคริสมาสต์-ปีใหม่, เกมตัวอย่าง 4 ชุด (AUN-QA 10 ข้อ, PDCA 12 ข้อ, EdPEx 15 ข้อ, OBE 20 ข้อ — รวมคำถามอ่านล่วงหน้า 57 ข้อแบบไม่มีเฉลย) และตัวอย่าง Top 3 |
| Module 02: Practice Quiz Engine, 15s Timer & Web Audio/Confetti | **NOT IMPLEMENTED** | หน้า `/play` แสดงโครงสร้างโหมดฝึกซ้อม/แข่งขันจริงแบบปิดปุ่มไว้ชัดเจน และเส้นทาง `/quiz/:sessionId`, `/result/:sessionId` แสดง `SessionRecoveryPage` แทนการสร้างผลคะแนนเทียม |
| Modules 03–07: Firebase Auth, Firestore, Cloud Functions, Registration, QR Pass, Admin | **NOT IMPLEMENTED** | ยังไม่เชื่อมต่อ Firebase โปรดักชัน (`PRODUCTION_MODULES_IMPLEMENTED = false` และบังคับ Fail-Closed หากตั้ง `VITE_APP_MODE=production`) |
| Gemini API / Secret Exposure | **CLEAN** | ไม่มีโค้ดเรียก Gemini API ฝั่ง Client และไม่พบคีย์ลับหรือโทเค็นใน `src/`, `dist/`, `netlify.toml` หรือ `.env.example` |

---

## 2. สรุปผลการทดสอบที่รันจริงในสภาพแวดล้อมปัจจุบัน (Acceptance Test Ledger)

| หัวข้อการทดสอบ | สถานะ | หลักฐาน / ผลลัพธ์จริงที่วัดได้ |
|---|---|---|
| 1. Clean Dependency Install (`npm ci`) | **PASS** | `npm ci --no-audit --no-fund` ติดตั้ง 180 แพ็กเกจจาก `package-lock.json` สำเร็จบน Node `v22.24.0` / npm `10.9.9` (หลังปรับ `esbuild` ใน `devDependencies` เป็น `^0.27.0` ให้ตรงกับ peerOptional ของ `vite@8.4.3` และลบ `bun.lock` ที่ซ้ำซ้อน) |
| 2. TypeScript Check (`npm run lint`) | **PASS** | `tsc --noEmit` ผ่านโดยไม่มี Error |
| 3. Unit Tests (`npm test`) | **PASS** | `tsx --test src/tests/module01.test.ts` ผ่าน **9 / 9** กรณีทดสอบ (ครอบคลุม 4 เกม, 57 คำถามปลอดเฉลย, deterministic ranking sort, storage fallback, hash + direct SPA routing, session recovery route และ fail-closed `VITE_APP_MODE=production`) |
| 4. Production Build (`npm run build`) | **PASS** | `vite build` สร้างโฟลเดอร์ `dist/` สำเร็จใน ~825ms (`dist/index.html` 1.47 kB, `dist/assets/index-C6O-znSt.css` 42.73 kB, `dist/assets/index-1S9-wUvT.js` 717.65 kB, `dist/_redirects`) และลบไฟล์อ้างอิงใน `public/assets/aistudio/` ออกจากการ build แล้ว |
| 5. Local Production Preview (`npm run preview`) | **PASS** | ทดสอบเสิร์ฟ `dist/` ผ่าน `vite preview` บน `127.0.0.1:4173`: `/` ตอบ HTTP `200`, JS asset ตอบ HTTP `200`, CSS asset ตอบ HTTP `200` |
| 6. Secret & Preview-URL Scan (`dist/`, `netlify.toml`, `.env.example`) | **PASS** | ไม่พบ `AIza`, `PRIVATE KEY`, `GEMINI_API_KEY`, `service_account` หรือโดเมน Preview (`ais-dev-*` / `ais-pre-*`) ในไฟล์สำหรับ Deploy |
| 7. Interactive Browser Smoke & Responsive Layout (360 / 390 / 768 / 1440 px, Mobile/Desktop Post-Deploy) | **NOT RUN** | ยังไม่ได้เปิดเบราว์เซอร์จริงบนโดเมน `*.netlify.app` หลัง Deploy จริง — เจ้าของระบบต้องทดสอบซ้ำหลังอัปโหลดขึ้น Netlify ตามคู่มือใน `DEPLOY_NETLIFY.md` |
| 8. Module 02 Interactive Quiz / 15s Timer / Web Audio / Confetti | **NOT RUN** | Module 02 ยังไม่ได้พัฒนาในโค้ดชุดปัจจุบัน (แสดงเฉพาะหน้า `/play` Preview และ `SessionRecoveryPage`) |
| 9. Firebase Auth / Rules / Staging-Prod / Multi-Browser Sync | **NOT RUN** | Modules 03–07 ยังไม่ได้พัฒนาและยังไม่มี Firebase Project เชื่อมต่อ |

---

## 3. สิ่งที่เจ้าของระบบต้องดำเนินการต่อ (Remaining Owner Actions)

1. **สำรองเวอร์ชันปัจจุบัน** (Export ซอร์สโค้ดหรือ Commit ขึ้น Private Git Repository) ก่อนดำเนินการ Deploy
2. **Deploy รุ่น DEMO ขึ้น Netlify** ตามขั้นตอนใน [`DEPLOY_NETLIFY.md`](./DEPLOY_NETLIFY.md) (Option A Git CI หรือ Option B Drag-and-Drop โฟลเดอร์ `dist/`)
3. **ทดสอบหลัง Deploy บน Netlify HTTPS URL จริง** ทั้งบนมือถือและเดสก์ท็อป:
   - เปิดหน้า `/`, `/ranking`, `/register`, `/pass`, `/play`, `/avatar`, `/event/demo-aunqa-001`, `/quiz/test-id`, `/unknown-path` และกด Refresh เพื่อยืนยันว่า Rewrite (`netlify.toml` + `_redirects`) ทำงานครบ
   - ตรวจสอบ Browser DevTools Console และ Network ว่าไม่มี Error หรือ Request โหลดฟอนต์/Asset ที่ล้มเหลว
   - ตรวจว่าป้าย `โหมดทดลองใช้งาน — คะแนนไม่ใช้แข่งขันชิงรางวัลและยังไม่รับลงทะเบียนจริง` แสดงชัดเจน
4. **เงื่อนไขก่อนเปลี่ยนเป็น Production (อนาคต):** ห้ามตั้ง `VITE_APP_MODE=production` จนกว่าจะพัฒนา Modules 02–07, ตั้งค่า Firebase Auth Authorized Domains, App Check, Firestore Rules, Cloud Functions, นโยบายความเป็นส่วนตัว และได้รับอนุมัติจากมหาวิทยาลัยกรุงเทพเรียบร้อยแล้ว

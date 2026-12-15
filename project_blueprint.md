# Project Blueprint — BU QUALITY QUEST

**Project:** BU Quality Quest: AUN-QA Challenge  
**Owner:** สำนักมาตรฐานคุณภาพการศึกษา มหาวิทยาลัยกรุงเทพ (Academic Quality Standards Office, Bangkok University)  
**Version:** 1.0 | 15 ธันวาคม 2569  
**Status:** Proposed specification for development; not deployed  
**Platform:** Google AI Studio Build / responsive web application  
**Tagline:** PLAY. LEARN. WIN.

> เอกสารนี้เป็น Single Source of Truth สำหรับการพัฒนาทุก Module ให้คงกติกา โครงสร้างข้อมูล ความปลอดภัย และ Design System ร่วมกัน หากคำสั่งราย Module ขัดกับเอกสารนี้ ให้รายงานข้อขัดแย้งและไม่แก้ข้อกำหนดหลักโดยพลการ

## 1. Goal & Success Criteria

สร้างเว็บแอปกึ่งเกมสำหรับประชาสัมพันธ์กิจกรรม AUN-QA กระตุ้นการเรียนรู้และการมีส่วนร่วมของประชาคม BU ผ่านการแข่งขันตอบคำถามชิงรางวัล Top 3 เชื่อมโยงกับการลงทะเบียนและบัตรเข้างานดิจิทัล และให้สำนักฯ นำกลับมาใช้กับกิจกรรมอื่น เช่น EdPEx Roadshow หรือ Quality Day ได้ด้วยการเปลี่ยน Event และคลังคำถามจาก Admin โดยไม่สร้างระบบใหม่

| KPI | Definition | Initial target (proposed) |
|---|---|---:|
| Engagement rate | ผู้เริ่มเล่นอย่างน้อยหนึ่งครั้ง / ผู้เข้าชมไม่ซ้ำที่วัดได้ | ≥ 60% |
| Quiz completion rate | ผู้เล่นที่จบเกม / ผู้เริ่มเล่น | ≥ 90% |
| Registration conversion | ผู้ลงทะเบียนสำเร็จ / ผู้เข้าชมไม่ซ้ำที่วัดได้ | ≥ 40% |
| Attendance rate | ผู้เข้าร่วมจริงไม่ซ้ำ / ผู้ลงทะเบียนสำเร็จ | ≥ 85% |
| Satisfaction | ผู้ตอบแบบสอบถามที่พึงพอใจ / ผู้ตอบทั้งหมด | ≥ 90% |
| Data accuracy | รายการที่ผ่านการตรวจสอบ / รายการที่ตรวจสอบ | 100% |
| Availability | เวลาที่ระบบพร้อมใช้ / เวลาที่กำหนดเปิดกิจกรรม | ≥ 99.9% |

รายงานแยก practice/competition, onsite/online และเส้นทางลงทะเบียนโดยตรง; ผู้เข้าชมไม่ซ้ำเป็นค่าประมาณเมื่อยังไม่ยืนยันตัวตน หากตัวหารเป็นศูนย์ให้แสดง N/A ไม่ใช่ 0%; เป้าหมายเหล่านี้ไม่ใช่ผลการดำเนินงานจริง

## 2. Target Users & Permissions

| Role | Permissions |
|---|---|
| Guest | ดูกิจกรรม, ดูอันดับสาธารณะ, เลือก Avatar, เล่น Practice โดยไม่สมัครบัญชี |
| Verified BU participant | ใช้สิทธิ์แข่งขันจริง, ลงทะเบียน, ดูคะแนนและบัตรของตน |
| Event admin | จัดการกิจกรรม, คำถาม, รอบเวลา, ตรวจสอบคะแนน, รับรองผู้ชนะ, export ข้อมูล |
| Check-in staff | ตรวจสอบและยืนยันบัตรเฉพาะกิจกรรมที่ได้รับมอบหมาย |

กลุ่มเป้าหมาย: อาจารย์ / เจ้าหน้าที่ / นักศึกษา มหาวิทยาลัยกรุงเทพ; บุคคลทั่วไปสามารถดูข้อมูลประชาสัมพันธ์ แต่การแข่งขันและการลงทะเบียนจำกัดอีเมล BU ที่ยืนยันแล้วตามนโยบายนี้

## 3. User Journey & Key Decisions

```mermaid
flowchart TD
  A[The Arena: Event Showcase] --> B[Practice mode]
  A --> C[Official Challenge]
  A --> D[Register directly]
  B --> E[Practice result and explanations]
  E --> C
  C --> F[Verify BU email and reserve one attempt]
  F --> G[5 timed questions]
  G --> H[Server validated result]
  H --> I[Register or reuse existing registration]
  D --> J[Verify BU email]
  J --> I
  I --> K[Digital Pass]
  I --> L[Eligible official score to live leaderboard]
  L --> M[Admin review and official winners]
  K --> N[Check-in]
```

- ไม่ต้องสมัครสมาชิกหรือกรอกฟอร์มก่อนเข้าเว็บไซต์/ฝึกซ้อม; การแข่งขันจริงต้องยืนยันอีเมลแบบ passwordless ก่อนเริ่มจับเวลา เพื่อไม่ให้ผู้ใช้สร้าง guest attempts หลายครั้งแล้วเลือกคะแนนดีที่สุดมายืนยันภายหลัง (ข้อเสนอปรับจาก flow เดิมเพื่อความเป็นธรรม)
- การลงทะเบียนอบรมไม่จำเป็นต้องเล่นเกม และการเล่นเกมไม่รับประกันที่นั่งอบรม; เมื่อคะแนนแข่งขันผ่านการตรวจสอบและลงทะเบียนสำเร็จจึงมีสิทธิ์ขึ้น Live Leaderboard และชิงรางวัล
- ผู้ลงทะเบียนก่อนเล่นเกมสามารถใช้บัญชีเดิมและเล่นแข่งขันภายหลังโดยไม่กรอกข้อมูลซ้ำ; บัตรจะอัปเดตคะแนนหลังเล่นเสร็จ
- การแข่งขันและการลงทะเบียนมีช่วงเวลาแยกกัน; ผู้ที่ไม่ได้ลงทะเบียนภายในเวลาที่กำหนดไม่เข้าสู่การพิจารณารางวัล
- แยก Live Ranking (ชั่วคราว) และ Official Winners (รับรองแล้ว); ไม่ประกาศว่าได้รับรางวัลจากอันดับชั่วคราว
- Default timezone: Asia/Bangkok (UTC+7); เก็บเวลาเป็น UTC timestamp และแสดงเป็นภาษาไทย

## 4. UI/UX Design System

**Direction:** Gen Z × Campus Gaming × E-Sports × Creative University. Premium, energetic, youthful, approachable. ไม่ใช่ corporate dashboard หรือแบบฟอร์มราชการ แต่ยังอ่านง่ายสำหรับทุกวัย

นำแรงบันดาลใจจากภาพต้นแบบที่ผู้ใช้ให้มา: การ์ดโค้งมน, soft 3D objects, มิติของแสงและเงา, dashboard ที่มีการจัดกลุ่มข้อมูลชัดเจน; ปรับจาก pastel music dashboard เป็น Midnight Gaming Arena. ไม่คัดลอกแบรนด์ หน้าตาตัวละคร หรือข้อความของแอปเพลง

| Token | Value | Use |
|---|---|---|
| `--bg` | #080D20 | Midnight Navy, page background |
| `--surface` | #131E38 | Dark card |
| `--surface-raised` | #18243E | Elevated panel |
| `--blue` | #233BBA | Electric Blue, hero gradient |
| `--violet` | #7457FF | Digital Violet, accents |
| `--orange` | #FF763B | Energy Orange, primary CTA |
| `--gold` | #FFD166 | Victory Gold, Rank 1 |
| `--silver` | #B9C6DB | Rank 2 |
| `--bronze` | #CF976D | Rank 3 |
| `--text` | #F5F7FF | Ice White, primary text |
| `--muted` | #B7C5E4 | Secondary text |

ชุดสีเป็นข้อเสนอการออกแบบ ไม่ใช่รหัสอัตลักษณ์ทางการของ BU; ใช้โลโก้ที่สำนักฯ อนุมัติเท่านั้น ไม่ใช้เครื่องหมาย ® หรือข้อความสื่อว่ามีการรับรองแบรนด์โดยไม่มีหลักฐาน

Typography: Space Grotesk (English headlines), Kanit (Thai headings), Noto Sans Thai (Thai content), system fallback. Main CTA dark text on orange where contrast passes. Cards radius 16–24px, generous whitespace, limited glow; hero illustration 3D trophy with crown, lightning, stars; avatars: Tiger, Fox, Panda, Astronaut, Robot. ใช้ SVG/illustrations ต้นฉบับหรือมีสิทธิ์ใช้งาน; ไม่มีภาพบุคคลจริงที่สร้างแทนวิทยากร

Mobile-first: 320px+, 44×44px touch targets, safe-area bottom padding, responsive grid; desktop sidebar and spacious two-column content. Thai primary, short English gaming labels. WCAG 2.2 AA as design target; visible focus, keyboard, semantic landmarks, contrast, labels, text alternatives; `prefers-reduced-motion` honored; no strobe or mandatory animations. Default mute; only play audio after user enables it and browser allows; persist only non-sensitive preferences. No autoplay on initial page load.

### Participant routes

| Route (hash or SPA) | Screen | Primary module |
|---|---|---|
| `/` | The Arena / Event Showcase | 01 |
| `/event/:eventId` | Event details | 01 |
| `/avatar` | Choose Your Avatar | 01 |
| `/play` | Practice / Official challenge entry | 02 |
| `/quiz/:sessionId` | Speed Challenge | 02–03 |
| `/result/:sessionId` | Quest Complete | 02–03 |
| `/ranking` | Hall of Fame | 04 |
| `/register` | Join the Experience | 05 |
| `/pass` | My Digital Pass | 05 |
| `/admin` | Professional admin dashboard | 06 |
| `/admin/check-in` | QR check-in | 06 |

Navigation: Home / Play / Ranking / My Pass; Register as distinct CTA. Desktop admin area uses simpler, professional dashboard. Routes may use hash routing for static hosting; use one consistent router and preserve deep links.

## 5. Development Modules & Scope

| Module | Scope / deliverables | Dependency |
|---|---|---|
| **01 — Event Showcase & Gaming Dashboard** | Responsive homepage, event detail, navigation, avatar picker, sound preference, demo Top 3 podium, mock data service, states and reusable design tokens | None |
| 02 — Quiz & Gamification | 5-question practice engine, 15s timer, scoring, progress, result, explanation, original sound, confetti, official UI states | 01 |
| 03 — Authentication & Secure Quiz Backend | Firebase Auth, BU email verification, App Check, server session, timer, attempt reservation, answer submission and finalization, emulator/security tests | 01–02 |
| 04 — Leaderboard & Celebration | Verified ranking projection, real-time Top 3, provisional vs official status, achievements and share card (privacy-safe) | 03; integration with 05 |
| 05 — Registration & E-Ticket | Validated registration, deduplication, participation mode, privacy preferences, opaque QR token, pass display/print, eligible score publishing integration | 03–04 |
| 06 — Admin & Analytics | Multi-event CRUD, question bank, competition controls, audit logs, winner approval, check-in, analytics, Excel export | 03–05 |
| 07 — QA, Security & Deployment | E2E, load/concurrency, accessibility, security rules tests, cost controls, deployment, operational handbook | 01–06 |

Module 01 is frontend-only. Do not implement quiz, authentication, registration submission, tickets or production leaderboard writes in Module 01. Future routes have clearly labeled preview/coming-module states, not fake successes. Module 02 practice works locally; official scoring and real competition are disabled until Modules 03–05 are integrated and approved. Module 04 may use seed data in emulator until eligibility integration is available; production publication is disabled before Module 05 passes.

## 6. Quiz Rules & Fair Play

Default competition: 5 questions, 4 choices, 15,000 ms per question, correct base 125, speed bonus up to 25. Total max 750. Wrong/timeout = 0. One official attempt per verified university email per event; practice unlimited, separate bank/explanations, never on official board.

For an accepted answer before the deadline:

```text
elapsedMs = clamp(serverReceivedAtMs - serverIssuedAtMs, 0, timeLimitMs)
bonus = floor(maxBonus * (timeLimitMs - elapsedMs) / timeLimitMs)
questionScore = isCorrect ? baseScore + bonus : 0
if serverReceivedAtMs >= deadlineMs: score = 0; elapsedMs = timeLimitMs
sumScore = sum(questionScore)
totalElapsedMs = sum(elapsedMs for all questions, including timeouts)
```

With defaults, five correct (minimum effectively ≥625) outrank four correct (max 600). Server time is authoritative; client countdown is visual only. Request/response latency affects timed competitions; keep questions lightweight, no mandatory media downloads during timing, choose nearby service region subject to approval, warn users to use a stable connection. Millisecond precision is not a guarantee of equal network conditions.

Ranking sort: `totalScore DESC`, `totalElapsedMs ASC`, `finishedAt ASC`, `entryId ASC` (last key for deterministic ordering; policy on exact ties to be approved and published). Question and choice order randomized once per attempt; equivalent difficulty across official sessions, answer keys private; freeze question bank/version/scoring once event opens. Never return correctness, per-answer feedback, or keys in official mode before competition closes; show total at completion only, with risk of score-based inference noted. Practice uses separate public-safe content.

Server reserves attempt atomically by event and verified normalized email fingerprint (server secret HMAC, not a public raw email hash); also associate Firebase UID. Reserve only after explicit start confirmation. One active session; stable idempotency key per submission; first valid answer wins, retries return original receipt, no reset on refresh or reconnect. Server tracks current question, deadline and progression; abandoned attempts expire; expired unanswered questions counted as timeout. Any admin-granted retry must be exceptional, documented and audited. Verification does not prove one human has only one email; organizer verifies final winners.

## 7. Registration, Tickets & Celebration

Inputs: fullName, participantType (`faculty|staff|student`), unitId from approved master data, university email (`@bu.ac.th` or `@bumail.net` exact domain, verified), attendanceMode (`onsite|online`), privacyNoticeVersion/acknowledgement, optional `publishRealName`, alias, avatarId. Validate server-side; dedupe per event; configurable capacity and registration window; no invented faculty list or consent text claiming university approval.

Ticket issued after successful registration; one active ticket per event/participant. Display event title/date, participant, unit, attendance mode, ticket ID, score/rank at issue or last refresh (label provisional), QR opaque token, print/save. No score required for direct registration; display “ยังไม่ได้แข่งขัน”. QR token contains no PII, is unguessable, server-stored safely, check-in requires authenticated staff; replay/duplicate check-in returns existing status, not a second attendance record. Online attendance verification must be organizer-defined; never count a click as attendance automatically.

Victory effects: practice completion card, provisional Top 3 confetti, official winners spotlight/crown/gold-silver-bronze. Use canvas-confetti with cleanup and reduced-motion fallback. Original synthesized fanfare (Web Audio API) or licensed assets; volume control/mute, browser restrictions handled without blocking UI. No public autoplay. For provisional rank, explicit “อันดับชั่วคราว”; celebration only on relevant result/view, not every realtime update. Achievement badges do not change official scoring. Share card opt-in; omit email, real name unless permitted; no QR ticket token on share card.

## 8. Architecture & Technical Stack

- UI: semantic HTML5, Tailwind CSS, JavaScript ES modules, Vite. Google AI Studio Build defaults to React for web apps; if its scaffold already uses React/TypeScript, retain that scaffold and Tailwind rather than force a rewrite. This is a compatibility choice, not a change to system requirements. Record actual stack in README and keep subsequent modules on it.
- Production: Firebase Authentication (web email link or approved BU identity flow), Firestore, Cloud Functions, Firebase App Check. Firebase Admin SDK only on trusted server, never client. Admin roles via server-managed claims/assignment; every sensitive function checks event scope.
- Firestore `onSnapshot()` for public event leaderboard top 3/limited results; unsubscribe on unmount; avoid reading entire collections. Cloud Functions enforce scoring, identity, dedupe, registration, check-in, winner approval. Do not use browser direct writes for official score/ticket/leaderboard or admin authorization.
- Hosting: Firebase Hosting preferred; Vercel/Netlify can host exported static frontend with configured Firebase services, auth domains, CORS and routing; actual deploy requires project credentials/permissions and billing review. No Gemini API key or runtime generative AI needed for this application.
- Assets: local SVG/CSS, optimized approved WebP images, locally packaged icons (e.g. Lucide); canvas-confetti, QR generation/scanning library, Chart.js and SheetJS or approved alternatives only when required by modules. Avoid external hotlinks and unnecessary dependencies.
- Config: `.env.example` only with placeholder values; Firebase client config is not an admin credential; protect private keys, HMAC secrets and credentials on server. Separate demo/dev/staging/prod; no PII in demo or test fixtures. Explicit mode indicator; fail closed if production is misconfigured; never fall back silently to demo.

```mermaid
flowchart LR
  U[Participant UI] --> A[Firebase Auth and App Check]
  M[Admin UI] --> A
  U --> F[Cloud Functions]
  M --> F
  A --> F
  F --> D[(Private Firestore)]
  F --> P[(Public ranking projection)]
  P -->|onSnapshot| U
```

## 9. Firestore Data Model (proposed contract)

Canonical paths; use event-scoped subcollections. Server timestamps and immutable IDs. For UI demo use safe subset of DTOs, not private records.

| Path | Key fields / purpose |
|---|---|
| `events/{eventId}` | titleTh, titleEn, description, bannerUrl, speakerPublic, startAt/endAt, venue, attendanceModes, registrationOpenAt/CloseAt, competitionOpenAt/CloseAt, status, rankingStatus, published, quizConfig, privacyNoticeVersion, themeVersion |
| `events/{eventId}/questions/{questionId}` | bankType, text, choices, correctChoiceId, explanation, difficulty, version, active; private |
| `events/{eventId}/quizSessions/{sessionId}` | uid, attemptKey, mode, configVersion, questionOrder, currentIndex, issuedAt, deadlineAt, status, totalScore, totalElapsedMs, finishedAt; private |
| `events/{eventId}/quizSessions/{sessionId}/answers/{questionIndex}` | choiceId, receivedAt, elapsedMs, isCorrect, points, requestId; private |
| `events/{eventId}/attemptClaims/{attemptKey}` | uid, sessionId, createdAt, status; server only |
| `events/{eventId}/registrations/{registrationId}` | uid, email, fullName, participantType, unitId, attendanceMode, consent fields, displayAlias, avatarId, status, createdAt, updatedAt; private |
| `events/{eventId}/registrationClaims/{emailKey}` | registrationId, uid; server only |
| `events/{eventId}/leaderboard/{entryId}` | displayName, publicUnitName, avatarId, totalScore, totalElapsedMs, finishedAt; server-approved public projection, no email/UID |
| `events/{eventId}/tickets/{ticketId}` | registrationId, uid, tokenDigest, status, issuedAt, scoreSnapshot, rankSnapshot, checkedInAt; private |
| `events/{eventId}/winners/{rank}` | rank, entryId, displayName, publicUnitName, avatarId, score, approvedAt; public only after publication |
| `events/{eventId}/auditLogs/{logId}` | actorUid, action, targetId, timestamp, reason, minimal change metadata; restricted |
| `events/{eventId}/analytics/{period}` | aggregate metrics, counts, timestamps; restricted |
| `events/{eventId}/adminAssignments/{uid}` | assigned roles; restricted |
| `units/{unitId}` | approved nameTh/nameEn, active |

Event status: `draft|published|closed|archived`; ranking status: `not_started|live|review|official`. Registration window and competition window evaluated separately at server. Session status: `active|completed|expired|invalidated`; registration status: `confirmed|cancelled`; ticket status: `valid|revoked|checked_in`. Consider minimal public event projection if private fields are later added; Firestore reads expose entire allowed documents, not individual fields.

Indexes: leaderboard composite ordering on totalScore DESC, totalElapsedMs ASC, finishedAt ASC and document ID ASC (verify SDK/index constraints); indexes for admin filters derived from implemented queries. Use transactions for attempt/registration uniqueness, finalization and check-in; design idempotent retries. Official result publication must be consistent (single transaction where feasible), freeze eligible snapshots and audit post-close changes.

### Backend contract (later modules; indicative)

`startOfficialQuiz(eventId, requestId)`, `getCurrentQuestion(eventId, sessionId)`, `submitAnswer(eventId, sessionId, questionIndex, choiceId, requestId)`, `finalizeQuiz(eventId, sessionId, requestId)`, `registerEvent(eventId, form, requestId)`, `getMyPass(eventId)`, `checkIn(eventId, qrToken, requestId)`, `publishWinners(eventId, requestId)`. Authenticate, validate payload, verify ownership and window/status, check App Check where supported, enforce rate limits; return typed success/error, never raw server exceptions. Stable error codes: UNAUTHENTICATED, FORBIDDEN, EVENT_CLOSED, ALREADY_ATTEMPTED, TIMEOUT, DUPLICATE_REGISTRATION, CAPACITY_FULL, INVALID_TICKET, OFFLINE, INTERNAL. Client handles actionable Thai error states.

## 10. Privacy, Security & Operations

Deny-by-default security rules. Public reads only published event information and sanitized ranking/approved winners; all sensitive writes server-side. Participant reads only authorized own records. Admin authorization checked on server with event-specific role; no admin role from localStorage or client flags. App Check complements but does not replace auth and authorization. No keys in public JavaScript. Rate limit costly endpoints; log suspicious behavior without unnecessary PII. Export accessible only to authorized staff; escape formula injection in Excel/CSV; restrict download and sharing. No leaderboard email or personal identifiers; display alias by default, real name only with separate optional permission; privacy review of unit display and small groups. Retention, lawful basis, notice, deletion procedure, access requests and hosting region must be approved by BU before launch. Backups, incident response, alerting, budget alerts (not hard spend caps), concurrency limits and monitoring before production; Cloud Functions billing requirements to be verified in chosen Firebase project.

## 11. QA & Definition of Done

For every module: preserve previous behavior, build passes, no console errors, no broken navigation, keyboard and mobile testing, honest preview labels, error/empty/loading states, README and changelog updated. Run available automated tests and report actual outcomes; never claim unrun tests passed.

Production gate: verify email flow and allowed domains, score boundary/timeout, ties and deterministic ranking, one official attempt under simultaneous requests, duplicate/late answers, refresh/reconnect, hidden keys, denied unauthenticated writes, admin role boundaries, concurrent registrations and QR check-ins, privacy fields, no PII exposure, provisional vs official results, sound/motion accessibility, online attendance mechanism, mobile 320/390/768/1440px, load testing at organizer-approved concurrency, recovery from failures, cost/billing review and BU owner sign-off.

## 12. Inputs Still Required / Owner Approval

- ชื่อกิจกรรมจริง, รายละเอียด, วิทยากรและรูปที่ได้รับอนุญาต, วันที่/เวลา, สถานที่, ช่องทาง Online, ที่นั่ง, ของรางวัล, เวลาปิดแข่งขัน/ลงทะเบียน
- คลังคำถาม AUN-QA ที่ผ่านการตรวจสอบเนื้อหา และเฉลยแยก practice/official
- Master data คณะ/หน่วยงาน, นโยบายยืนยันตัวตนและโดเมน, กติกาตัดสินกรณีเสมอและสิทธิ์ชิงรางวัล
- โลโก้และ Brand Guidelines ที่ได้รับอนุญาต, Privacy Notice, retention, ผู้ดูแลและเจ้าหน้าที่ Check-in, วิธีตรวจ attendance online, Firebase project/billing/region และ expected load

Demo: `demo-aunqa-001`, “AUN-QA Training — ตัวอย่างกิจกรรม”, fake aliases only; no real date, venue, speaker, enrollment numbers, prizes or official names without input. User-facing placeholders clearly say “รอประกาศรายละเอียด”.

## 13. Developer Workflow for Vibe Coding

1. Place this file in project root as `project_blueprint.md` (or supply entire content to the coding agent if file upload is unavailable).
2. Run `module_01_prompt.md` only; review preview against acceptance checklist before starting next module.
3. Save working baseline (version control/export). Use one scoped prompt per module; avoid rewriting completed modules; note changes in `CHANGELOG.md`.
4. Keep services behind interfaces; replace mock adapter with Firebase adapter only in its assigned module. Never connect production data until configuration, security review and permission are ready.
5. At each module completion, report files changed, real features vs placeholders, build/test results, known limitations and next integration contract.

## 14. Technical References

- Google AI Studio Build: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- Firebase web email link: https://firebase.google.com/docs/auth/web/email-link-auth
- Firestore realtime listeners: https://firebase.google.com/docs/firestore/query-data/listen

References guide implementation, not proof that services have been configured. This blueprint does not contain source code, Firebase credentials, or a deployed application.

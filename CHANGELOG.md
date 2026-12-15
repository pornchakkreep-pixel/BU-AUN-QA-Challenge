# Changelog

## [0.1.0] - Module 01: Event Showcase & Gaming Dashboard

### Added
- Design system tokens (`src/styles/tokens.css`), reduced-motion rules (`src/styles/motion.css`), and Tailwind CSS v4 configuration (`src/index.css`) using the Midnight Gaming Arena palette and Space Grotesk / Kanit / Noto Sans Thai typography.
- Responsive navigation shell (`Sidebar`, `Header`, `BottomNav`, `Footer`) with desktop sidebar, mobile sticky bottom tabs, keyboard skip link, and `DEMO / ตัวอย่างระบบ` status markers.
- Original local SVG 3D-inspired artwork: Hero Trophy on floating podium (`TrophyArtwork`), five character avatars (`AvatarArt`), and Event Showcase illustration (`EventBannerArt`).
- Interactive Arena homepage (`HomePage`) with Hero (`PLAY. LEARN. WIN.`), config-derived Mission Rules (`MissionStats`), `AUN-QA Speed Challenge` mission card (`QuestCard`), 2/1/3 `Hall of Fame` podium (`Podium`), `AvatarPicker`, and `EventCard`.
- Hash routing (`src/state/router.ts`) supporting `#/`, `#/event/:eventId`, `#/avatar`, `#/play`, `#/ranking`, `#/register`, `#/pass`, and localized `NotFoundPage`.
- Typed mock service adapter (`src/services/eventService.ts`) with deterministic ranking sort and loading/empty/recoverable-error UI boundaries (`StateBlocks`).
- Validated localStorage persistence (`buquest:v1:preferences`) for `muted` (default `true`) and `avatarId` (default `null`) with corrupt/blocked storage resilience.
- Unit tests in `src/tests/module01.test.ts` and project documentation (`README.md`, `project_blueprint.md`).

## [0.1.1] - Multilingual, Festive Theme & Multi-Game Expansion

### Added
- Trilingual localization (`th`, `en`, `zh`) with `LanguageSwitcher` persisted in `buquest:v1:preferences`.
- Christmas & New Year color palette (Deep Winter Pine `#071310`, Evergreen `#0E211B` / `#152E26`, Festive Crimson `#C92A37`, Holly Emerald `#1F7A5C`, Champagne Gold `#FFD166`, Snow Ivory `#FAF7F2`).
- Expanded demo catalog to 4 quality games (`AUN-QA Challenge`, `PDCA Quality Sprint`, `EdPEx Excellence Arena`, `OBE & Curriculum Quest`) and 57 public-safe trilingual sample questions (`10 + 12 + 15 + 20`) with `GameCatalog` switcher and read-only `SampleQuestionsPreview`.

## [0.1.2] - Netlify Demo Deployment Preparation

### Added
- `netlify.toml`, `public/_redirects`, `.nvmrc`, `package-lock.json`, and updated `.env.example` / `.gitignore` for reproducible static Vite (`dist/`) deployment on Netlify.
- Explicit `VITE_APP_MODE` configuration (`src/config/appMode.ts`) with fail-closed guard if `production` mode is configured before Modules 03–07 backend readiness.
- `DemoNoticeBanner` displaying the non-competitive Thai demo disclaimer across participant routes.
- Direct SPA pathname + hash routing (`parseAppRoute`) and `SessionRecoveryPage` for `/quiz/:sessionId` and `/result/:sessionId` direct/refresh recovery.
- Thai deployment handbook (`DEPLOY_NETLIFY.md`) and QA readiness report (`DEPLOYMENT_READINESS.md`).

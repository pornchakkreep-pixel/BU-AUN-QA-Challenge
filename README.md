# BU Quality Quest: AUN-QA Challenge (Module 01)

Event Showcase & Campus Gaming Dashboard prototype for **BU Quality Quest: AUN-QA Challenge** (Academic Quality Standards Office, Bangkok University).

> **Current Mode:** `DEMO / ตัวอย่างระบบ` (Module 01 — Frontend-only prototype). No Firebase credentials, live API, user authentication, official quiz engine, registration submission, or real QR tickets are active in this module.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with design tokens in `src/styles/tokens.css`
- **Icons & Art:** `lucide-react` + original local SVG/CSS 3D-inspired artwork (`src/assets/`)
- **Routing:** Client-side Hash Routing (`#/`, `#/event/:eventId`, `#/avatar`, `#/play`, `#/ranking`, `#/register`, `#/pass`)
- **Tests:** Node built-in test runner (`node --test` via `tsx`)

## Commands

```bash
# Install dependencies cleanly from package-lock.json (Node >= 22.12.0)
npm ci

# Run development server (port 3000)
npm run dev

# Type-check
npm run lint

# Run unit tests
npm test

# Production static build (outputs to dist/)
npm run build

# Local smoke preview of production build
npm run preview
```

> **Release Mode (`VITE_APP_MODE`):** Defaults to `demo` for public preview (`โหมดทดลองใช้งาน — คะแนนไม่ใช้แข่งขันชิงรางวัลและยังไม่รับลงทะเบียนจริง`). Setting `VITE_APP_MODE=production` fails closed until Modules 03–07 Firebase/backend integrations are implemented and approved. See [`DEPLOY_NETLIFY.md`](./DEPLOY_NETLIFY.md) and [`DEPLOYMENT_READINESS.md`](./DEPLOYMENT_READINESS.md).

## Routes

| Route (`#/...` or `/...`) | Page Component | Purpose |
|---|---|---|
| `/` | `HomePage` | The Arena showcase (Hero, 4-Game Catalog, Mission Rules, Next Quest, Podium, 57 Sample Questions Preview, Avatar Picker, Event Showcase) |
| `/event/:eventId` | `EventPage` | Demo event details & sample question preview loaded via `eventService` |
| `/avatar` | `AvatarPage` | Accessible avatar picker (`tiger`, `fox`, `panda`, `astronaut`, `robot`) |
| `/play` | `PlayEntryPage` | Entry view for Practice (Module 02) & Official Challenge (Modules 03–05) |
| `/ranking` | `RankingPage` | Sample Top 3 podium, sorted demo list, and deterministic ranking rules |
| `/register` | `RegisterEntryPage` | Informational preview of planned registration fields (Module 05) |
| `/pass` | `PassEntryPage` | Empty state explaining Digital Pass & QR generation in Module 05 |
| `/quiz/:sessionId`, `/result/:sessionId` | `SessionRecoveryPage` | Honest session recovery notice on direct URL visit or browser refresh |
| `*` | `NotFoundPage` | Localized not-found view with Home action |

## Directory Structure

```text
project_blueprint.md
README.md
CHANGELOG.md
src/
  main.tsx
  App.tsx
  index.css
  app/
    AppShell.tsx
    QuestContext.tsx
  pages/
    HomePage.tsx
    EventPage.tsx
    AvatarPage.tsx
    PlayEntryPage.tsx
    RankingPage.tsx
    RegisterEntryPage.tsx
    PassEntryPage.tsx
    NotFoundPage.tsx
  components/
    layout/        # Sidebar, Header, BottomNav, Footer
    arena/         # Hero, GameCatalog, MissionStats, QuestCard, SampleQuestionsPreview, EventCard
    ranking/       # Podium, RankingList
    profile/       # AvatarPicker, SoundToggle, LanguageSwitcher
    common/        # Button, Card, StatusLabel, StateBlocks
  data/demo/       # demoEvent.ts (4 games), demoQuestions.ts (57 questions), demoLeaderboard.ts, avatars.ts
  i18n/            # translations.ts (th / en / zh)
  services/        # eventService.ts (EventService interface & mock adapter)
  state/           # preferences.ts (buquest:v1:preferences), router.ts
  styles/          # tokens.css (Christmas & New Year theme), motion.css
  assets/          # TrophyArtwork.tsx, AvatarArt.tsx, EventBannerArt.tsx
  tests/           # module01.test.ts
  types/           # quest.ts
```

## Updating Demo Data

All demo fixtures live in `src/data/demo/`:
- `demoEvent.ts`: Preserves `demoEvent` (`demo-aunqa-001`, expanded to 10 questions / 1500 MAX XP) and `demoEvents` (4 games totaling 57 questions: AUN-QA Challenge, PDCA Quality Sprint, EdPEx Excellence Arena, OBE & Curriculum Quest).
- `demoQuestions.ts`: Holds 57 read-only trilingual (`th`/`en`/`zh`) sample questions across the 4 games without answer keys.
- `demoLeaderboard.ts`: Preserves original `demoLeaderboard` (`QualityTiger`, `CreativeFox`, `SmartPanda`) plus per-game sample boards in `demoLeaderboardsByEvent`. `sortLeaderboard()` automatically sorts by `totalScore DESC`, `totalElapsedMs ASC`, `finishedAt ASC`, `entryId ASC`.
- `avatars.ts`: Contains the 5 character definitions (`tiger`, `fox`, `panda`, `astronaut`, `robot`).

## Persistence & Privacy Boundary (Module 01)

Only `buquest:v1:preferences` is persisted in `localStorage` with shape `{ muted: boolean, avatarId: AvatarId | null, locale: 'th' | 'en' | 'zh' }` (defaults: `{ muted: true, avatarId: null, locale: 'th' }`). No PII, email addresses, real participant names, tickets, official scores, or answer keys are stored.

## Integration Handoff for Module 02 (Quiz & Gamification)

1. **Service Boundary:** Module 02 should read event & quizConfig from `useQuest().event` / `eventService.getEvent(eventId)` and add a local Practice Question Bank service without altering the `EventService` interface.
2. **Routing:** Add `#/quiz/:sessionId` and `#/result/:sessionId` routes to `src/state/router.ts` and `src/app/AppShell.tsx`.
3. **Preferences Integration:** Read `useQuest().preferences.muted` before playing synthesized Web Audio API sound effects (never autoplay when `muted === true`) and read `useQuest().preferences.avatarId` for the player badge in quiz/result screens.
4. **Mode Guardrail:** Keep Practice mode local and clearly separated from Official Challenge; keep Official Challenge locked until Modules 03–05 backend authentication and server timing are implemented.

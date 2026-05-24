# Milad Hassani Portfolio — Project Summary

## Project
- Portfolio website for Milad Hassani at `C:\Users\DELL\AppData\Local\Temp\opencode\milad-portfolio`
- Live at: Vercel (imported from GitHub)
- GitHub: `https://github.com/mmiladhassani-maker/milad-hassani-portfolio`
- Admin dashboard at `/admin` with password: `admin123`

## Stack
- Next.js 16.2.6, TypeScript, Tailwind CSS v4, Framer Motion, Three.js (@react-three/fiber, drei)
- lucide-react (icons), exceljs (Excel export), next-themes (dark/light)

## Design
- Amber/gold accent (#d97706) — NO purple allowed
- Dark + light mode with toggle (localStorage persisted)
- Premium/luxury feel inspired by moncy.dev, nareshkhatri.site, toyfight.com
- Mouse-following dual-layer glow + particle trail (MouseGlow.tsx)
- 3D floating ambient particles in hero (Scene3D.tsx) — 60 tiny Three.js points with additive blending, mouse-rotate
- Scroll progress bar at top (ScrollProgress.tsx)
- Floating island navbar with scroll hide/show, active section pill, mobile menu

## Sections
1. **Hero** — canvas particles (120) with connection lines, parallax scroll, floating "websites" text
2. **About** — scroll-triggered counter animations (Projects/Clients/Years), stagger reveals, hover tilt cards
3. **Projects** — 3D perspective tilt on hover using useMotionValue/useSpring
4. **Skills** — animated progress bars per skill using useScroll/useTransform
5. **Testimonials** — horizontal scroll-driven carousel via transform x
6. **Contact** — floating label form, posts to /api/contact
7. **Footer** — slide-up entrance, hover bounce icons

## API Routes
- `POST /api/contact` — saves to data/messages.json + data/messages.xlsx (exceljs with formatted amber header, borders, auto-filter) + sends Telegram notification
- `GET /api/messages` — reads data/messages.json
- `GET/POST/PUT/DELETE /api/projects` — CRUD against data/projects.json

## Telegram Integration
- Bot token + Chat ID stored in `.env.local` (gitignored)
- Chat ID: `1162073707` (user: @Miladhas_420)
- On contact form submit: sends formatted message with Name, Email, Message, Date

## Environment
- `.env.local` has TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
- Port 3000 for dev server
- `npm run dev` to start
- `npm run build` to build

## Data Files (at project root)
- `data/messages.json` — all contact form submissions
- `data/messages.xlsx` — same data in formatted Excel
- `data/projects.json` — editable project entries (CRUD via admin)

## Vercel Deployment
- On Vercel, file writes go to `/tmp/data/` (ephemeral, lost on redeploy)
- Source files in `data/` are used as seed when `/tmp/data/` is empty
- Telegram is the primary delivery method — always works
- `.env.local` is NOT committed to git (must be manually added on Vercel dashboard)
- Deploy command: `vercel --token <token> --prod --yes` (token in .env.local)

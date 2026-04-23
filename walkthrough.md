# NEMESIS ESPORTS — Command Deck: Complete Walkthrough
**Version 1.0 | April 2026 | Technical Head Edition**

---

# ═══════════════════════════════════════════════
# SECTION 1 — MISSION, VISION & DESIGN PHILOSOPHY
# ═══════════════════════════════════════════════

> **PURPOSE OF THIS SECTION:** This is the "soul document." Every design decision, every color choice, every word on the website must be traceable back to something in this section. Please read carefully and flag any misalignment before we build.

---

## 1.1 — What NEMESIS ESPORTS Actually Is

NEMESIS is **not a gaming clan.** It is not a Discord server or a YouTube channel.

NEMESIS ESPORTS is a **structured competitive gaming organization** built on three pillars:

| Pillar | Meaning in Practice |
|--------|---------------------|
| **Platform** | NEMESIS creates the arena — the infrastructure for competitive play to happen |
| **Pipeline** | NEMESIS finds raw talent at city/state level and funnels it toward national visibility |
| **Media Engine** | NEMESIS produces broadcast-quality content that makes players, fans, and sponsors want to be associated with it |

The pamphlet says *"Building Opportunities, Shaping Champions."* This is not marketing copy. It is the **operating thesis**. Every feature on the website must serve one of these two verbs — **build** or **shape**.

---

## 1.2 — The Core Mission

> **"To be India's most technically credible esports organization — where grassroots talent gets a national stage and brands get a youth-first media channel."**

### Breaking it down:

**"Most technically credible"** → The website itself is the proof. It cannot look like a Canva template. The tech stack, the real-time features, the OBS integration — these ARE the proof of the mission, not just a tool to describe it.

**"Grassroots talent gets a national stage"** → The NMN (Nemesis Mumbai National Series) with 1,024 teams and ₹5,00,000 prize pool IS this stage. The tournament bracket on the website is not decorative — it is a live scoreboard of dreams.

**"Brands get a youth-first media channel"** → The 16–30 age demographic, the 5,000+ active players, the Instagram presence (@NEMESIS_ESPORTS) — this is the media product being sold to sponsors.

---

## 1.3 — The Vision (3-Year Arc)

Reading between the lines of the pamphlet, here is the implied trajectory:

**Year 1 (NOW) — Establish Authority**
- Launch NMN as flagship event with 1,024 BGMI teams
- Prove production quality at LAN finale (LED Stage, Mumbai venue)
- Onboard at least 1 Title Sponsor (₹5L) + 2 Associate Sponsors
- Build the "Digital Combat Pass" email list as an asset

**Year 2 — Expand Genres**
- Add VALORANT, Free Fire, CODM circuits (the "locked" cards on the Arena page)
- Use NMN data (viewership, registrations, engagement) as proof for bigger sponsors
- Explore merchandise as secondary revenue

**Year 3 — Ecosystem**
- NEMESIS becomes a media property, not just a tournament org
- Talent signing, branded apparel, streaming partnerships, etc.

**Why this matters for the website:** The site must be built to *grow*. The Arena page shouldn't just show one tournament — it must be a CMS-driven page where new tournaments can be added. The Syndicate page must have live analytics hooks so we can show Sponsor data over time.

---

## 1.4 — The NMN Tournament: Anatomy of the Flagship

The **Nemesis Mumbai National Series (NMN)** is the cornerstone event.

```
┌─────────────────────────────────────────────────────┐
│              NMN TOURNAMENT STRUCTURE                │
│                                                     │
│  PRELIMINARY      1,024 Teams   64 Groups           │
│  (Online)         Top 4/group advance → 256 teams   │
│                                                     │
│  QUALIFIERS       256 Teams    16 Groups             │
│  (Online)         Top 2/group advance → 32 teams    │
│                                                     │
│  PRE-QUARTERS     64 Teams     4 Groups              │
│  (Online)         Top 8 advance → 32 teams           │
│                                                     │
│  QUARTER FINALS   32 Teams     2 Groups              │
│  (Online)         Top 4 advance → 8 teams            │
│                                                     │
│  SEMI FINALS      24 Teams                          │
│  (Online)         Top 8 advance                     │
│                                                     │
│  GRAND FINALS     16 Teams     1 Group               │
│  (LAN - Mumbai)   CHAMPION CROWNED                  │
└─────────────────────────────────────────────────────┘
```

**Prize Pool: ₹5,00,000**
**Format:** Pan-India online → Grand LAN Finale in Mumbai

---

## 1.5 — Sponsorship Intelligence

These are the tiers as extracted from the actual pamphlet. This is the **authoritative data** that must drive the Syndicate page:

### Tier 1 — Title Sponsor
- **Investment:** ₹5,00,000
- **Slots:** 1 (Exclusive)
- **Deliverables:**
  - "Powered by [Brand]" naming rights across ALL event materials
  - Primary stage presence at LAN (LED board, backdrop)
  - 20 Instagram Reels (co-branded)
  - 150 player engagement touchpoints
  - Dedicated content series
  - Logo on OBS overlay during live stream (PREMIUM PLACEMENT)
  - Data & Insights Report post-event

### Tier 2 — Sponsor (Co-Powered)
- **Investment:** ₹2,50,000
- **Slots:** 2
- **Deliverables:**
  - Major logo on all event graphics
  - 12 Instagram Reels
  - 80 player engagement touchpoints
  - Secondary logo on live stream overlay

### Tier 3 — Associate Sponsor
- **Investment:** ₹1,20,000
- **Slots:** 5
- **Deliverables:**
  - Logo on posters/banners/social graphics
  - 3 Instagram Reels
  - 10 player feedback entries
  - Logo on stream lower-thirds

### Tier 4 — Supporting Sponsor
- **Investment:** ₹50,000
- **Slots:** Unlimited
- **Deliverables:**
  - Logo on final event creatives
  - 3 Instagram Story mentions
  - Digital appreciation certificate

### Add-On Packages
| Package | Price |
|---------|-------|
| Giveaway Partner | ₹80,000 |
| MVP Award Sponsor | ₹60,000 |
| Content Series Partner | ₹1,00,000 |

---

## 1.6 — The Audience Profile (Critical for Sponsor Pitch)

| Metric | Value |
|--------|-------|
| Age Group | 16–30 years |
| Active Players | 5,000+ |
| Tournament Teams | 1,024 (NMN) |
| Instagram | 26,500+ followers |
| Profile | Mobile-first, digital-native, competitive gamers |
| Geography | Pan-India, LAN finale in Mumbai |

---

## 1.7 — Design Philosophy: "The Command Deck"

### The Core Metaphor
A **Command Deck** is where commanders direct operations. It is not decorative — it is functional. Every pixel has a purpose. This metaphor dictates:

- **No clutter.** If it doesn't serve a function, it doesn't exist on screen.
- **Data is decoration.** Stats, countdowns, live numbers — these ARE the design.
- **The user is a commander.** They should feel *in control* and *informed*, not entertained.

### Revised Color Palette (Based on ACTUAL Brand Assets)

> [!IMPORTANT]
> Initial proposal used "Electric Violet." The actual brand uses Orange-Red gradient. All design decisions must use the true brand identity below.

```css
/* NEMESIS BRAND COLORS — ACTUAL */
--nemesis-orange:     #FF6A00;   /* Primary brand orange */
--nemesis-red:        #C0392B;   /* Gradient end / danger/live */
--nemesis-black:      #080808;   /* Obsidian background */
--nemesis-dark:       #111111;   /* Card backgrounds */
--nemesis-darker:     #0D0D0D;   /* Elevated surfaces */
--nemesis-white:      #FFFFFF;   /* Primary text */
--nemesis-grey:       #A0A0A0;   /* Secondary text */
--nemesis-lime:       #AAFF00;   /* LIVE / ACTIVE indicators only */
--nemesis-glass:      rgba(255,106,0,0.08); /* Glassmorphism tint */
--nemesis-glow:       0 0 20px rgba(255,106,0,0.4); /* Neon glow */
```

### Typography Decisions

```
ORBITRON         → All headings, tournament names, stat numbers
                   Reason: Military-grade, futuristic, wide letterforms
                   
JETBRAINS MONO   → All data points, code, timestamps, IDs
                   Reason: Technical precision, "Technical Head" feel
                   
INTER            → Body copy, descriptions, sponsor text
                   Reason: Maximum readability, premium neutrality
```

### Motion Philosophy

| Motion Type | Rule |
|-------------|------|
| Entrance | Elements ENTER from bottom, never from top (authority enters from below, rises) |
| Duration | Fast: 200ms, Normal: 400ms, Slow: 700ms. Never exceed 1s |
| Easing | `cubic-bezier(0.16, 1, 0.3, 1)` — snappy deceleration only |
| Loops | Only for "LIVE" indicators (pulse), ticker scrolls, and scan lines |
| Hover | Scale 1.02 + glow intensify. Never move position on hover |

### The "Proof of Capability" Principle
Every section of the site must **prove** a claim, not just state it:
- Claim: "We have production-grade streaming" → Proof: OBS overlay integration shown live
- Claim: "We have 1,024 teams" → Proof: Real-time registration bar showing slot fill %
- Claim: "We reach 5,000+ players" → Proof: Live leaderboard with real player names

---

## 1.8 — Contact & Identity (Final Verified Values)

| Field | Value |
|-------|-------|
| Email | nemesis.esports23@gmail.com |
| Phone 1 | +91 84335 18833 |
| Phone 2 | +91 81049 04202 |
| Instagram | @NEMESIS_ESPORTS |
| Location | Mumbai, India |
| Tournament | Nemesis Mumbai National Series (NMN) |

---

---

# ═══════════════════════════════════════════════
# SECTION 2 — FRONTEND ARCHITECTURE
# ═══════════════════════════════════════════════

---

## 2.1 — Tech Stack Decision

| Decision | Choice | Why |
|----------|--------|-----|
| Framework | **Next.js 14 (App Router)** | SSR for SEO, API routes, image optimization |
| Language | **TypeScript** | Type safety for Supabase schema + API responses |
| Animations | **Framer Motion** | Physics-based motion, scroll-triggered animations |
| State | **Zustand** | Lightweight global state (live ticker data, auth) |
| Styling | **Vanilla CSS + CSS Modules** | Full control, no Tailwind bloat |
| Icons | **Lucide React** | Clean, consistent, lightweight |
| Counters | **React CountUp** | Scroll-triggered number animations |
| Real-time | **Supabase JS client** | WebSocket leaderboard subscription |

---

## 2.2 — File Structure

```
e:/nemisis esports/
├── public/
│   ├── logos/
│   │   ├── nemesis-full-dark.png      (IMG_20260406_163432.png)
│   │   ├── nemesis-full-light.png     (IMG_20260405_113133.png)
│   │   ├── nemesis-emblem.png         (IMG_20260406_162719_168.webp)
│   │   └── nmn-logo.png               (WhatsApp Image NMN badge)
│   ├── hero-reel.mp4                  (YOU PROVIDE THIS)
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                 (Root layout with Navbar + metadata)
│   │   ├── globals.css                (Design system / CSS variables)
│   │   ├── page.tsx                   (NEXUS — Homepage)
│   │   ├── arena/
│   │   │   └── page.tsx               (ARENA — Tournaments)
│   │   ├── syndicate/
│   │   │   ├── page.tsx               (SYNDICATE — Sponsor Portal)
│   │   │   └── deck/
│   │   │       └── page.tsx           (Hidden Sponsor Deck)
│   │   ├── leaderboard/
│   │   │   └── page.tsx               (Live Leaderboard)
│   │   ├── about/
│   │   │   └── page.tsx               (About / Archive / Legacy)
│   │   └── api/                       (Backend API Routes — see Section 3)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/
│   │   │   ├── GlitchText.tsx
│   │   │   ├── AnimatedCounter.tsx
│   │   │   ├── CountdownTimer.tsx
│   │   │   ├── PulseTicker.tsx
│   │   │   ├── NeonButton.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   └── LiveBadge.tsx
│   │   ├── features/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── TournamentCard.tsx
│   │   │   ├── BracketVisual.tsx
│   │   │   ├── SponsorTierCard.tsx
│   │   │   ├── LiveLeaderboard.tsx
│   │   │   ├── RegistrationForm.tsx
│   │   │   └── SponsorForm.tsx
│   │   └── overlays/
│   │       └── OBSOverlay.tsx         (Special page for OBS browser source)
│   │
│   ├── lib/
│   │   ├── supabase.ts                (Supabase client init)
│   │   ├── supabase-server.ts         (Server-side Supabase client)
│   │   └── constants.ts              (Shared config values)
│   │
│   └── types/
│       └── index.ts                   (TypeScript interfaces)
```

---

## 2.3 — Page-by-Page Breakdown

### PAGE 1: NEXUS (Homepage) — `src/app/page.tsx`

```
┌─────────────────────────────────────────────────┐
│  [PULSE TICKER]  ●LIVE  [ACTIVE:450+] [₹5,00,000] [NEXT:02D 14H] │
├─────────────────────────────────────────────────┤
│                                                 │
│    [VIDEO BACKGROUND — hero-reel.mp4 muted]     │
│                                                 │
│    NEMESIS                                      │
│    ══════════════════════                       │
│    DOMINANCE  DEFINED                           │
│                                                 │
│    [ENTER THE ARENA]    [PARTNER WITH US]       │
│                                                 │
├─────────────────────────────────────────────────┤
│  STAT 1         STAT 2         STAT 3           │
│  1,024          ₹5,00,000      26,500+          │
│  TEAMS          PRIZE POOL     COMMUNITY        │
├─────────────────────────────────────────────────┤
│  NMN — FEATURED EVENT                           │
│  [NMN Logo] Mumbai National Series              │
│  Registration: [████░░] 312/1024 SLOTS FILLED   │
│  Prize Pool: ₹5,00,000                          │
│  [REGISTER NOW]                                 │
├─────────────────────────────────────────────────┤
│  THE STANDARD WE SET (Legacy/Archive)           │
│  Technical Specs: OBS | 4K | Low-latency        │
├─────────────────────────────────────────────────┤
│  COMMUNITY — 26,500+ strong                     │
│  [@NEMESIS_ESPORTS]  [FOLLOW]                   │
└─────────────────────────────────────────────────┘
```

**Key Components:**
- `<PulseTicker />` — `position: sticky; top: 0;`, z-index 999, scrolls forever
- `<HeroSection />` — `<video autoplay muted loop>` with fallback CSS animation
- `<GlitchText text="DOMINANCE DEFINED" />` — CSS keyframe glitch
- `<AnimatedCounter target={1024} />` — fires on Intersection Observer
- `<CountdownTimer targetDate="2026-07-01" />` — DD:HH:MM:SS flip animation

---

### PAGE 2: ARENA (Tournaments) — `src/app/arena/page.tsx`

```
┌──────────────────────────────────────────────────┐
│  ARENA — THE BATTLEGROUND                        │
│  WHERE LEGENDS ARE MADE                          │
├──────────────────────────────────────────────────┤
│  ● ACTIVE EVENT                                  │
│  ┌────────────────────────────────────────────┐  │
│  │  [NMN Logo]  NMN SEASON 1 — BGMI           │  │
│  │  Prize: ₹5,00,000   Teams: 1,024           │  │
│  │  Status: REGISTRATION OPEN                 │  │
│  │  [████░░░░░░] 312 / 1024 Slots             │  │
│  │  Closes in: 04D 12H 30M                    │  │
│  │  [REGISTER NOW]  [VIEW BRACKET]            │  │
│  └────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────┤
│  TOURNAMENT STRUCTURE                            │
│  PRELIMINARY → QUALIFIERS → QF → SF → FINALS    │
│  [Animated bracket with stage-by-stage reveal]  │
├──────────────────────────────────────────────────┤
│  COMING SOON — FUTURE SEASONS                    │
│  [🔒 VALORANT]  [🔒 CODM]  [🔒 FREE FIRE]      │
└──────────────────────────────────────────────────┘
```

**Key animations:**
- Registration progress bar animates width on page load via CSS transition
- Bracket SVG draws itself using `stroke-dasharray` / `stroke-dashoffset` animation
- "Locked" future cards have blurred content + lock icon + "COMING SOON" label

---

### PAGE 3: SYNDICATE (Sponsor Portal) — `src/app/syndicate/page.tsx`

```
┌────────────────────────────────────────────────┐
│  NEMESIS ISN'T JUST AN ORG                     │
│  IT'S A MEDIA ENGINE.                          │
│  [Animated text reveal]                        │
├────────────────────────────────────────────────┤
│  AUDIENCE DATA (Sponsor bait)                  │
│  5,000+ Active Players | 16-30 | Pan-India     │
│  26,500 Instagram | 1,024 Tournament Slots     │
├────────────────────────────────────────────────┤
│  SPONSORSHIP TIERS                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌──┐  │
│  │ TITLE   │  │ SPONSOR │  │ASSOCIATE│  │  │  │
│  │ ₹5,00K  │  │ ₹2,50K  │  │ ₹1,20K  │  │  │  │
│  │[HOVER→] │  │         │  │         │  │  │  │
│  └─────────┘  └─────────┘  └─────────┘  └──┘  │
├────────────────────────────────────────────────┤
│  ADD-ON PACKAGES                               │
│  MVP Sponsor | Giveaway Partner | Content      │
├────────────────────────────────────────────────┤
│  READY TO PARTNER?                             │
│  [📞 +91 84335 18833]  [✉ Click-to-email]      │
│  [ACCESS SPONSOR DECK →]                       │
└────────────────────────────────────────────────┘
```

---

### PAGE 4: LIVE LEADERBOARD — `src/app/leaderboard/page.tsx`

```typescript
// Live Supabase subscription
const channel = supabase
  .channel('leaderboard')
  .on('postgres_changes', { 
    event: '*', 
    schema: 'public', 
    table: 'leaderboard' 
  }, (payload) => {
    updateLeaderboard(payload.new)
  })
  .subscribe()
```

- Rank 1 always has a golden glow effect
- Rank changes animate: ▲ green / ▼ red with number
- Name cells flash orange briefly on update (Supabase realtime trigger)

---

### PAGE 5: OBS OVERLAY — `src/app/obs/page.tsx`

> This is a **special page with no Navbar/Footer** — designed to be used as a Browser Source in OBS Studio.

```
┌──────────────────────────────────────────────────────────────────────────┐  
│ [NEMESIS LOGO]  NMN SEASON 1  |  #1 PHANTOM_X — 847pts  |  [SPONSOR LOGO]│
└──────────────────────────────────────────────────────────────────────────┘
```

Parameters passed via URL: `?match=QF_1&overlay=leaderboard&sponsor=title`

---

## 2.4 — Key Component Implementations

### `GlitchText.tsx`
```css
@keyframes glitch {
  0%   { clip-path: inset(40% 0 61% 0); transform: translate(-4px, 0); }
  20%  { clip-path: inset(92% 0 1% 0);  transform: translate(4px, 0); }
  40%  { clip-path: inset(43% 0 1% 0);  transform: translate(0, 0); }
  60%  { clip-path: inset(25% 0 58% 0); transform: translate(4px, 0); }
  80%  { clip-path: inset(54% 0 7% 0);  transform: translate(-4px, 0); }
  100% { clip-path: inset(58% 0 43% 0); transform: translate(0, 0); }
}
/* Pseudo-elements ::before and ::after with orange/red color offset */
```

### `PulseTicker.tsx`
```css
@keyframes ticker-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
/* Duplicate content so loop is seamless */
```

### `CountdownTimer.tsx`
- Calculates DD:HH:MM:SS from `targetDate` prop using `setInterval`
- Each digit block has `flip` animation on change (CSS 3D perspective transform)
- Stops and shows "EVENT STARTED" with `<LiveBadge />` when countdown hits zero

---

---

# ═══════════════════════════════════════════════
# SECTION 3 — BACKEND ARCHITECTURE (DEEP DIVE)
# ═══════════════════════════════════════════════

> **This is the engine room.** Everything the sponsor sees, everything the player experiences, and everything that runs during a live stream flows through here. We build this right from the ground up.

---

## 3.1 — Backend Philosophy

The backend serves **four masters simultaneously:**

1. **The Player** — Registration, confirmation, bracket updates, leaderboard
2. **The Sponsor** — Impression tracking, report generation, contact pipeline
3. **The Stream** — OBS overlay data, live leaderboard push, match state
4. **The Admin (You)** — Tournament management, email campaigns, data export

We architect for **all four from day one**, even if features roll out in phases.

---

## 3.2 — The Full Backend Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND ARCHITECTURE                         │
├─────────────────┬───────────────────────────────────────────────┤
│ LAYER           │ TECHNOLOGY                                    │
├─────────────────┼───────────────────────────────────────────────┤
│ API Server      │ Next.js API Routes (Node.js 20)               │
│ Standalone API  │ Express.js (for OBS WebSocket server)         │
│ Database        │ Supabase (PostgreSQL 15)                      │
│ Real-time       │ Supabase Realtime (WebSocket)                 │
│ Auth            │ Supabase Auth (JWT)                           │
│ Email           │ Brevo (formerly Sendinblue) — SMTP + API      │
│ File Storage    │ Supabase Storage (logos, overlays, reports)   │
│ OBS Integration │ obs-websocket-js (OBS WebSocket v5 protocol)  │
│ Security        │ Zod (validation) + rate-limiter-flexible       │
│ Secrets         │ .env.local + Vercel Environment Variables     │
│ Hosting         │ Vercel (frontend + API) + Railway (OBS server)│
└─────────────────┴───────────────────────────────────────────────┘
```

---

## 3.3 — Database Schema (Complete)

```sql
-- ============================================================
-- NEMESIS ESPORTS — SUPABASE SCHEMA
-- Run in Supabase SQL Editor in this exact order
-- ============================================================

-- ENABLE EXTENSIONS
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- TABLE 1: TOURNAMENTS
-- ============================================================
create table tournaments (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,                    -- "NMN Season 1"
  short_code      text unique not null,             -- "NMN_S1"
  game            text not null,                    -- "BGMI"
  status          text not null default 'upcoming', -- upcoming|registration_open|active|completed|cancelled
  prize_pool      integer not null,                 -- 500000 (in paise or rupees)
  max_teams       integer not null default 1024,
  registered_teams integer not null default 0,
  registration_opens_at timestamptz,
  registration_closes_at timestamptz,
  event_starts_at timestamptz,
  grand_final_date timestamptz,
  venue           text,                             -- "Mumbai LAN Venue TBD"
  rules_url       text,
  banner_url      text,
  is_featured     boolean default false,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- ============================================================
-- TABLE 2: REGISTRATIONS (Player/Team sign-ups)
-- ============================================================
create table registrations (
  id              uuid primary key default gen_random_uuid(),
  tournament_id   uuid references tournaments(id) on delete cascade,
  player_name     text not null,
  email           text not null,
  phone           text,
  game_uid        text not null,                    -- In-game ID
  team_name       text,
  team_size       integer default 1,
  slot_number     integer,                          -- Auto-assigned slot
  status          text default 'pending',           -- pending|confirmed|waitlisted|disqualified
  confirmation_token text unique default encode(gen_random_bytes(32), 'hex'),
  email_sent      boolean default false,
  registered_at   timestamptz default now(),
  confirmed_at    timestamptz,
  ip_address      inet,                             -- For anti-cheat/duplicate detection
  user_agent      text
);

-- Auto-increment slot number on insert
create or replace function assign_slot_number()
returns trigger as $$
begin
  select coalesce(max(slot_number), 0) + 1
  into NEW.slot_number
  from registrations
  where tournament_id = NEW.tournament_id;
  return NEW;
end;
$$ language plpgsql;

create trigger before_registration_insert
  before insert on registrations
  for each row execute function assign_slot_number();

-- Auto-update registered_teams count on tournaments
create or replace function update_registered_count()
returns trigger as $$
begin
  update tournaments
  set registered_teams = (
    select count(*) from registrations
    where tournament_id = NEW.tournament_id
    and status != 'disqualified'
  )
  where id = NEW.tournament_id;
  return NEW;
end;
$$ language plpgsql;

create trigger after_registration_change
  after insert or update on registrations
  for each row execute function update_registered_count();

-- ============================================================
-- TABLE 3: LEADERBOARD
-- ============================================================
create table leaderboard (
  id              uuid primary key default gen_random_uuid(),
  tournament_id   uuid references tournaments(id) on delete cascade,
  match_id        text,                             -- "QF_MATCH_1", "SF_MATCH_2"
  stage           text,                             -- "preliminary"|"qualifier"|"final"
  rank            integer not null,
  player_name     text not null,
  team_name       text,
  game_uid        text,
  kills           integer default 0,
  placement_points integer default 0,
  total_points    integer generated always as (kills * 1 + placement_points) stored,
  is_alive        boolean default true,
  updated_at      timestamptz default now()
);

-- Enable realtime on leaderboard (CRITICAL for live scoring)
alter publication supabase_realtime add table leaderboard;

-- ============================================================
-- TABLE 4: SPONSORS
-- ============================================================
create table sponsors (
  id              uuid primary key default gen_random_uuid(),
  company_name    text not null,
  contact_name    text,
  email           text not null,
  phone           text,
  tier            text,                             -- title|sponsor|associate|supporting
  amount          integer,                          -- in INR
  status          text default 'inquiry',           -- inquiry|proposal_sent|negotiating|confirmed|rejected
  tournament_id   uuid references tournaments(id),
  logo_url        text,
  notes           text,
  source          text default 'website',           -- website|direct|referral
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- ============================================================
-- TABLE 5: EMAIL CAMPAIGNS
-- ============================================================
create table email_campaigns (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,                    -- "NMN Registration Open"
  subject         text not null,
  template_id     text,                             -- Brevo template ID
  recipient_type  text,                             -- all|confirmed_players|sponsors|waitlisted
  tournament_id   uuid references tournaments(id),
  status          text default 'draft',             -- draft|scheduled|sending|sent|failed
  scheduled_at    timestamptz,
  sent_at         timestamptz,
  total_sent      integer default 0,
  total_opened    integer default 0,
  total_clicked   integer default 0,
  created_at      timestamptz default now()
);

-- ============================================================
-- TABLE 6: OBS OVERLAY CONFIGS
-- ============================================================
create table obs_overlays (
  id              uuid primary key default gen_random_uuid(),
  tournament_id   uuid references tournaments(id),
  overlay_type    text not null,                    -- leaderboard|lower_third|ticker|sponsor_bar
  is_visible      boolean default false,
  current_match   text,                             -- "QF_MATCH_1"
  active_sponsor_tier text,                         -- Which sponsor logo to show
  config          jsonb,                            -- Additional overlay settings
  updated_at      timestamptz default now()
);

-- Enable realtime on overlays (so OBS gets instant updates)
alter publication supabase_realtime add table obs_overlays;

-- ============================================================
-- TABLE 7: ADMIN USERS
-- ============================================================
-- Uses Supabase Auth built-in users table
-- We just add a profiles table for role management

create table admin_profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  role            text default 'moderator',         -- owner|admin|moderator|streamer
  display_name    text,
  created_at      timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

-- Tournaments: Public read, admin write
alter table tournaments enable row level security;
create policy "Public can read tournaments" on tournaments for select using (true);
create policy "Admins can write tournaments" on tournaments for all using (
  auth.uid() in (select id from admin_profiles)
);

-- Registrations: Anyone can insert, only self or admin can read
alter table registrations enable row level security;
create policy "Anyone can register" on registrations for insert with check (true);
create policy "Admins can read registrations" on registrations for select using (
  auth.uid() in (select id from admin_profiles)
);

-- Leaderboard: Public read, admin write
alter table leaderboard enable row level security;
create policy "Public can read leaderboard" on leaderboard for select using (true);
create policy "Admins can write leaderboard" on leaderboard for all using (
  auth.uid() in (select id from admin_profiles)
);

-- Sponsors: Admin only
alter table sponsors enable row level security;
create policy "Admins manage sponsors" on sponsors for all using (
  auth.uid() in (select id from admin_profiles)
);
```

---

## 3.4 — API Routes (Next.js) — Complete Specification

### `POST /api/register`
**Purpose:** Player tournament registration + auto email

```typescript
// src/app/api/register/route.ts

import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { sendRegistrationEmail } from '@/lib/email'
import { rateLimit } from '@/lib/rate-limit'

const registrationSchema = z.object({
  playerName:    z.string().min(2).max(50),
  email:         z.string().email(),
  phone:         z.string().regex(/^[6-9]\d{9}$/),  // Indian mobile number
  gameUid:       z.string().min(3).max(20),
  teamName:      z.string().max(30).optional(),
  tournamentId:  z.string().uuid()
})

export async function POST(req: Request) {
  // 1. Rate limiting — max 3 registrations per IP per hour
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown'
  const limited = await rateLimit(ip, 'register', 3, 3600)
  if (limited) return Response.json({ error: 'Too many requests' }, { status: 429 })

  // 2. Validate input
  const body = await req.json()
  const parsed = registrationSchema.safeParse(body)
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 })

  const supabase = createServerSupabaseClient()
  const data = parsed.data

  // 3. Check tournament exists and has slots
  const { data: tournament } = await supabase
    .from('tournaments')
    .select('id, name, max_teams, registered_teams, status')
    .eq('id', data.tournamentId)
    .single()

  if (!tournament) return Response.json({ error: 'Tournament not found' }, { status: 404 })
  if (tournament.status !== 'registration_open') return Response.json({ error: 'Registration closed' }, { status: 400 })
  if (tournament.registered_teams >= tournament.max_teams) return Response.json({ error: 'Tournament full — waitlist activated' }, { status: 400 })

  // 4. Check for duplicate (same email + same tournament)
  const { data: existing } = await supabase
    .from('registrations')
    .select('id')
    .eq('email', data.email)
    .eq('tournament_id', data.tournamentId)
    .single()

  if (existing) return Response.json({ error: 'Already registered with this email' }, { status: 409 })

  // 5. Insert registration
  const { data: registration, error } = await supabase
    .from('registrations')
    .insert({
      tournament_id: data.tournamentId,
      player_name:   data.playerName,
      email:         data.email,
      phone:         data.phone,
      game_uid:      data.gameUid,
      team_name:     data.teamName,
      ip_address:    ip,
      status:        'confirmed'
    })
    .select()
    .single()

  if (error) return Response.json({ error: 'Registration failed' }, { status: 500 })

  // 6. Send confirmation email (non-blocking)
  sendRegistrationEmail({
    to:               data.email,
    playerName:       data.playerName,
    tournamentName:   tournament.name,
    slotNumber:       registration.slot_number,
    gameUid:          data.gameUid,
    confirmationToken: registration.confirmation_token
  }).catch(console.error)

  return Response.json({ 
    success: true, 
    slotNumber: registration.slot_number,
    message: 'Registration confirmed. Check your email for your Digital Combat Pass.'
  }, { status: 201 })
}
```

---

### `GET /api/leaderboard`
```typescript
// Returns paginated leaderboard for a tournament/match
// GET /api/leaderboard?tournamentId=xxx&stage=final&limit=20
```

### `POST /api/sponsor-inquiry`
```typescript
// Captures sponsor inquiry form
// Inserts into sponsors table + sends notification email to admin
// Also sends auto-reply to sponsor with pitch deck PDF link
```

### `POST /api/admin/leaderboard`
```typescript
// Protected: Admin only (requires valid JWT)
// PATCH single player score — triggers Supabase realtime → OBS overlay updates
```

### `GET /api/obs/overlay`
```typescript
// Returns current overlay config for a given overlay type
// Used by OBS browser source URL: /api/obs/overlay?type=leaderboard&tournament=NMN_S1
// No auth required — but token-gated via query param secret
```

---

## 3.5 — Email System (Brevo — Full Setup)

### Why Brevo
- Free tier: **300 emails/day** — enough for Phase 1
- Full drag-and-drop template editor
- SMTP relay (for custom `from: nemesis@nemesisesports.in`)
- Transactional API (for automated emails)
- Contact list management (for campaigns)
- Open/click tracking built in

### Email Templates to Build in Brevo

#### Template 1: "Digital Combat Pass" (Registration Confirmed)
```
SUBJECT: ⚔️ Your Combat Pass — NMN Season 1 #SLOT{slot_number}

---
[NEMESIS LOGO]
COMBAT PASS ISSUED
━━━━━━━━━━━━━━━━━
PLAYER:    {player_name}
GAME UID:  {game_uid}
SLOT:      #{slot_number}
TEAM:      {team_name}
EVENT:     NMN Season 1 — BGMI
PRIZE:     ₹5,00,000

REPORT TIME: {event_date}
━━━━━━━━━━━━━━━━━

[JOIN DISCORD]  [VIEW BRACKET]  [RULES & FORMAT]

Good luck, Commander.
— NEMESIS ESPORTS
```

#### Template 2: "Registration Opening Soon" (Announcement blast)
Sent to all subscribers 48 hours before registration opens.

#### Template 3: "Slots Running Out" (Urgency trigger)
Sent automatically when `registered_teams >= (max_teams * 0.85)` — i.e., 85% full.

#### Template 4: "Match Schedule" (Bracket update)
Sent 24 hours before each round to confirmed players.

#### Template 5: "Sponsor Inquiry Auto-Reply"
Sent immediately when someone fills the Syndicate contact form.
Includes a link to the hidden Sponsor Deck (`/syndicate/deck?token=xxx`).

#### Template 6: "Post-Event Report" (for sponsors)
Sent after Grand Finals with:
- Total viewers
- Social media impressions
- Highlight reel link
- Invoice/certificate of association

### Email Automation Code (`src/lib/email.ts`)

```typescript
import * as Brevo from '@getbrevo/brevo'

const apiInstance = new Brevo.TransactionalEmailsApi()
apiInstance.setApiKey(Brevo.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY!)

export async function sendRegistrationEmail(params: {
  to: string
  playerName: string
  tournamentName: string
  slotNumber: number
  gameUid: string
  confirmationToken: string
}) {
  const sendSmtpEmail = new Brevo.SendSmtpEmail()
  
  sendSmtpEmail.templateId = 1  // Template ID from Brevo dashboard
  sendSmtpEmail.to = [{ email: params.to, name: params.playerName }]
  sendSmtpEmail.params = {
    player_name: params.playerName,
    tournament_name: params.tournamentName,
    slot_number: params.slotNumber,
    game_uid: params.gameUid,
    confirmation_url: `${process.env.NEXT_PUBLIC_BASE_URL}/confirm/${params.confirmationToken}`
  }

  return apiInstance.sendTransacEmail(sendSmtpEmail)
}

export async function sendSponsorAutoReply(params: {
  to: string
  contactName: string
  deckToken: string
}) {
  const sendSmtpEmail = new Brevo.SendSmtpEmail()
  sendSmtpEmail.templateId = 5
  sendSmtpEmail.to = [{ email: params.to, name: params.contactName }]
  sendSmtpEmail.params = {
    contact_name: params.contactName,
    deck_url: `${process.env.NEXT_PUBLIC_BASE_URL}/syndicate/deck?token=${params.deckToken}`
  }
  return apiInstance.sendTransacEmail(sendSmtpEmail)
}

// Campaign blast — sends to an entire Brevo contact list
export async function blastCampaign(listId: number, templateId: number, subject: string) {
  const emailCampaigns = new Brevo.EmailCampaignsApi()
  // (Create campaign via API with scheduled send time)
}
```

---

## 3.6 — Security Architecture

### Layer 1: Input Validation (Zod)
Every API endpoint validates ALL input with Zod schemas. No raw `req.body` access anywhere.

```typescript
// Examples of protection
z.string().email()                         → blocks SQL injection via email field
z.string().regex(/^[a-zA-Z0-9_]{3,20}$/)  → blocks XSS via game UID field
z.string().uuid()                          → blocks object traversal via IDs
```

### Layer 2: Rate Limiting
```typescript
// src/lib/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '1 m'),  // 10 requests/min
})

// Per-endpoint configs:
// /api/register       → 3 per hour per IP
// /api/sponsor-inquiry → 5 per hour per IP
// /api/admin/*        → 100 per hour (authenticated)
```

### Layer 3: JWT Authentication (Admin Routes)
```typescript
// Admin routes check Supabase session
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function requireAdmin(req: Request) {
  const supabase = createServerSupabaseClient()
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) throw new Error('Unauthorized')
  
  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()
  
  if (!profile || !['owner', 'admin'].includes(profile.role)) {
    throw new Error('Forbidden')
  }
  
  return { session, role: profile.role }
}
```

### Layer 4: CORS + CSP Headers
```typescript
// next.config.ts
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'DENY' },  // Prevent clickjacking
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; img-src 'self' data: blob:; script-src 'self' 'unsafe-inline';"
  }
]
```

### Layer 5: Anti-Cheat / Duplicate Detection
- IP address stored on registration
- Same IP filing more than 3 registrations triggers auto-flag in `registrations.status = 'suspicious'`
- Admin dashboard shows all flagged registrations

---

## 3.7 — OBS Integration (Deep Dive)

This is the **Technical Head's crown jewel** — the feature that proves production capability to every sponsor.

### Architecture

```
┌──────────────────┐     WebSocket      ┌─────────────────┐
│  Admin Dashboard │ ──────────────────▶ │  OBS Server     │
│  (Score updater) │                     │  (Express.js +  │
│                  │                     │  obs-websocket) │
└──────────────────┘                     └────────┬────────┘
                                                  │
                         ┌────────────────────────┘
                         │  obs-websocket-js (v5 protocol)
                         ▼
                    ┌──────────┐
                    │  OBS     │
                    │ Studio   │
                    └──────────┘
                         │
                    Browser Source:
                    http://localhost:3000/obs
                         │
                         ▼
                    ┌──────────────────────┐
                    │  LIVE STREAM         │
                    │  [OVERLAY RENDERED]  │
                    └──────────────────────┘
```

### OBS Overlay Page (`src/app/obs/page.tsx`)

This page has **NO navbar, NO footer, transparent background** — it is ONLY the overlay:

```tsx
// URL: /obs?type=leaderboard&match=QF_1&sponsor=title
// OBS: Add this as a Browser Source, 1920x1080, Background: Transparent

export default function OBSOverlay({ searchParams }) {
  const { type, match, sponsor } = searchParams
  
  // Subscribe to Supabase realtime for live updates
  const [leaderboard, setLeaderboard] = useState([])
  
  useEffect(() => {
    const channel = supabase
      .channel('obs-leaderboard')
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'leaderboard',
        filter: `match_id=eq.${match}`
      }, (payload) => {
        setLeaderboard(prev => updateEntry(prev, payload.new))
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [match])

  return (
    <div className="obs-overlay">
      {/* TOP BAR: Logo | Match Name | Top Player | Sponsor Logo */}
      <div className="obs-topbar">
        <img src="/logos/nemesis-emblem.png" />
        <span className="obs-match">{match}</span>
        <span className="obs-leader">#{1} {leaderboard[0]?.player_name}</span>
        <SponsorLogo tier={sponsor} />
      </div>
      
      {/* SIDE LEADERBOARD (if type === 'leaderboard') */}
      {type === 'leaderboard' && (
        <div className="obs-leaderboard">
          {leaderboard.slice(0, 10).map((entry, i) => (
            <div key={entry.id} className={`obs-row rank-${i+1}`}>
              <span className="obs-rank">#{i+1}</span>
              <span className="obs-name">{entry.player_name}</span>
              <span className="obs-kills">⚔ {entry.kills}</span>
              <span className="obs-pts">{entry.total_points}pts</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```

```css
/* obs.css — Transparent background, stream-safe */
.obs-overlay {
  background: transparent;
  font-family: 'Orbitron', monospace;
  color: white;
  /* All elements use text-shadow for legibility over any game footage */
  text-shadow: 0 2px 8px rgba(0,0,0,0.9);
}

.obs-topbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(90deg, rgba(8,8,8,0.95), rgba(255,106,0,0.3));
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 0 24px;
  border-top: 2px solid #FF6A00;
}

.obs-leaderboard {
  position: fixed;
  right: 20px;
  top: 80px;
  width: 300px;
  background: rgba(8,8,8,0.85);
  border: 1px solid rgba(255,106,0,0.4);
  border-radius: 8px;
}

/* Rank 1 always glows */
.obs-row.rank-1 {
  color: #FFD700;
  border-left: 3px solid #FFD700;
}
```

### Controlling OBS from Admin Dashboard

```typescript
// src/lib/obs-control.ts
import OBSWebSocket from 'obs-websocket-js'

const obs = new OBSWebSocket()

export async function connectToOBS() {
  await obs.connect('ws://localhost:4455', process.env.OBS_WEBSOCKET_PASSWORD)
}

// Switch scene (e.g., from lobby to game view)
export async function switchScene(sceneName: string) {
  await obs.call('SetCurrentProgramScene', { sceneName })
}

// Toggle overlay visibility
export async function toggleOverlaySource(sourceName: string, visible: boolean) {
  const { sceneItemId } = await obs.call('GetSceneItemId', {
    sceneName: 'Game View',
    sourceName
  })
  await obs.call('SetSceneItemEnabled', {
    sceneName: 'Game View',
    sceneItemId,
    sceneItemEnabled: visible
  })
}

// Trigger "Kill Feed" animation — flash an entry in overlay
export async function triggerKillFeed(playerName: string, kills: number) {
  // Update Supabase → realtime fires → OBS browser source updates
  await supabase.from('obs_overlays').update({
    config: { kill_feed: { player: playerName, kills, timestamp: Date.now() } }
  }).eq('overlay_type', 'kill_feed')
}
```

---

## 3.8 — Environment Variables (Complete)

```bash
# .env.local — NEVER commit this file

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...  # Server-only (admin access)

# Brevo Email
BREVO_API_KEY=xkeysib-...
BREVO_LIST_ID_PLAYERS=12             # Brevo contact list ID
BREVO_LIST_ID_SPONSORS=13

# OBS WebSocket (local dev only)
OBS_WEBSOCKET_URL=ws://localhost:4455
OBS_WEBSOCKET_PASSWORD=your_obs_password

# Application
NEXT_PUBLIC_BASE_URL=https://nemesisesports.in
ADMIN_SECRET_KEY=random_64_char_hex  # For OBS overlay token auth

# Rate Limiting (Upstash Redis — free tier)
UPSTASH_REDIS_REST_URL=https://xxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxx
```

---

## 3.9 — Deployment Architecture

```
┌────────────────────────────────────────────────────────┐
│                    PRODUCTION SETUP                    │
├────────────────────────────────────────────────────────┤
│ Frontend + API Routes  → Vercel (free/hobby tier)      │
│ Database + Auth        → Supabase (free tier)          │
│ Email                  → Brevo (300/day free)          │
│ Rate Limiting          → Upstash Redis (free tier)     │
│ OBS WebSocket Server   → localhost (your streaming PC) │
│ Domain                 → nemesisesports.in (Namecheap) │
│ SSL                    → Vercel auto (Let's Encrypt)   │
└────────────────────────────────────────────────────────┘

TOTAL MONTHLY COST (Phase 1): ₹0 (all free tiers)
```

---

## 3.10 — Phase Rollout Plan

| Phase | Features | Timeline |
|-------|----------|----------|
| **Phase 1** | Homepage, Arena, Syndicate, Registration, Basic Email | Week 1-2 |
| **Phase 2** | Admin Dashboard, Leaderboard, Supabase Realtime | Week 3 |
| **Phase 3** | OBS Integration, Overlay System, Campaign Emails | Week 4 |
| **Phase 4** | Sponsor Deck, Analytics, Post-Event Reports | Post-launch |

---

*End of Walkthrough v1.0 — Section 4 added after clarification discussion.*

---

---

# ═══════════════════════════════════════════════
# SECTION 4 — FEATURE DECISIONS & CLARIFICATIONS
# ═══════════════════════════════════════════════

> **PURPOSE OF THIS SECTION:** Every feature idea, strategic decision, or design clarification discussed *outside* the core architecture documents lives here. This is the single source of truth for "why we built it this way" and "what that feature actually does." No ambiguity, no re-asking.

---

## 4.1 — The QR Code System: What It Is and What It Does

### Confirmed Behaviour
The QR code is **NOT** a link to download the PDF pamphlet. That would be pointless — the sponsor already holds the pamphlet in their hand.

The QR code is a **gateway to a private, digital-only Sponsor Deck** that does things the printed pamphlet cannot.

### The Full Flow

```
Physical Pamphlet
(printed, handed to sponsor at event / in-person meeting)
        │
        │  Sponsor reads it. Gets curious. Sees QR code on last page.
        │
        ▼
  [QR CODE] ──scan──▶  nemesisesports.in/syndicate/deck?token=ABC123XYZ
        │
        ▼
  ┌─────────────────────────────────────────────────────┐
  │         PRIVATE DIGITAL SPONSOR DECK                │
  │                                                     │
  │  Animated tier breakdown (not static like pamphlet) │
  │  Live projected reach data (updates over time)      │
  │  Video clip of production quality / OBS stream      │
  │  Full Title Sponsor deliverables — interactive      │
  │  Post-event report format preview                   │
  │  "Book a Call" → opens WhatsApp instantly           │
  │  "Download Media Kit" → PDF with brand assets       │
  └─────────────────────────────────────────────────────┘
```

### Token System — How It Works

Each QR code contains a unique token (`?token=ABC123XYZ`).

- Different pamphlet **batches** get different tokens (e.g., one batch for an expo, another for direct outreach)
- Different **individuals** can get unique tokens if needed (VIP outreach)
- When a sponsor scans the QR, the system logs:
  - Token used
  - Timestamp of scan
  - Approximate location (via IP geolocation)
  - Time spent on the page
  - Which sections they scrolled to

```sql
-- TABLE: sponsor_deck_scans (added to schema)
create table sponsor_deck_scans (
  id            uuid primary key default gen_random_uuid(),
  token         text not null,                  -- The QR token value
  batch_label   text,                           -- "Expo_April26" or "Direct_CompanyX"
  scanned_at    timestamptz default now(),
  ip_address    inet,
  country       text,
  city          text,
  time_on_page  integer,                        -- seconds, updated on page unload
  sections_viewed text[],                       -- ["tiers","video","contact"]
  converted     boolean default false           -- true if they clicked WhatsApp/email  
);
```

### What "Invalid Token" Does
If someone hits `/syndicate/deck` without a valid token → redirect to `/syndicate` (public sponsor page). They never see a 404 or error — seamless.

### Admin Visibility
In the Admin Dashboard, you can see:
- How many times each batch's QR was scanned
- Which scans converted (clicked WhatsApp/email)
- Which sponsor contacted you *after* scanning (manually mark `converted = true`)

---

## 4.2 — Archive / Past Work: The "Standard We Set" Strategy

### The Problem Being Solved
NEMESIS is a growing org. A "Past Works" tab with 1–2 events looks thin and invites comparison to larger orgs. We flip the framing entirely.

### The Solution: Frame Capability, Not Volume

**Old framing (wrong):** *"Here is what we did before."*  
**New framing (correct):** *"Here is the standard we operate at."*

### Where It Lives
**Not** a separate tab. It is a **section on the NEXUS (Homepage)**, placed strategically after the stats section and before the community section. Position signals: *"We've been here, we proved it, now here's where we're going."*

### What Goes In It

| Content | Source | Purpose |
|---------|--------|---------|
| 30-second hype reel | Any past event footage (even phone cam) | Proves production happened |
| Production Tech Specs | Your actual setup (OBS, stream encoder, hardware) | Proves technical capability |
| Event photography | Any photos from past scrims/tournaments | Proves real-world presence |
| "Milestone #1" framing | Label the past event as a founding moment | Reframes size as heritage |

### If There Is Zero Past Footage
Use the NMN **registration phase itself** as momentum proof:
- "312 teams registered in the first 48 hours"
- Show the registration bar filling up
- This IS proof — it's live, real, and more compelling than an old photo

### Design Treatment
```
┌────────────────────────────────────────────────────┐
│  THE STANDARD WE SET                               │
│  ─────────────────────────────────────────────     │
│  [Video thumbnail / reel embed]  │  TECH SPECS:    │
│                                  │  ▸ OBS Studio   │
│                                  │  ▸ 1080p/60fps  │
│                                  │  ▸ <2s latency  │
│                                  │  ▸ Custom HUD   │
│                                  │  ▸ RTMP Stream  │
│  [WATCH THE REEL →]             │                 │
└────────────────────────────────────────────────────┘
```

---

## 4.3 — All Confirmed Features: Master Reference Table

Every feature below is **confirmed and will be built**. No further approval needed for any item in this table.

| # | Feature | Where | What It Does | Status |
|---|---------|--------|--------------|--------|
| 1 | **QR Token System** | `/syndicate/deck?token=X` | Private sponsor deck, token-gated, scan tracked | ✅ Confirmed |
| 2 | **Sponsor Deck Scan Tracking** | DB: `sponsor_deck_scans` | Logs when/where/how long sponsor engaged | ✅ Confirmed |
| 3 | **Archive / "The Standard We Set"** | NEXUS (Homepage) | Past work reframed as production capability proof | ✅ Confirmed |
| 4 | **Digital Combat Pass Email** | `/api/register` → Brevo | Auto-email with slot number on registration | ✅ Confirmed |
| 5 | **Registration Progress Bar** | ARENA page + NEXUS | Live `X / 1024 slots` bar, updates from DB | ✅ Confirmed |
| 6 | **Pulse Ticker** | Top of every page (sticky) | Scrolling live stats: players, prize pool, countdown | ✅ Confirmed |
| 7 | **Countdown Timer** | ARENA + NEXUS | Flip-digit timer to registration close / event start | ✅ Confirmed |
| 8 | **Animated Stat Counters** | NEXUS | Count-up animation (1,024 teams / ₹5,00,000) on scroll | ✅ Confirmed |
| 9 | **Tournament Bracket Visual** | ARENA | SVG bracket drawing itself from Preliminary → Finals | ✅ Confirmed |
| 10 | **Locked Future Genre Cards** | ARENA | VALORANT / CODM / FF shown as locked 3D cards | ✅ Confirmed |
| 11 | **Live Leaderboard** | `/leaderboard` | Supabase Realtime — rank changes animate live | ✅ Confirmed |
| 12 | **OBS Browser Source Overlay** | `/obs?type=X` | Transparent overlay page for use in OBS Studio | ✅ Confirmed |
| 13 | **OBS WebSocket Control** | Admin Dashboard | Admin can switch scenes / toggle sources from browser | ✅ Confirmed |
| 14 | **Sponsor Tier Cards (Interactive)** | SYNDICATE | Hover to reveal full deliverables per tier | ✅ Confirmed |
| 15 | **Add-On Package Display** | SYNDICATE | MVP Sponsor / Giveaway / Content packages shown | ✅ Confirmed |
| 16 | **Click-to-Call / Click-to-WhatsApp** | SYNDICATE + Footer | `tel:` and `https://wa.me/` links for both numbers | ✅ Confirmed |
| 17 | **Click-to-Email** | SYNDICATE + Footer | `mailto:nemesis.esports23@gmail.com` link | ✅ Confirmed |
| 18 | **Sponsor Inquiry Form** | SYNDICATE | Auto-reply + admin notification + DB insert | ✅ Confirmed |
| 19 | **Hidden Sponsor Deck Auto-Reply** | `/api/sponsor-inquiry` | Sends deck link to sponsor immediately after form fill | ✅ Confirmed |
| 20 | **Registration Urge Email (85% full)** | Supabase DB Function | Auto-blast when 85% slots filled: "Hurry!" | ✅ Confirmed |
| 21 | **Glitch Text Effect** | Hero / Major Headings | CSS clip-path glitch animation on key headings | ✅ Confirmed |
| 22 | **Anti-Cheat Duplicate Detection** | `/api/register` | Same IP > 3 registrations → auto-flag suspicious | ✅ Confirmed |
| 23 | **Slot Auto-Assignment** | DB Trigger | Slot number auto-incremented on registration insert | ✅ Confirmed |
| 24 | **Admin Role System** | Supabase Auth | owner / admin / moderator / streamer roles | ✅ Confirmed |
| 25 | **Glassmorphism Cards** | All pages | Glass blur effect cards with orange tint border | ✅ Confirmed |
| 26 | **Real Brand Colors** | Globals CSS | Orange `#FF6A00` → Red `#C0392B` (NOT violet) | ✅ Confirmed |
| 27 | **Orbitron + JetBrains Mono** | Typography | Headings / data respectively, loaded from Google Fonts | ✅ Confirmed |

---

## 4.4 — What Needs To Come From You (Owner Actions)

These are the **only things I cannot build for you** — they require your accounts or assets:

| Item | What To Do | Urgency |
|------|-----------|---------|
| **hero-reel.mp4** | Any gameplay / event footage. Drop into `public/` folder. I'll handle fallback if missing. | Low — can add later |
| **Supabase account** | Free at supabase.com → Create project → Copy URL + anon key | High — needed for DB |
| **Brevo account** | Free at brevo.com → Get API key → Build 6 email templates | Medium — needed for email |
| **Upstash Redis** | Free at upstash.com → Get REST URL + token | Medium — needed for rate limiting |
| **Domain** | nemesisesports.in (or .com) from Namecheap/GoDaddy → point to Vercel | Low — can use Vercel subdomain first |
| **OBS Password** | In OBS: Tools → WebSocket Server Settings → Set password → add to `.env.local` | Only needed for Phase 3 |
| **Past event footage/photos** | For "The Standard We Set" section — even phone-quality is fine | Low — placeholder used if missing |

---

## 4.5 — Decisions Made: No Further Approval Needed

The following were discussed and resolved. They will not be re-asked:

| Question | Decision |
|----------|----------|
| Next.js or plain HTML? | **Next.js 14** — needed for SSR, API routes, realtime |
| Electric Violet or real brand colors? | **Real brand Orange-Red** as seen in actual logos |
| Past works as a separate tab? | **No** — embedded as "The Standard We Set" on Homepage |
| QR code for PDF download? | **No** — QR opens the private digital Sponsor Deck |
| Add scan tracking table to DB? | **Yes** — `sponsor_deck_scans` table is in the schema |
| Lock `/syndicate/deck` behind token? | **Yes** — invalid token silently redirects to `/syndicate` |
| Total monthly hosting cost? | **₹0** — all free tiers (Vercel + Supabase + Brevo + Upstash) |

---

*Section 4 added after clarification session — April 2026.*


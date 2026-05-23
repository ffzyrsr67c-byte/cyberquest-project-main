# CyberQuest

A beginner-friendly, gamified cybersecurity learning platform built with React, Tailwind CSS, and Firebase.

![CyberQuest](public/favicon.svg)

## Features

- **Landing page** — Hero, animated particles, features, stats, testimonials
- **Authentication** — Email/password + Google (Firebase); demo mode without config
- **Dashboard** — XP, levels, streaks, missions, achievements, progress charts
- **Mini-games** — Phishing Detector, Password Analyzer, Fake Website Spotter, Network Simulator
- **Ghost AI Mentor** — Holographic mentor with contextual hints, typing animation, challenge help, and modular mock/LLM service layer
- **Gamification** — XP, levels, badges, leaderboard, unlockable themes
- **Responsive** — Mobile-friendly dark cyber aesthetic with glassmorphism

## Quick Start

```bash
cd ~/Projects/cyberquest
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password + Google)
3. Create a **Firestore** database
4. Copy `.env.example` to `.env` and fill in your config keys
5. Firestore rules (development):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Without Firebase env vars, the app runs in **demo mode** using `localStorage` for auth and progress.

## Project Structure

```
src/
├── components/
│   ├── dashboard/     # XP bar, missions, charts
│   ├── games/         # Mini-game modules
│   └── ghost/         # Ghost UI (orb, chat, help buttons)
├── services/ghost/    # Mock AI engine + future LLM provider
│   ├── layout/        # Navbar, footer, routes
│   └── ui/            # Reusable UI primitives
├── context/           # Auth, progress, settings
├── data/              # Sample challenges & content
├── lib/firebase/      # Firebase services
├── pages/             # Route pages
├── types/             # TypeScript definitions
└── utils/             # Gamification helpers
```

## Future Expansion

Types and folder layout are ready for:

- Multiplayer / CTF (`types/GameRoom`)
- Real-time competitions (Firestore listeners)
- Community forums (new `pages/CommunityPage`)
- AI-generated missions (replace `ghostKnowledge` with API)

## Scripts

| Command        | Description          |
|----------------|----------------------|
| `npm run dev`  | Development server   |
| `npm run build`| Production build     |
| `npm run preview` | Preview production build |

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 3
- Firebase 11 (Auth + Firestore)
- Framer Motion + Recharts

## License

MIT — Educational demo project.

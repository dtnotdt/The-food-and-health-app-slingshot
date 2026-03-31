# 🌿 NOURIQ — Eat Smarter. Live Better.

<div align="center">

![NOURIQ Banner](https://img.shields.io/badge/NOURIQ-AI%20Nutrition%20Intelligence-A8E063?style=for-the-badge&logo=leaf&logoColor=white)

**An AI-powered 3D nutrition intelligence platform that feels like Netflix × Duolingo × Apple Health**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=flat-square&logo=three.js)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Animations-FF0055?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Claude AI](https://img.shields.io/badge/Claude%20API-Sonnet%204-CC785C?style=flat-square&logo=anthropic)](https://docs.anthropic.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-Analytics-FF6384?style=flat-square&logo=chart.js)](https://www.chartjs.org/)

</div>

---

## ✨ What is NOURIQ?

NOURIQ is a **next-generation AI-powered nutrition platform** designed to make healthy eating personal, fun, and emotionally engaging. Unlike generic calorie counters, NOURIQ understands your body, lifestyle, health conditions, and cravings — then uses AI to give you **real-time personalized meal recommendations**.

Built with a premium aesthetic inspired by Netflix's profile system, Duolingo's gamification, and Apple Health's data visualization, NOURIQ transforms nutrition tracking from a chore into an experience.

---

## 🎯 Key Features

### 🌐 Immersive 3D Landing Page
- Interactive Three.js hero with floating food objects
- Mouse parallax effects and smooth animations
- Scroll-triggered content sections with Framer Motion

### 🔐 Authentication System
- Glassmorphism-styled login page
- Google OAuth simulation (Stytch-ready)
- Magic link authentication flow

### 👨‍👩‍👧‍👦 Netflix-Style Family Profiles
- Multi-user profile management (Mom, Dad, Kids)
- Each profile has unique health goals, diets, and conditions
- Animated profile cards with streak badges and Nourish Scores

### 📋 Smart 7-Step Onboarding Wizard
- Collects diet type, health conditions, allergies, lifestyle
- Animated step transitions with progress tracking
- Confetti celebration on completion

### 📊 Gamified Dashboard
- **Calorie Tracker** — Real-time progress bars with macro breakdown
- **Hydration Tracker** — Quick "Add 250ml" interactions
- **Streak System** — GitHub-style consistency tracking
- **Mood & Craving Logger** — Emoji-based emotional check-ins
- **Nourish Score** — Animated SVG progress ring (0–100)

### 🍽️ AI Eat-Now Engine
- 8-step contextual questionnaire (hunger, mood, sleep, location, cravings)
- Claude Sonnet 4 API integration for personalized recommendations
- Smart portion guides, health scores, and alternative suggestions
- Disease-aware filtering (PCOS, diabetes, thyroid)

### 💬 AI Chat Coach (Ask NOURIQ)
- Conversational AI nutrition assistant powered by Claude
- Quick suggestion chips for common questions
- Typing indicators, message bubbles, and context-aware responses

### 🔄 Smart Food Swap Engine
- Input any food → get healthier alternatives with AI
- Calorie savings, protein gains, and health score comparisons
- Popular swap cards for quick access

### 📅 Streak Calendar Hub
- Color-coded monthly calendar (gold/green/yellow/gray)
- Multiple streak categories (hydration, protein, no-junk, no late-night)
- Quick meal logging modal

### 🏆 Badges & Gamification
- 12+ unlockable achievement badges
- Earned/locked states with progress indicators
- Full-screen celebration animations with confetti

### 📈 Weekly Insights
- **Nourish Score Trend** — Line chart with 7-day history
- **Macro Breakdown** — Doughnut chart (Protein/Carbs/Fat)
- **Hydration Chart** — Daily bar graph
- **Junk Food Frequency** — Visual accountability
- **AI-Generated Insights** — Actionable tips based on patterns

### 🤖 Nori — The AI Mascot
- Floating companion with state-based animations (happy, thinking, celebrating)
- Context-aware speech bubbles with tips and encouragement
- Idle messages that rotate automatically

---

## 🎨 Design System

NOURIQ uses a carefully crafted vibrant color palette:

| Color | Hex | Usage |
|-------|-----|-------|
| 🟢 Lime Green | `#A8E063 → #56AB2F` | Primary actions, health scores |
| 🟠 Mango Orange | `#FFB347 → #FF6B35` | Streaks, protein metrics |
| 🟡 Mango Yellow | `#FFD93D → #FF9500` | Highlights, achievements |
| 🩷 Berry Pink | `#FF6B9D → #C44569` | Alerts, junk food warnings |
| 🟣 Lavender | `#A29BFE` | Tags, badges, secondary |
| 🔵 Sky Blue | `#74B9FF` | Hydration, water tracking |

**Design Principles:**
- Glassmorphism cards with subtle blur and gradients
- Dark mode first (`#0A0A0F` background)
- Premium typography (Plus Jakarta Sans)
- Micro-animations on every interaction
- Mobile-first responsive design

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **React Router DOM** | Client-side routing |
| **Framer Motion** | Animations & transitions |
| **React Three Fiber** | 3D WebGL scenes |
| **Three.js / Drei** | 3D geometries & helpers |
| **Chart.js** | Data visualization |
| **Claude Sonnet 4 API** | AI recommendations & chat |
| **localStorage** | Persistent data storage |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/dtnotdt/The-food-and-health-app-slingshot.git
cd The-food-and-health-app-slingshot

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Optional: Enable AI Features

To enable real AI-powered recommendations and chat:

1. Get a Claude API key from [Anthropic Console](https://console.anthropic.com/)
2. After logging in, open browser DevTools console
3. Run: `localStorage.setItem('nouriq_claude_key', 'your-api-key-here')`
4. Refresh the page — AI features are now live!

> **Note:** The app works fully without an API key using smart fallback responses.

---

## 📁 Project Structure

```
src/
├── App.jsx                 # Router & route protection
├── main.jsx                # Entry point
├── index.css               # Global design system & tokens
├── components/
│   ├── NoriMascot.jsx      # Floating AI mascot companion
│   └── ProgressRing.jsx    # Animated SVG progress ring
├── hooks/
│   └── useNouriq.js        # Global state management hook
├── pages/
│   ├── Landing.jsx         # 3D immersive landing page
│   ├── Login.jsx           # Auth page (Google + Magic Link)
│   ├── Profiles.jsx        # Netflix-style profile selection
│   ├── Onboarding.jsx      # 7-step health wizard
│   ├── Dashboard.jsx       # Main dashboard + layout
│   ├── EatNow.jsx          # AI meal recommendation engine
│   ├── Chat.jsx            # AI nutrition coach chat
│   ├── FoodSwap.jsx        # Smart food swap engine
│   ├── Streaks.jsx         # Calendar & streak tracking
│   ├── Badges.jsx          # Achievements & gamification
│   └── Insights.jsx        # Weekly analytics & charts
└── utils/
    └── sampleData.js       # Demo data & badge definitions
```

---

## 📱 Responsive Design

NOURIQ is fully responsive with:
- **Desktop:** Full sidebar navigation (72px)
- **Mobile:** Bottom tab navigation with top-5 pages
- **Tablet:** Adaptive grid layouts

---

## 🔮 Future Roadmap

- [ ] Real Stytch SDK integration for production auth
- [ ] Barcode scanner for food logging
- [ ] Voice-based meal logging with Whisper API
- [ ] Family leaderboard & challenges
- [ ] Wearable integration (Apple Watch, Fitbit)
- [ ] Backend API with database persistence
- [ ] PWA support for offline access
- [ ] Multi-language support (Hindi, Tamil, etc.)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with 💚 by [Dhitee](https://github.com/dtnotdt)**

*Eat Smarter. Live Better. Nourish with Intelligence.*

</div>

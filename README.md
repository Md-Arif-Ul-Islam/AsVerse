# ASVerse — Your Unified Digital Universe

> **One platform for Education, Entertainment, and Sports.**  
> Learn from expert instructors, discover trending movies & shows, and never miss a live game.

---

## 📦 Project Structure

```
AsVerse/
├── src/                        # Web App (React + Vite)
│   ├── pages/
│   │   ├── Index.tsx           # Home page
│   │   ├── Education.tsx       # Courses hub
│   │   ├── Entertainment.tsx   # Movies / TV / Web Series hub
│   │   ├── Sports.tsx          # Live & upcoming sports
│   │   ├── About.tsx           # About page
│   │   └── auth/
│   │       ├── Login.tsx
│   │       └── Register.tsx
│   └── components/
│       ├── layout/             # Navbar, Footer, Layout
│       ├── home/               # HeroSection, CategorySection
│       ├── education/          # CourseCard
│       ├── entertainment/      # MovieCard
│       └── sports/             # SportCard
│
└── mobile/                     # React Native App (Expo)
    └── src/
        ├── screens/
        │   ├── HomeScreen.tsx
        │   ├── EducationScreen.tsx
        │   ├── EntertainmentScreen.tsx
        │   ├── SportsScreen.tsx
        │   ├── ProfileScreen.tsx
        │   └── auth/
        │       └── LoginScreen.tsx
        ├── components/
        │   ├── CourseCard.tsx
        │   ├── MovieCard.tsx
        │   ├── SportCard.tsx
        │   └── SearchBar.tsx
        └── theme/
            └── colors.ts       # Design tokens (dark theme)
```

---

## 🌐 Web App

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui + Radix UI |
| Routing | React Router DOM v6 |
| Data Fetching | TanStack Query |
| Forms | React Hook Form + Zod |

### Pages

| Route | Description |
|---|---|
| `/` | Home — hero banner, featured courses, trending movies, live sports |
| `/education` | Full course catalog with search, level & category filters |
| `/entertainment` | Movies / TV Shows / Web Series with genre filters |
| `/sports` | Live now section, sport-type filters, events grid |
| `/about` | Mission, stats, team, and values |
| `/login` | Sign in form |
| `/register` | Account creation with role selection |

### Getting Started (Web)

```sh
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📱 Mobile App (React Native / Expo)

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | Expo (React Native) |
| Language | TypeScript |
| Navigation | React Navigation v6 (Bottom Tabs + Stack) |
| Icons | @expo/vector-icons (Ionicons) |
| Styling | React Native StyleSheet |
| Storage | AsyncStorage |

### Screens

| Screen | Description |
|---|---|
| **Home** | Banner carousel, category pills, horizontal course/movie lists, live sports |
| **Education** | 2-column course grid, level + category filters, search |
| **Entertainment** | 3-column movie grid, tab switcher (Movies / TV / Web Series), genre filters |
| **Sports** | Live events toggle, sport-type chips, full events list |
| **Profile** | Guest / logged-in view, stats, menu, sign out |
| **Login** | Email + password form, social login buttons |

### Getting Started (Mobile)

```sh
# 1. Navigate to the mobile directory
cd mobile

# 2. Install dependencies
npm install

# 3. Start the Expo dev server
npm start
# or
npx expo start

# 4. Scan the QR code with the Expo Go app (iOS / Android)
#    or press 'w' for web preview
```

> **Requirements:** Install [Expo Go](https://expo.dev/client) on your phone to scan and preview.

---

## ✨ Features

### Web
- 🔍 **Search** across all categories with live filtering
- 🏷️ **Filter chips** for levels (Beginner / Intermediate / Advanced), genres, sport types
- 📺 **Tab switcher** for Movies / TV Shows / Web Series
- 🔴 **Live Now** section with pulsing indicator for ongoing sports events
- ♾️ **Load More** pagination on all content pages
- 🌙 **Dark theme** throughout with gradient accents
- 📱 **Fully responsive** — mobile-first Tailwind layouts

### Mobile
- 🎠 **Banner carousel** with dot indicators on Home screen
- ↔️ **Horizontal scrolling** lists for courses and movies
- 🔴 **Live banner toggle** to filter only live events in Sports
- 👤 **Guest / logged-in** profile state with demo toggle
- 🎨 **Unified design token** system (`theme/colors.ts`)

---

## 🎨 Design System

Both apps share the same dark-themed color palette:

| Token | Color | Usage |
|---|---|---|
| Brand | `#7c3aed` (violet) | Primary actions, active states |
| Background | `#0a0a0f` | App background |
| Card | `#16161f` | Card backgrounds |
| Text Primary | `#f1f0ff` | Headings |
| Text Muted | `#6b6a88` | Subtitles, captions |
| Live | `#ef4444` | Live event indicators |
| Star | `#f59e0b` | Ratings |

---

## 🚀 Deployment

### Web
```sh
npm run build
# Output in dist/ — deploy to Vercel, Netlify, or any static host
```

### Mobile
```sh
cd mobile
npx expo build:android   # Android APK
npx expo build:ios       # iOS IPA (requires Apple Developer account)
# or use EAS Build:
npx eas build --platform all
```

---

## 📄 License

MIT © 2024 ASVerse

# 🚜 FarmLink Connect: Developer Guide & Feature Overview

Welcome to the **FarmLink Connect** (also referred to as FarmCast) developer guide. This document explains the application's structure, current features, and provides a roadmap for future upgrades.

---

## 🌟 Project Purpose
FarmLink Connect is a **Weather-Smart Farming SaaS** designed specifically for Zimbabwean farmers. It aims to reduce crop losses by providing hyper-localized weather data, automated crop advisories, and early warning alerts delivered via multiple channels (App, SMS, WhatsApp).

---

## 🛠️ Technology Stack
The app is built using modern, industry-standard web technologies:
- **Frontend**: React 18 with Vite (TypeScript)
- **Styling**: Tailwind CSS for responsive, utility-first design
- **Components**: [shadcn/ui](https://ui.shadcn.com/) (built on Radix UI) for premium, accessible components
- **Icons**: Lucide-React
- **Database/Auth**: Supabase (ready for integration)
- **Data Fetching**: React Query (TanStack Query) for efficient caching and state management
- **Routing**: React Router DOM

---

## 🏗️ Project Architecture & Folder Structure

```text
src/
├── components/          # Reusable UI components
│   ├── ui/              # shadcn base components (Buttons, Cards, Badges, etc.)
│   ├── HeroSection.tsx  # Landing page hero
│   ├── WeatherDashboard # Live weather & forecast display
│   ├── AlertsSection.tsx# High-priority weather warnings
│   ├── CropAdvisory.tsx # Personalized farming guidance
│   └── ...              # Sidebar, Navbar, Footer
├── pages/               # Main application pages
│   ├── Index.tsx        # The primary dashboard/landing page
│   └── NotFound.tsx     # 404 Error page
├── integrations/        # External services (Supabase, etc.)
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions (utils.ts)
└── App.tsx              # Main entry point and routing config
```

---

## 🚀 Key Features (Current Implementation)

### 1. **Hyper-Localized Weather Dashboard**
- **Location**: `src/components/WeatherDashboard.tsx`
- **Features**: Displays current temperature, humidity, wind speed, and UV index. Includes a rain accumulation tracker and a 7-day forecast.
- **Status**: Currently uses **Mock Data**.

### 2. **Smart Weather Alerts**
- **Location**: `src/components/AlertsSection.tsx`
- **Features**: Visual representation of various alert types (Frost, Heavy Rain, Heatwave) and a "Live" region-specific alert feed.
- **Status**: Visual components ready; logic for triggering alerts is pending.

### 3. **AI Crop Advisory**
- **Location**: `src/components/CropAdvisory.tsx`
- **Features**: Tracks crop growth stages (Maize, Tobacco, Cotton) and provides "weather-smart" recommendations (e.g., skip irrigation if rain is coming).
- **Status**: Static implementation; ready for dynamic logic integration.

### 4. **Multi-Channel Readiness**
- **Overview**: The UI highlights WhatsApp, SMS, and Push notification channels.
- **Status**: Branding and UI only. Backend delivery logic needs implementation.

---

## 🛠️ Upgrade Roadmap: Where to Start

If you want to upgrade the app, here is the recommended order of operations:

### **Phase 1: Real Data Integration (High Priority)**
1.  **Weather API**: Replace the static data in `WeatherDashboard.tsx` with a real API like [Open-Meteo](https://open-meteo.com/) or [Tomorrow.io](https://www.tomorrow.io/).
2.  **Location Services**: Use the Geolocation API to fetch the user's current coordinates instead of hardcoding "Mazowe District".

### **Phase 2: Database & Authentication**
1.  **Supabase Auth**: Enable users to create accounts so they can save their specific farm locations and crop types.
2.  **User Profiles**: Create a `profiles` table in Supabase to store which crops each farmer is growing.

### **Phase 3: Logic & Notifications**
1.  **Alert Engine**: Create a function (Edge Function) that checks weather data and automatically "triggers" an alert if conditions (e.g., Temp < 2°C) are met.
2.  **SMS/WhatsApp Integration**: Use a service like **Twilio** or **Africa's Talking** to send the actual messages stored in the database to the users' phones.

### **Phase 4: Localization**
1.  **Multi-language Support**: Implement `i18next` to provide full translations for Shona and Ndebele, as highlighted in the Hero section.

---

## 💡 Pro-Tip for New Developers
The app uses a strict **Tailwind + shadcn** design system. When adding new sections, always check `components/ui` first to reuse existing blocks like `Card` or `Badge` to maintain the premium look and feel.

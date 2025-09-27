# OceanGuard Frontend

OceanGuard is a modern web platform for crowdsourced ocean hazard reporting, verification, and analytics. Built with React, Vite, TypeScript, TailwindCSS, and shadcn/ui, it empowers citizens, volunteers, and officials to protect coastal communities through real-time data and collaboration.

## Features

- **Hazard Reporting:** Citizens can report ocean hazards with location, photos, and videos.
- **Verification & Moderation:** Volunteers verify and moderate reports to ensure data quality.
- **Analytics Dashboard:** Officials access advanced analytics, INCOIS overlays, and emergency coordination tools.
- **Live Map:** View hazards and safety alerts on an interactive map.
- **Role-based Access:** Choose your role (Citizen, Volunteer, Official) for tailored features.
- **Community Stats:** Track active reports, verified hazards, members, and coverage.
- **Modern UI:** Responsive, accessible, and visually appealing interface.

## Tech Stack

- **React 18**
- **Vite**
- **TypeScript**
- **TailwindCSS**
- **shadcn/ui** (Radix UI, Lucide Icons, etc.)
- **React Router**
- **Recharts** (data visualization)

## Getting Started

1. **Install dependencies:**
   ```
   bash
   bun install # or npm install / yarn install
   ```
2. **Run the development server:**
   ```
   bash
   bun run dev # or npm run dev / yarn dev
   ```
3. **Build for production:**
   ```
   bash
   bun run build # or npm run build / yarn build
   ```
4. **Preview production build:**
   ```
   bash
   bun run preview # or npm run preview / yarn preview
   ```

## Project Structure

- `src/pages/` — Main pages (Home, Dashboard, Map, ReportHazard, etc.)
- `src/components/ui/` — Reusable UI components (accordion, button, card, etc.)
- `src/components/map/` — Map-related components
- `src/components/layout/` — Layout components (Navbar, Sidebar)
- `src/hooks/` — Custom React hooks
- `src/lib/` — Utility functions

---

*Protecting our ocean communities through technology and collaboration.*

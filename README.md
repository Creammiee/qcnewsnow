# QC News Now - District 5 Quezon City

A hyper-local news application dedicated to the 14 barangays of Quezon City 5th Congressional District (Novaliches, Fairview, Greater Lagro, San Bartolome, Gulod, Bagbag, etc.) with a built-in admin newsroom CMS for posting and editing articles.

## Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State & Storage:** React Context + LocalStorage synchronization

## 14 Barangays Covered
1. Bagbag
2. Capri
3. Fairview
4. Greater Lagro
5. Gulod
6. Kaligayahan
7. Nagkaisang Nayon
8. North Fairview
9. Novaliches Proper
10. Pasong Putik Proper
11. San Agustin
12. San Bartolome
13. Santa Lucia
14. Santa Monica

## Features
- **Public News Portal:** Breaking news ticker, barangay filter pills, top featured story hero, article reader modal, Tullahan river sensor telemetry, MRT-7 traffic pulse, emergency hotlines, and citizen tip box.
- **Admin Newsroom (`/admin`):** Editorial PIN gate (`1122`), article registry, metrics dashboard, and full article composer modal with live preview.

## Getting Started

First, install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Visit [http://localhost:3000/admin](http://localhost:3000/admin) to manage and publish news stories.

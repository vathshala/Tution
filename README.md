# Adams Tuitions — EdTech Website & Admission Enquiry Platform

A modern, responsive, production-ready educational website built for **Adams Tuitions** using **React 18, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, and Express.js**.

## Features

- **Pages:** Home, About Us, Courses (with grade-level filtering & deep links), Contact Us (real backend-connected enquiry form), Privacy Policy, and Terms & Conditions.
- **Original Visual Identity:** Deep Blue (`#1E40AF`), Purple (`#7C3AED`), Amber Orange (`#F59E0B`), Soft Lavender-White (`#F5F7FF`), and Dark Navy (`#172554`) with Poppins & Inter typography and bespoke EdTech illustrations.
- **Real Admission Enquiry Backend:** Express API (`POST /api/enquiries`) with Zod validation, per-IP rate limiting, atomic persistent storage (`server/data/enquiries.json`), and a protected admin endpoint (`GET /api/admin/enquiries`) gated by `ADMIN_API_KEY`.
- **Configurable Content:** Update academy details, contact numbers, WhatsApp number, courses, subjects, stats, testimonials, and FAQs cleanly in:
  - `src/config/siteConfig.ts`
  - `src/data/courses.ts`
  - `src/data/content.ts`
- **SEO & Accessibility:** Semantic HTML, per-page title/meta/OG tags, `sitemap.xml`, `robots.txt`, skip-to-content link, keyboard navigation, and accessible contrast.

## Getting Started

1. **Copy environment config:**
   ```bash
   cp .env.example .env
   ```
   Fill in optional production values:
   - `VITE_WHATSAPP_NUMBER` (e.g., `919876543210` without `+` or spaces)
   - `VITE_ACADEMY_PHONE`
   - `VITE_ACADEMY_EMAIL`
   - `VITE_MAP_EMBED_URL` (Google Maps iframe embed URL)
   - `ADMIN_API_KEY` (strong random secret to enable `GET /api/admin/enquiries`)

2. **Start both frontend & backend in development:**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - API Server: `http://localhost:3001`

3. **Build & run for production:**
   ```bash
   npm run build
   npm start
   ```
   The Express server serves both the API (`/api/*`) and the built frontend (`dist/`).

## Before Launching Publicly

- Replace placeholder statistics in `src/data/content.ts` (`statsData`) with verified academy numbers.
- Replace clearly marked sample testimonials in `src/data/content.ts` (`testimonialsData`) with real feedback.
- Update address, phone, email, timings, and social links in `src/config/siteConfig.ts` or `.env`.
- Review the template Privacy Policy and Terms & Conditions pages.

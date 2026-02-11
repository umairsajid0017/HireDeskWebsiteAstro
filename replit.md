# Kronix - Digital Agency Landing Page

## Overview
A digital agency landing page imported from Figma. Built with React, Express, and Tailwind CSS. The site showcases a design subscription service with sections for process, portfolio, services, benefits, testimonials, pricing, blog, FAQ, and contact.

## Project Architecture
- **Frontend**: React 18 + TypeScript, Vite, Tailwind CSS 3, shadcn/ui components
- **Backend**: Express.js serving the frontend (with Vite dev middleware in development)
- **Routing**: wouter (client-side), Express (server-side API)
- **Styling**: Tailwind CSS with custom CSS variables, Google Fonts (Outfit, Plus Jakarta Sans, Inter)
- **Assets**: Static images/SVGs in `client/public/figmaAssets/`

## Structure
```
client/           - Frontend React app
  src/
    components/ui/  - shadcn/ui components
    pages/          - Page components (HomePage, not-found)
    hooks/          - Custom React hooks
    lib/            - Utilities and query client
  public/
    figmaAssets/    - Images and icons from Figma
server/           - Express backend
  index.ts        - Server entry point (port 5000)
  routes.ts       - API routes
  vite.ts         - Vite dev server integration
  storage.ts      - In-memory storage
shared/           - Shared types/schemas (Drizzle + Zod)
```

## Recent Changes
- Migrated from Figma to Replit (Feb 2025)
- Fixed CSS directive order (`@tailwind base` moved before components/utilities)
- Consolidated duplicate `:root` blocks
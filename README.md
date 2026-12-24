# ERCC Pastor's College — Phase 2 foundation

This repository contains the initial React/Vite/TypeScript frontend workspace and shared design system.

## Requirements
- Node.js 20.18+ (or a current supported LTS release)
- npm 10.8+

## Setup
```bash
npm install
cp .env.example apps/web/.env
npm run dev
```

Frontend: http://localhost:5173

## Available scripts
```bash
npm run dev
npm run build
npm run typecheck
npm run lint
```

## Phase 2 scope
- npm workspaces monorepo foundation
- React + Vite + TypeScript
- React Router route skeleton for public, student and admin surfaces
- Tailwind CSS design tokens and typography
- Lucide icon library
- Shared UI primitives and responsive application shells

## Grounding and security
- The official college emblem has not been supplied. The header therefore uses a text identity and does not invent or redraw an emblem. Place the approved original asset at `apps/web/public/assets/ercc-college-logo.svg` when supplied, then configure `VITE_COLLEGE_LOGO_PATH`.
- No real admission programme, fee, contact, staff biography or institutional policy is seeded.
- Authentication, API integration, uploads and submissions are not implemented in this phase. Protected route components are structural placeholders, not fake authentication.
- Only `VITE_` public configuration belongs in the frontend environment. Never place credentials, tokens or private keys in Vite variables.

## Next phase
Phase 3: implement the public institutional website using verified institutional content and approved media.

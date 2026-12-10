# Architecture

## Overview

LostID Link Cambodia is a front-end demonstration built with React, TypeScript, TanStack Start/Router and Vite. It uses file-based routes and a small in-memory demo store to let a reviewer move through the proposed service journey.

## Main application structure

- `src/routes/`: page-level routes. TanStack file-based routing maps route files to URLs.
- `src/routes/__root.tsx`: application root and shared route layout.
- `src/components/AppShell.tsx`: mobile-width application shell, bottom navigation and shared branding.
- `src/components/ui/`: reusable interface primitives.
- `src/lib/demo-store.ts`: in-memory sample person and workflow stage, exposed to React through `useSyncExternalStore`.
- `src/hooks/`: reusable hooks.
- `src/test/`: automated test setup and route tests.
- `public/`: static assets.

## Main routes

| Route file | URL | Purpose |
| --- | --- | --- |
| `index.tsx` | `/` | Home and feature navigation |
| `report.tsx` | `/report` | Four-step lost-ID report |
| `tracking.tsx` | `/tracking` | Example process status and next steps |
| `request.tsx` | `/request` | Replacement-request confirmation |
| `card.tsx` | `/card` | Sample digital-card presentation |
| `contact.tsx` | `/contact` | Example contact details and local form state |

## Demonstration state

`src/lib/demo-store.ts` defines a sample person and a numeric workflow stage:

- `0`: report submitted / initial search
- `1`: replacement request started
- `2`: in-person verification stage
- `3`: sample card ready for pickup

This state is held in application memory. It is not a persistent database and should not be treated as an official case record. The report form writes its entered values into this demo store when the user submits the final step.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI primitives and shared local UI components
- Lucide React icons
- Vitest and Testing Library for tests

## Future production architecture

A real service would need a separately designed and authorized backend, secure identity verification, access controls, audit logging, data retention rules, secure communications, service monitoring and formal integration with relevant government systems. None of those integrations should be assumed to exist in this prototype.

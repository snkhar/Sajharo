# Sajharo

काम छ? कामदार यहीँ छन्।

Sajharo is a free place for workers and customers in Nepal to find each other. Workers list themselves, customers call them directly, and no company sits in between. This repository holds the customer website, the customer and worker mobile app, shared TypeScript packages, and a place for database migrations.

The project was first built as KaamSathi, so the repository and the internal `@kaamsathi/*` package names still use that name.

## Stack

| Surface | Technology | Version in this setup |
| --- | --- | --- |
| Web | Next.js, React, TypeScript | Next.js 16.4.6, React 19.3.0, TypeScript 5.9 |
| Mobile | Expo, React Native, TypeScript | Expo SDK 58, React Native 0.88.1, TypeScript 6.0 |
| Packages | TypeScript | TypeScript 5.9, shared with the web app |
| Backend | Supabase, PostgreSQL | Prepared only. No project keys are stored here |
| Workspace | npm workspaces | npm 11 on Node.js 24 |

Web and shared packages stay on TypeScript 5.9 because that is the range installed by the Next.js template. The Expo SDK 58 template uses TypeScript 6.0, so the mobile app keeps that compiler. Application code avoids syntax that only one of those compilers understands.

## Prerequisites

- Windows 11, macOS, or Linux
- Node.js 24 LTS
- npm 11
- Git
- For a device preview: Expo Go on Android or iOS, or an Android emulator
- An iOS Simulator build requires macOS

## Project structure

```
apps/
  web/                  Customer website (Next.js)
  mobile/               Customer and worker app (Expo, Android and iOS)
packages/
  shared/               Brand and design tokens
  types/                Shared TypeScript types
  validation/           Small runtime checks
  api/                  Public runtime configuration reader
supabase/
  migrations/           PostgreSQL migrations, empty in this phase
```

## Setup

From the repository root:

```bash
npm install
```

Create local environment files only when a Supabase project exists:

```bash
copy apps\web\.env.example apps\web\.env.local
copy apps\mobile\.env.example apps\mobile\.env.local
```

Leave the values empty until real project settings are available. The apps run without them.

### Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Web | Public project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Web | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Web server only | Privileged key. Never prefix it with `NEXT_PUBLIC_` |
| `EXPO_PUBLIC_SUPABASE_URL` | Mobile | Public project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Mobile | Public anon key |

Do not put the service role key in the mobile app, in a `NEXT_PUBLIC_` or `EXPO_PUBLIC_` variable, or in Git.

## Scripts

Run these from the repository root.

| Command | Result |
| --- | --- |
| `npm run dev` | Starts the customer website |
| `npm run dev:web` | Same as `npm run dev` |
| `npm run dev:mobile` | Starts the Expo development server |
| `npm run lint` | Lints the web app |
| `npm run typecheck` | Type-checks every workspace |

The website is served at [http://localhost:3000](http://localhost:3000).

### Mobile

`npm run dev:mobile` opens Expo. From that terminal:

- Press `a` to open Android.
- On macOS, press `i` to open the iOS Simulator.
- Scan the QR code with Expo Go on a phone.

Windows can develop and bundle the iOS app, but it cannot launch the iOS Simulator.

## Website

| Page | Path |
| --- | --- |
| Home | `/` |
| Find workers, by trade and city | `/workers` |
| Worker profile with phone number | `/workers/[id]` |
| Free listing form | `/list-yourself` |
| Jobs | `/jobs` |
| Post a job | `/post-a-job` |

Colours and layout live in `apps/web/src/app/globals.css`. Trades and cities are in `apps/web/src/content/trades.ts`, sample people and jobs are in `apps/web/src/content/samples.ts`, and the worker drawings are in `apps/web/public/workers.svg`.

Until a database is connected, `apps/web/src/components/marketplace.tsx` keeps new listings and jobs in memory. They disappear when the page reloads.

## Mobile design system

The mobile app reads design presets from `packages/shared/src/design`. Change `activeDesignPresetId` in `active.ts` to switch between `futuristic`, `minimal` and `premium-light`.

## Backend

`supabase/migrations` is reserved for SQL migrations. The Supabase client is not installed in this phase, and no database tables are created. `packages/api` only reports whether the public URL and anon key are present. It never returns the key.

## This phase

Included now:

- npm workspace
- website in the Sajharo design, on sample data
- Android and iOS mobile shell
- shared design system, types, validation, and public config reader
- environment templates
- an empty Supabase migrations directory

Not included yet:

- authentication and profiles
- job listings, bookings, and search
- payments
- the admin dashboard
- a connected Supabase project

The next product phase starts after this foundation is approved.

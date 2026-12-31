# Sajharo

काम छ? कामदार यहीँ छन्।

Sajharo is a free place for workers and customers in Nepal to find each other. Workers list themselves, customers call them directly, and no company sits in between. This repository holds the customer website, the customer and worker mobile app, shared TypeScript packages, and a place for database migrations.

The project was first built as KaamSathi, and the internal `@kaamsathi/*` package names still use that name.

## Stack

| Surface | Technology | Version in this setup |
| --- | --- | --- |
| Web | Next.js, React, TypeScript | Next.js 16.4.6, React 19.3.0, TypeScript 5.9 |
| Mobile | Expo, React Native, TypeScript | Expo SDK 58, React Native 0.88.1, TypeScript 6.0 |
| Packages | TypeScript | TypeScript 5.9, shared with the web app |
| Backend | Supabase, PostgreSQL | Tables and rules are in `supabase/migrations` |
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
  migrations/           Tables, access rules and photo storage
  tests/                Checks for the access rules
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
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Web | Public key. The database rules decide what it can do |
| `EXPO_PUBLIC_SUPABASE_URL` | Mobile | Public project URL |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Mobile | Public key |

The website reads these when it is built, so build again after changing them. Neither app needs a Supabase secret key. Never put one in this repository or in a public variable.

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
| My page: own listing and jobs | `/account` |
| Admin panel: slider, workers, jobs, reports, admins | `/admin` |

Colours and layout live in `apps/web/src/app/globals.css`. Trades and cities are in `apps/web/src/content/trades.ts`, and sample people and jobs are in `apps/web/src/content/samples.ts`. Icons come from `lucide-react`. The photos in `apps/web/public/photos` are generated stand-ins from the first design, to be replaced with real ones before launch.

Pages read and write through one interface in `apps/web/src/data/types.ts`. With the Supabase variables set, `supabase-store.ts` saves everything. Without them the site runs as a preview: `preview-store.ts` uses sample data and forgets changes when the page reloads.

## Mobile design system

The mobile app reads design presets from `packages/shared/src/design`. Change `activeDesignPresetId` in `active.ts` to switch between `futuristic`, `minimal` and `premium-light`.

## Backend

The database is Supabase (PostgreSQL). Tables, access rules and the photo bucket are in `supabase/migrations`.

- Anyone can see listings and open jobs, and get one worker's phone number at a time.
- People sign in with Google to list themselves, post a job, or ask for one. They can change only their own rows.
- Only the customer who posted a job sees which workers asked for it.
- Admins edit the home page slider, check, hide or remove listings and jobs, and answer reports. The database checks that they are admins on every change.

To test the rules, start Docker, run `npx supabase start`, and run `npm run test:db` with the URL and keys it prints in `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`.

### Connect the live project

1. Create a Supabase project and apply `supabase/migrations`.
2. In Google Cloud, create an OAuth client for a web application. Its redirect address is `https://<project-ref>.supabase.co/auth/v1/callback`.
3. In Supabase, open Authentication, turn on Google, and paste the client ID and secret.
4. In the URL settings, set the site address to `https://sajharo.com` and allow `https://sajharo.com/**` as a redirect.
5. Set the two `NEXT_PUBLIC_` values and build the website.
6. Sign in once on the website, then make yourself the first admin in the Supabase SQL editor. After that, add others from the panel.

   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```

## Not built yet

- Editing trades and cities from the admin panel, blocking an account, and a log of admin changes
- Reviews
- The mobile app on the live database
- Payments, which are left out on purpose while Sajharo is free

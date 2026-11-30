import { readPublicRuntimeConfig } from "@kaamsathi/api";
import { brand, palette } from "@kaamsathi/shared";

const surfaces = [
  {
    title: "Customer web",
    detail: "This Next.js application is the customer website.",
  },
  {
    title: "Customer and worker mobile",
    detail: "The Expo application runs on Android and iOS.",
  },
  {
    title: "Admin dashboard",
    detail: "The centralized web admin is reserved for the next phase.",
  },
] as const;

const runtimeConfig = readPublicRuntimeConfig({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-semibold text-white">
              KS
            </span>
            <span className="text-lg font-semibold tracking-tight text-navy">
              {brand.name}
            </span>
          </div>
          <span className="rounded-full bg-green-soft px-3 py-1 text-sm font-medium text-green-strong">
            Foundation
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 py-16">
        <section className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.14em] text-green-strong uppercase">
            Service marketplace
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-navy sm:text-5xl sm:leading-tight">
            {brand.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            KaamSathi connects customers and workers through a shared web,
            mobile, and admin platform. This phase sets up the monorepo, design
            system, and application shells.
          </p>
        </section>

        <section aria-label="Platforms" className="grid gap-4 md:grid-cols-3">
          {surfaces.map((surface) => (
            <article
              key={surface.title}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h2 className="text-lg font-semibold text-navy">{surface.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{surface.detail}</p>
            </article>
          ))}
        </section>

        <section aria-label="Design system" className="rounded-2xl bg-navy px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold">Design foundation</h2>
              <p className="mt-3 leading-relaxed text-white/80">
                Deep navy, fresh green, white, and light gray are the shared
                brand colors for web and mobile.
              </p>
            </div>
            <p className="text-sm text-white/70">
              {runtimeConfig.supabaseConfigured
                ? "Supabase public configuration detected."
                : "Supabase public configuration is waiting for environment values."}
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {palette.map((swatch) => (
              <li key={swatch.token} className="rounded-xl bg-white/8 p-3">
                <span
                  className="block h-16 rounded-lg border border-white/20"
                  style={{ backgroundColor: swatch.value }}
                />
                <span className="mt-3 block text-sm font-medium">{swatch.name}</span>
                <span className="mt-1 block font-mono text-xs text-white/70">
                  {swatch.value}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {brand.name}</p>
          <p>{brand.tagline}</p>
        </div>
      </footer>
    </div>
  );
}

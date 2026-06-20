import { PageShell } from "@/components/layout/PageShell";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl space-y-4 py-12">
        <h1 className="text-3xl font-semibold text-[var(--foreground)]">
          About PalAtlas
        </h1>
        <p className="leading-7 text-[var(--muted)]">
          PalAtlas is an unofficial fan-made companion tool for Palworld. It
          is not affiliated with, endorsed by, or sponsored by Pocketpair.
        </p>
        <p className="leading-7 text-[var(--muted)]">
          The goal is to stay free and practical: a lightweight place for
          players to keep their own map notes, routes, and discoveries.
        </p>
      </section>
    </PageShell>
  );
}

import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <PageShell>
      <section className="mx-auto flex max-w-3xl flex-col items-start gap-6 py-16">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-[var(--accent)]">
            Free Palworld companion
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            PalAtlas
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
            A simple, no-paywall map companion for planning your Palworld
            adventures with local custom markers, notes, categories, and
            filters.
          </p>
        </div>

        <Button asChild>
          <Link href="/map">Open map shell</Link>
        </Button>
      </section>
    </PageShell>
  );
}

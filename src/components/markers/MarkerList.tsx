export function MarkerList() {
  return (
    <section className="mt-6 space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
        Saved markers
      </h3>
      <p className="rounded-xl border border-[var(--border)] bg-[var(--panel-strong)] p-3 text-sm text-[var(--muted)]">
        No local markers yet.
      </p>
    </section>
  );
}

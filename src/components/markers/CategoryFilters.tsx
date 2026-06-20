import { MARKER_CATEGORY_LABELS } from "@/features/markers/marker.constants";

export function CategoryFilters() {
  return (
    <section className="mt-6 space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
        Filters
      </h3>
      <div className="flex flex-wrap gap-2">
        {Object.entries(MARKER_CATEGORY_LABELS).map(([category, label]) => (
          <span
            key={category}
            className="rounded-full border border-[var(--border)] bg-[var(--panel-strong)] px-3 py-1.5 text-xs text-[var(--muted)]"
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

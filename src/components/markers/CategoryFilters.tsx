import { MARKER_CATEGORY_LABELS } from "@/features/markers/marker.constants";

export function CategoryFilters() {
  return (
    <section className="mt-6 space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
        Filters
      </h3>
      <div className="flex flex-wrap gap-2">
        {Object.entries(MARKER_CATEGORY_LABELS).map(([category, label]) => (
          <span
            key={category}
            className="rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs text-slate-200"
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

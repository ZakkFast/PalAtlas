"use client";

import { useState } from "react";
import { CategoryFilters } from "@/components/markers/CategoryFilters";
import { MarkerDrawer } from "@/components/markers/MarkerDrawer";
import { MarkerList } from "@/components/markers/MarkerList";
import {
  PLACEHOLDER_MAP_HEIGHT,
  PLACEHOLDER_MAP_WIDTH,
} from "@/features/map/map.constants";

export function MapShell() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <main className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden bg-slate-900">
      <section
        aria-label="Map placeholder"
        className="absolute inset-0 flex items-center justify-center px-4 pb-28 sm:pb-4 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.22),transparent_28%),radial-gradient(circle_at_75%_30%,rgba(56,189,248,0.2),transparent_30%),linear-gradient(135deg,#0f766e_0%,#0f172a_46%,#164e63_100%)]"
      >
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="relative rounded-2xl border border-white/15 bg-slate-950/45 px-5 py-4 text-center text-white shadow-2xl backdrop-blur sm:px-6 sm:py-5">
          <h1 className="text-xl font-semibold sm:text-2xl">Map shell</h1>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-200">
            Interactive map coming next. Placeholder canvas:{" "}
            {PLACEHOLDER_MAP_WIDTH} x {PLACEHOLDER_MAP_HEIGHT}.
          </p>
        </div>
      </section>

      <div className="pointer-events-none absolute inset-0">
        <div className="pointer-events-auto absolute right-3 bottom-24 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg sm:right-4 sm:bottom-4">
          <button
            type="button"
            className="min-h-11 border-b border-slate-200 px-4 py-3 text-xl leading-none text-slate-700 hover:bg-slate-50"
            aria-label="Zoom in placeholder"
          >
            +
          </button>
          <button
            type="button"
            className="min-h-11 px-4 py-3 text-xl leading-none text-slate-700 hover:bg-slate-50"
            aria-label="Zoom out placeholder"
          >
            -
          </button>
        </div>
      </div>

      <aside
        className={[
          "absolute z-10 flex flex-col overflow-hidden border border-white/20 bg-slate-950/90 text-white shadow-2xl backdrop-blur transition-transform duration-200",
          "inset-x-3 bottom-3 max-h-[min(74svh,34rem)] rounded-2xl sm:inset-x-auto sm:top-5 sm:bottom-auto sm:left-5 sm:max-h-[calc(100svh-7rem)] sm:w-[min(22rem,calc(100vw-2.5rem))]",
          isSidebarOpen
            ? "translate-y-0 sm:translate-x-0"
            : "translate-y-[calc(100%+1rem)] sm:translate-y-0 sm:-translate-x-[calc(100%+0.75rem)]",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-200">
              PalAtlas
            </p>
            <h2 className="mt-1 text-lg font-semibold">Map tools</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="min-h-10 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
            aria-label="Collapse map tools"
          >
            Hide
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          <label className="block text-xs font-semibold uppercase tracking-wide text-cyan-200">
            Search
          </label>
          <div className="mt-2 flex rounded-xl border border-cyan-200/40 bg-white/5">
            <input
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              placeholder="Search later..."
              readOnly
            />
            <button
              type="button"
              className="border-l border-cyan-200/30 px-3 text-xs font-semibold uppercase tracking-wide text-cyan-100"
            >
              Search
            </button>
          </div>

          <CategoryFilters />
          <MarkerList />
          <MarkerDrawer />
        </div>
      </aside>

      {!isSidebarOpen ? (
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="absolute bottom-4 left-4 z-20 min-h-11 rounded-xl border border-white/20 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white shadow-xl backdrop-blur hover:bg-slate-800 sm:top-5 sm:bottom-auto sm:left-5"
          aria-expanded={isSidebarOpen}
          aria-label="Open map tools"
        >
          Map tools
        </button>
      ) : null}
    </main>
  );
}

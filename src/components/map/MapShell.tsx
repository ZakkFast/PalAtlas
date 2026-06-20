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
    <main className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden bg-[var(--background)]">
      <section
        aria-label="Map placeholder"
        className="absolute inset-0 flex items-center justify-center px-4 pb-28 sm:pb-4"
        style={{ backgroundImage: "var(--map-background)" }}
      >
        <div
          className="absolute inset-0 [background-size:72px_72px]"
          style={{
            backgroundImage:
              "linear-gradient(var(--map-grid) 1px, transparent 1px), linear-gradient(90deg, var(--map-grid) 1px, transparent 1px)",
          }}
        />
        <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-center text-[var(--foreground)] shadow-[var(--shadow)] sm:px-6 sm:py-5">
          <h1 className="text-xl font-semibold sm:text-2xl">Map shell</h1>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
            Interactive map coming next. Placeholder canvas:{" "}
            {PLACEHOLDER_MAP_WIDTH} x {PLACEHOLDER_MAP_HEIGHT}.
          </p>
        </div>
      </section>

      <div className="pointer-events-none absolute inset-0">
        <div className="pointer-events-auto absolute right-3 bottom-24 flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel)] shadow-[var(--shadow)] sm:right-4 sm:bottom-4">
          <button
            type="button"
            className="min-h-11 border-b border-[var(--border)] px-4 py-3 text-xl leading-none text-[var(--foreground)] hover:bg-[var(--panel-strong)]"
            aria-label="Zoom in placeholder"
          >
            +
          </button>
          <button
            type="button"
            className="min-h-11 px-4 py-3 text-xl leading-none text-[var(--foreground)] hover:bg-[var(--panel-strong)]"
            aria-label="Zoom out placeholder"
          >
            -
          </button>
        </div>
      </div>

      <aside
        className={[
          "absolute z-10 flex flex-col overflow-hidden border border-[var(--border)] bg-[var(--panel)] text-[var(--foreground)] shadow-[var(--shadow)] transition-transform duration-200",
          "inset-x-3 bottom-3 max-h-[min(74svh,34rem)] rounded-2xl sm:inset-x-auto sm:top-5 sm:bottom-auto sm:left-5 sm:max-h-[calc(100svh-7rem)] sm:w-[min(22rem,calc(100vw-2.5rem))]",
          isSidebarOpen
            ? "translate-y-0 sm:translate-x-0"
            : "translate-y-[calc(100%+1rem)] sm:translate-y-0 sm:-translate-x-[calc(100%+0.75rem)]",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-5 sm:py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
              PalAtlas
            </p>
            <h2 className="mt-1 text-lg font-semibold">Map tools</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="min-h-10 rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label="Collapse map tools"
          >
            Hide
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
            Search
          </label>
          <div className="mt-2 flex rounded-xl border border-[var(--border)] bg-[var(--panel-strong)]">
            <input
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--subtle)] focus:outline-none"
              placeholder="Search later..."
              readOnly
            />
            <button
              type="button"
              className="border-l border-[var(--border)] px-3 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]"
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
          className="absolute bottom-4 left-4 z-20 min-h-11 rounded-xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] shadow-[var(--shadow)] hover:border-[var(--accent)] hover:text-[var(--accent)] sm:top-5 sm:bottom-auto sm:left-5"
          aria-expanded={isSidebarOpen}
          aria-label="Open map tools"
        >
          Map tools
        </button>
      ) : null}
    </main>
  );
}

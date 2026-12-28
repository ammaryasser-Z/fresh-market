"use client";

import { Suspense } from "react";
import { SearchView } from "@/components/search-view";

function SearchResults() {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;
  const query = params?.get("q") ?? "";
  const offers = params?.get("offers") === "1";

  return (
    <SearchView
      key={`${query}:${offers}`}
      initialQuery={query}
      offersOnly={offers}
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="page-wrap page-main">
          <div className="skeleton-grid" />
        </main>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
import { Suspense } from "react";
import { SearchView } from "@/components/search-view";

type SearchParams = Promise<{ q?: string | string[]; offers?: string | string[] }>;

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<main className="page-wrap page-main"><div className="skeleton-grid"><div className="skeleton-card" /><div className="skeleton-card" /></div></main>}><SearchResults searchParams={searchParams} /></Suspense>;
}

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] ?? "" : params.q ?? "";
  const offers = Array.isArray(params.offers) ? params.offers[0] : params.offers;
  return <SearchView key={`${query}:${offers === "1"}`} initialQuery={query} offersOnly={offers === "1"} />;
}
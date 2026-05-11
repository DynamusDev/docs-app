"use client";

import { Doc } from "@/types/doc";
import { useState, useEffect } from "react";

type Language = "all" | "en" | "es";

const LANG_LABELS: Record<Language, string> = {
  all: "All languages",
  en: "English",
  es: "Español",
};

const LANG_BADGE: Record<string, string> = {
  en: "bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30",
  es: "bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30",
};

function summarize(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g);
  if (sentences && sentences.length >= 2) {
    return sentences.slice(0, 2).join(" ").trim();
  }
  return text.length > 200 ? text.slice(0, 200).trimEnd() + "…" : text;
}

function SkeletonCard() {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 animate-pulse">
      <div className="flex justify-between gap-4 mb-3">
        <div className="h-4 bg-gray-700 rounded w-1/2" />
        <div className="h-5 bg-gray-700 rounded-full w-16" />
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-700/70 rounded w-full" />
        <div className="h-3 bg-gray-700/50 rounded w-4/5" />
      </div>
    </div>
  );
}

export function DocsFilter() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState<Language>("all");
  const [summaries, setSummaries] = useState<Record<number, string>>({});

  useEffect(() => {
    async function fetchDocs() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/docs");
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data: Doc[] = await res.json();
        setDocs(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred",
        );
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  const filteredDocs = docs.filter((doc) => {
    const matchesLang = lang === "all" || doc.language === lang;
    const q = search.toLowerCase();
    const matchesSearch =
      q === "" ||
      doc.title.toLowerCase().includes(q) ||
      doc.body.toLowerCase().includes(q);
    return matchesLang && matchesSearch;
  });

  function handleSummarize(doc: Doc) {
    setSummaries((prev) => ({ ...prev, [doc.id]: summarize(doc.body) }));
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-2xl mx-auto px-6 py-14">
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Docs</h1>
          <p className="text-sm text-gray-400">
            Language:{" "}
            <span className="text-white font-medium">{LANG_LABELS[lang]}</span>
          </p>
        </header>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            placeholder="Search by title or content…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search documents"
            disabled={loading}
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50"
          />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            aria-label="Filter by language"
            disabled={loading}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer disabled:opacity-50"
          >
            <option value="all">All languages</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        {loading ? (
          <div className="space-y-3 mt-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-400"
          >
            <strong className="block font-semibold mb-1">
              Failed to load documents
            </strong>
            {error}
            <button
              onClick={() => {
                setError(null);
                setLoading(true);
                fetch("/api/docs")
                  .then((r) => {
                    if (!r.ok)
                      throw new Error(`Request failed with status ${r.status}`);
                    return r.json();
                  })
                  .then((data: Doc[]) => setDocs(data))
                  .catch((err: unknown) =>
                    setError(
                      err instanceof Error
                        ? err.message
                        : "An unexpected error occurred",
                    ),
                  )
                  .finally(() => setLoading(false));
              }}
              className="mt-3 block text-xs underline hover:text-red-300 transition"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-500 mb-4">
              {filteredDocs.length}{" "}
              {filteredDocs.length === 1 ? "result" : "results"}
            </p>

            {filteredDocs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
                <span className="text-4xl mb-3" aria-hidden="true">
                  🔍
                </span>
                <p className="text-sm">No documents match your search.</p>
              </div>
            ) : (
              <ul className="space-y-3" aria-label="Document list">
                {filteredDocs.map((doc) => (
                  <li
                    key={doc.id}
                    className="bg-gray-800/60 border border-gray-700/60 rounded-xl p-5 hover:bg-gray-800 hover:border-gray-600 transition-all duration-150"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h2 className="font-semibold text-white text-base leading-snug">
                        {doc.title}
                      </h2>
                      <span
                        className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${LANG_BADGE[doc.language]}`}
                      >
                        {LANG_LABELS[doc.language]}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {doc.body}
                    </p>

                    {summaries[doc.id] ? (
                      <div className="text-xs bg-gray-700/40 border border-gray-600/50 rounded-lg px-3 py-2.5 text-gray-300 leading-relaxed">
                        <span className="block text-gray-500 font-medium mb-1 uppercase tracking-wide text-[10px]">
                          Summary
                        </span>
                        {summaries[doc.id]}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSummarize(doc)}
                        className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        aria-label={`Summarize ${doc.title}`}
                      >
                        Summarize →
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}

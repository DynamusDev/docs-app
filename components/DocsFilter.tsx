"use client";

import { Doc } from "@/types/doc";
import { useState } from "react";

interface DocsFilterProps {
  initialDocs: Doc[];
}

export function DocsFilter({ initialDocs }: DocsFilterProps) {
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState<"en" | "es" | "all">();

  const filteredDocs = initialDocs.filter((doc) => {
    const matchesLang = lang === "all" || doc.language === lang;

    const matchesSearch =
      search === "" || doc.title.toLowerCase().includes(search.toLowerCase());

    return matchesLang && matchesSearch;
  });

  return (
    <main>
      <div>
        <input
          type="text"
          placeholder="Search docs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as "en" | "es" | "all")}
        >
          <option value="all">All</option>
          <option value="en">English</option>
          <option value="es">Spanish</option>
        </select>
      </div>
      <div>
        <h1>Docs</h1>
        <p>Found {filteredDocs.length} docs</p>
      </div>
    </main>
  );
}

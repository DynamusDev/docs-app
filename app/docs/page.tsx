import { DocsFilter } from "@/components/DocsFilter";
import { Doc } from "@/types/doc";

async function getDocs(): Promise<Doc[]> {
  const response = await fetch("http://localhost:3000/api/docs", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch docs");
  }

  const data = await response.json();
  return data;
}

export default async function DocsPage() {
  const docs = await getDocs();

  return <DocsFilter initialDocs={docs} />;
}

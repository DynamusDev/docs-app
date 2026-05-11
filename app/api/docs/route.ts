import { NextResponse } from "next/server";
import { getDocs } from "@/lib/docs";

// GET /api/docs — returns all documents.
// Next.js automatically returns 405 Method Not Allowed for any
// HTTP method that is not explicitly exported from this file.
export async function GET() {
  const docs = await getDocs();
  return NextResponse.json(docs);
}

import { Doc } from "@/types/doc";
import { NextResponse } from "next/server";

const documentsMock: Doc[] = [
  {
    id: 1,
    title: "Document 1",
    language: "en",
    body: "Document 1 body",
  },
  {
    id: 2,
    title: "Document 2",
    language: "es",
    body: "Document 2 body",
  },
];

// GET /api/docs - Get all documents
export function GET() {
  return NextResponse.json(documentsMock);
}

// export function POST() {
//   return NextResponse.json({ message: "Document created" });
// }

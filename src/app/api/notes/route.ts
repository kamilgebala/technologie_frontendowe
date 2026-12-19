import { revalidatePath } from "next/cache";
import { createNote, listNotes } from "@/lib/db";
import { readNoteInput } from "@/lib/http";

// Dane pochodzą z pliku zmienianego w trakcie działania aplikacji – bez statycznej kopii z czasu builda
export const dynamic = "force-dynamic";

/** GET /api/notes – lista notatek (200). */
export async function GET() {
  return Response.json(await listNotes());
}

/** POST /api/notes – nowa notatka: 201 + Location, 400 (zły JSON), 422 (walidacja). */
export async function POST(req: Request) {
  const input = await readNoteInput(req);
  if ("response" in input) return input.response;

  const note = await createNote(input.data);
  revalidatePath("/notes");
  return Response.json(note, {
    status: 201,
    headers: { Location: `/api/notes/${note.id}` },
  });
}

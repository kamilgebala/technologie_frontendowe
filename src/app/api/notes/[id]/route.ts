import { revalidatePath } from "next/cache";
import { deleteNote, getNote, updateNote } from "@/lib/db";
import { errorResponse, readNoteInput } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

const notFound = () => errorResponse(404, "Nie znaleziono notatki");

/** GET /api/notes/:id – jedna notatka (200) lub 404. */
export async function GET(_req: Request, { params }: Context) {
  const { id } = await params;
  const note = await getNote(id);
  return note ? Response.json(note) : notFound();
}

/** PUT /api/notes/:id – pełna aktualizacja (title i content): 200, 400, 404, 422. */
export async function PUT(req: Request, { params }: Context) {
  const { id } = await params;
  const input = await readNoteInput(req);
  if ("response" in input) return input.response;

  const note = await updateNote(id, input.data);
  if (!note) return notFound();

  revalidatePath("/notes");
  return Response.json(note);
}

/** DELETE /api/notes/:id – usunięcie: 204 (bez treści) lub 404. */
export async function DELETE(_req: Request, { params }: Context) {
  const { id } = await params;
  if (!(await deleteNote(id))) return notFound();

  revalidatePath("/notes");
  return new Response(null, { status: 204 });
}

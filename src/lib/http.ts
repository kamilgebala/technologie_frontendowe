// Pomocnicze funkcje dla Route Handlers REST API notatek.
import { noteSchema, toFieldErrors, type NoteInput } from "./validation";

/** Odpowiedź błędu w jednolitym formacie { error, fields? }. */
export function errorResponse(status: number, error: string, fields?: object): Response {
  return Response.json(fields ? { error, fields } : { error }, { status });
}

/**
 * Odczytuje i waliduje body żądania jako notatkę.
 * Zwraca dane po walidacji albo gotową odpowiedź błędu:
 * 400 – body nie jest poprawnym obiektem JSON, 422 – JSON poprawny, ale dane nie przechodzą walidacji.
 */
export async function readNoteInput(req: Request): Promise<{ data: NoteInput } | { response: Response }> {
  const body: unknown = await req.json().catch(() => null);
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { response: errorResponse(400, "Niepoprawny JSON – oczekiwano obiektu { title, content }") };
  }

  const parsed = noteSchema.safeParse(body);
  if (!parsed.success) {
    return { response: errorResponse(422, "Błędy walidacji", toFieldErrors(parsed.error)) };
  }
  return { data: parsed.data };
}

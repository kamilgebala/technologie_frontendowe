"use server";
// Server Actions notatek. Każda wyeksportowana funkcja to publiczny endpoint (POST),
// dlatego dane ZAWSZE walidujemy tutaj – atrybuty HTML w formularzu łatwo obejść.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNote } from "@/lib/db";
import { noteSchema, toFieldErrors, type NoteFormState } from "@/lib/validation";

/** Odczytuje pola formularza jako tekst (brak pola lub plik → pusty tekst). */
function readValues(formData: FormData): NoteFormState["values"] {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  return { title: text("title"), content: text("content") };
}

/** Sygnatura wymagana przez useActionState: (poprzedniStan, formData) → nowy stan. */
export async function createNoteAction(_prev: NoteFormState, formData: FormData): Promise<NoteFormState> {
  const values = readValues(formData);
  const parsed = noteSchema.safeParse(values);

  if (!parsed.success) {
    // Błędy wracają do formularza razem z wpisanymi danymi
    return { errors: toFieldErrors(parsed.error), values };
  }

  await createNote(parsed.data);
  revalidatePath("/notes");
  redirect("/notes"); // rzuca wyjątek – celowo poza try/catch
}

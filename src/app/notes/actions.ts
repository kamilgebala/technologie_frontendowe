"use server";
// Server Actions notatek. Każda wyeksportowana funkcja to publiczny endpoint (POST),
// dlatego dane ZAWSZE walidujemy tutaj – atrybuty HTML w formularzu łatwo obejść.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNote, deleteNote, updateNote } from "@/lib/db";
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

/**
 * Edycja notatki. Id dokładamy przez bind: updateNoteAction.bind(null, note.id),
 * więc akcja dostaje (id, poprzedniStan, formData).
 */
export async function updateNoteAction(
  id: string,
  _prev: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const values = readValues(formData);
  const parsed = noteSchema.safeParse(values);

  if (!parsed.success) {
    return { errors: toFieldErrors(parsed.error), values };
  }

  const note = await updateNote(id, parsed.data);
  if (!note) {
    return { errors: {}, values, message: "Ta notatka już nie istnieje – mogła zostać usunięta." };
  }

  revalidatePath("/notes");
  redirect("/notes");
}

/** Usunięcie notatki – podpinane pod formularz przez deleteNoteAction.bind(null, note.id). */
export async function deleteNoteAction(id: string): Promise<void> {
  await deleteNote(id);
  revalidatePath("/notes"); // lista odświeży się bez ręcznego przeładowania strony
}

/**
 * Przypięcie / odpięcie notatki. Wywoływana z NoteCard (useOptimistic) – argumenty przychodzą
 * z sieci, więc sprawdzamy ich typy, zanim trafią do bazy.
 */
export async function togglePinAction(id: string, pinned: boolean): Promise<void> {
  if (typeof id !== "string" || typeof pinned !== "boolean") {
    throw new Error("Niepoprawne dane przypięcia");
  }
  await updateNote(id, { pinned });
  revalidatePath("/notes");
}

// Wspólny schemat walidacji notatek – używany zarówno przez REST API (Route Handlers),
// jak i przez Server Actions. Atrybuty HTML (required, minLength) to tylko wygoda;
// jedyna wiarygodna walidacja odbywa się tutaj, na serwerze.
import { z } from "zod";

export const noteSchema = z.object({
  title: z
    .string("Tytuł jest wymagany")
    .trim()
    .min(3, "Tytuł: min. 3 znaki")
    .max(100, "Tytuł: maks. 100 znaków"),
  content: z
    .string("Treść jest wymagana")
    .trim()
    .min(1, "Treść jest wymagana")
    .max(2000, "Treść: maks. 2000 znaków"),
});

/** Dane notatki po walidacji (tytuł i treść już przycięte z białych znaków). */
export type NoteInput = z.infer<typeof noteSchema>;

/** Błędy przypisane do pól, np. { title: ["Tytuł: min. 3 znaki"] }. */
export type FieldErrors = Partial<Record<keyof NoteInput, string[]>>;

/** Zamienia błąd Zod na obiekt { pole: ["komunikat", …] } – do formularzy i odpowiedzi API. */
export function toFieldErrors(error: z.ZodError<NoteInput>): FieldErrors {
  return z.flattenError(error).fieldErrors;
}

/** Stan formularza notatki zwracany przez Server Action (useActionState). */
export type NoteFormState = {
  errors: FieldErrors;
  /** Wpisane wartości – wracają do pól po błędzie, bo React 19 resetuje formularz po akcji. */
  values: Partial<Record<keyof NoteInput, string>>;
  /** Błąd niezwiązany z konkretnym polem (np. notatka została w międzyczasie usunięta). */
  message?: string;
};

export const initialNoteFormState: NoteFormState = { errors: {}, values: {} };

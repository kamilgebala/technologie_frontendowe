"use client";

import Link from "next/link";
import { useActionState } from "react";
import { initialNoteFormState, type NoteFormState } from "@/lib/validation";
import SubmitButton from "./SubmitButton";

type Props = {
  /** Server Action w kształcie wymaganym przez useActionState. */
  action: (prev: NoteFormState, formData: FormData) => Promise<NoteFormState>;
  /** Wartości początkowe (np. przy edycji istniejącej notatki). */
  defaultValues?: NoteFormState["values"];
  submitLabel?: string;
};

export default function NoteForm({ action, defaultValues = {}, submitLabel = "Zapisz" }: Props) {
  const [state, formAction] = useActionState(action, initialNoteFormState);

  // Po błędzie pokazujemy to, co użytkownik wpisał; wcześniej – wartości początkowe
  const hasError = !!(state.errors.title || state.errors.content || state.message);
  const values = hasError ? state.values : defaultValues;

  return (
    // noValidate: atrybuty required/minLength zostają dla czytników ekranu, ale walidację
    // i komunikaty przejmuje serwer (Zod) – ten sam tekst błędu w każdej przeglądarce
    <form action={formAction} noValidate style={{ display: "grid", gap: 16, maxWidth: 640 }}>
      <div>
        <label htmlFor="note-title">Tytuł</label>
        <input
          id="note-title"
          name="title"
          defaultValue={values.title}
          required
          minLength={3}
          maxLength={100}
          aria-invalid={!!state.errors.title}
          aria-describedby={state.errors.title ? "note-title-error" : undefined}
        />
        {state.errors.title && (
          <p id="note-title-error" role="alert" className="error" style={{ margin: "4px 0 0" }}>
            {state.errors.title[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="note-content">Treść</label>
        <textarea
          id="note-content"
          name="content"
          defaultValue={values.content}
          rows={6}
          required
          maxLength={2000}
          aria-invalid={!!state.errors.content}
          aria-describedby={state.errors.content ? "note-content-error" : undefined}
        />
        {state.errors.content && (
          <p id="note-content-error" role="alert" className="error" style={{ margin: "4px 0 0" }}>
            {state.errors.content[0]}
          </p>
        )}
      </div>

      {state.message && (
        <p role="alert" className="error" style={{ margin: 0 }}>
          {state.message}
        </p>
      )}

      <div style={{ display: "flex", gap: 8 }}>
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link href="/notes" className="btn">
          Anuluj
        </Link>
      </div>
    </form>
  );
}

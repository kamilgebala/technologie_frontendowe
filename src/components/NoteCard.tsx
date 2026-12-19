"use client";

import Link from "next/link";
import { useOptimistic, useState } from "react";
import { deleteNoteAction, togglePinAction } from "@/app/notes/actions";
import type { Note } from "@/lib/db";
import DeleteButton from "./DeleteButton";

const dateParts = new Intl.DateTimeFormat("pl-PL", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Europe/Warsaw",
});

/** Data składana z części liczbowych – identyczny tekst na serwerze i w przeglądarce (brak błędu hydratacji). */
function formatDate(iso: string): string {
  const p = Object.fromEntries(dateParts.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.day}.${p.month}.${p.year}, ${p.hour}:${p.minute}`;
}

type Props = { note: Note };

export default function NoteCard({ note }: Props) {
  // Wartość optymistyczna: na czas trwania akcji pokazuje to, co ustawimy; potem wraca do note.pinned z serwera
  const [optimisticPinned, setOptimisticPinned] = useOptimistic(note.pinned);
  const [pinError, setPinError] = useState<string | null>(null);
  const deleteAction = deleteNoteAction.bind(null, note.id);

  // Funkcja przekazana jako action formularza – React uruchamia ją w tranzycji,
  // dlatego aktualizacja optymistyczna jest dozwolona
  async function togglePin() {
    const next = !optimisticPinned;
    setPinError(null);
    setOptimisticPinned(next); // natychmiast – 📌 pojawia się przed odpowiedzią serwera
    try {
      await togglePinAction(note.id, next);
    } catch {
      // Po zakończeniu akcji useOptimistic sam wraca do stanu z serwera – tu tylko informujemy użytkownika
      setPinError("Nie udało się zmienić przypięcia. Spróbuj ponownie.");
    }
  }

  return (
    <article
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 16,
        display: "grid",
        gap: 8,
      }}
    >
      <header style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {optimisticPinned && (
          <span className="tag" title="Przypięta">
            📌 przypięta
          </span>
        )}
        <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{note.title}</h2>
      </header>

      <p style={{ margin: 0, whiteSpace: "pre-line" }}>{note.content}</p>

      {pinError && (
        <p role="alert" className="error" style={{ margin: 0 }}>
          {pinError}
        </p>
      )}

      <footer style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <span className="muted" style={{ fontSize: ".85rem", marginRight: "auto" }}>
          Zmieniono: <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
        </span>
        <form action={togglePin}>
          <button
            type="submit"
            className="btn"
            aria-pressed={optimisticPinned}
            aria-label={`${optimisticPinned ? "Odepnij" : "Przypnij"} notatkę „${note.title}”`}
          >
            {optimisticPinned ? "Odepnij" : "Przypnij"}
          </button>
        </form>
        <Link href={`/notes/${note.id}/edit`} className="btn" aria-label={`Edytuj notatkę „${note.title}”`}>
          Edytuj
        </Link>
        <form action={deleteAction}>
          <DeleteButton title={note.title} />
        </form>
      </footer>
    </article>
  );
}

import Link from "next/link";
import { deleteNoteAction } from "@/app/notes/actions";
import type { Note } from "@/lib/db";
import DeleteButton from "./DeleteButton";

const dateFormat = new Intl.DateTimeFormat("pl-PL", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Warsaw",
});

type Props = { note: Note };

/**
 * Karta notatki – Server Component. Usuwanie to zwykły <form> z akcją serwerową,
 * więc działa także bez JavaScriptu; klienckie są tylko przyciski z useFormStatus.
 */
export default function NoteCard({ note }: Props) {
  const deleteAction = deleteNoteAction.bind(null, note.id);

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
        {note.pinned && (
          <span className="tag" title="Przypięta">
            📌 przypięta
          </span>
        )}
        <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{note.title}</h2>
      </header>

      <p style={{ margin: 0, whiteSpace: "pre-line" }}>{note.content}</p>

      <footer style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <span className="muted" style={{ fontSize: ".85rem", marginRight: "auto" }}>
          Zmieniono: <time dateTime={note.updatedAt}>{dateFormat.format(new Date(note.updatedAt))}</time>
        </span>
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

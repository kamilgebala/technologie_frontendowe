import type { Metadata } from "next";
import Link from "next/link";
import { listNotes } from "@/lib/db";

export const metadata: Metadata = { title: "Notatki" };

// Dane pochodzą z pliku zmienianego w trakcie działania aplikacji – nie chcemy statycznej kopii z czasu builda
export const dynamic = "force-dynamic";

// TODO: komponent <NoteCard /> (przypnij / edytuj / usuń)
export default async function NotesPage() {
  const notes = await listNotes();

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <h1>Notatki</h1>
        <Link href="/notes/new" className="btn btn-primary">
          + Nowa notatka
        </Link>
      </div>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong> – {note.content}
          </li>
        ))}
      </ul>
    </>
  );
}

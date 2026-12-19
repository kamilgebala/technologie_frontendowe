import type { Metadata } from "next";
import { listNotes } from "@/lib/db";

export const metadata: Metadata = { title: "Notatki" };

// Dane pochodzą z pliku zmienianego w trakcie działania aplikacji – nie chcemy statycznej kopii z czasu builda
export const dynamic = "force-dynamic";

// TODO (Zadanie 3): dodaj link "+ Nowa notatka" oraz komponent <NoteCard /> (przypnij / edytuj / usuń)
export default async function NotesPage() {
  const notes = await listNotes();

  return (
    <>
      <h1>Notatki</h1>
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

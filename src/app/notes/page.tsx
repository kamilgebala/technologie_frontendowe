import type { Metadata } from "next";
import Link from "next/link";
import NoteCard from "@/components/NoteCard";
import { listNotes } from "@/lib/db";

export const metadata: Metadata = { title: "Notatki" };

// Dane pochodzą z pliku zmienianego w trakcie działania aplikacji – nie chcemy statycznej kopii z czasu builda
export const dynamic = "force-dynamic";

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

      {notes.length === 0 ? (
        <p className="muted">Brak notatek. Dodaj pierwszą!</p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
          {notes.map((note) => (
            <li key={note.id}>
              <NoteCard note={note} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

// Prosty magazyn plikowy (JSON) – wystarczy do nauki. W prawdziwej aplikacji zastąp go bazą danych
// (np. Drizzle/Prisma + SQLite lub PostgreSQL) – wystarczy zachować sygnatury poniższych funkcji.
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

export type Note = {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
};

export type NoteInput = Pick<Note, "title" | "content">;

const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "notes.json");

const seed = (): Note[] => {
  const now = new Date().toISOString();
  return [
    { id: randomUUID(), title: "Pierwsza notatka", content: "Witaj! Tę notatkę możesz edytować lub usunąć.", pinned: true, createdAt: now, updatedAt: now },
    { id: randomUUID(), title: "Lista zakupów", content: "Mleko, chleb, kawa.", pinned: false, createdAt: now, updatedAt: now },
  ];
};

async function readAll(): Promise<Note[]> {
  try {
    return JSON.parse(await fs.readFile(DB_FILE, "utf8")) as Note[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    const initial = seed(); // pierwszy start – plik jeszcze nie istnieje
    await writeAll(initial);
    return initial;
  }
}

async function writeAll(notes: Note[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(notes, null, 2), "utf8");
}

// Kolejka zapisów: dwa równoczesne żądania nie nadpiszą sobie zmian (cykl odczyt → zmiana → zapis)
let queue: Promise<unknown> = Promise.resolve();
function exclusive<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
}

export async function listNotes(): Promise<Note[]> {
  const notes = await readAll();
  // przypięte na górze, w obrębie grup – od ostatnio zmienionych
  return notes.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt));
}

export async function getNote(id: string): Promise<Note | undefined> {
  return (await readAll()).find((n) => n.id === id);
}

export function createNote(input: NoteInput): Promise<Note> {
  return exclusive(async () => {
    const now = new Date().toISOString();
    const note: Note = { id: randomUUID(), ...input, pinned: false, createdAt: now, updatedAt: now };
    await writeAll([...(await readAll()), note]);
    return note;
  });
}

export function updateNote(id: string, patch: Partial<NoteInput & { pinned: boolean }>): Promise<Note | undefined> {
  return exclusive(async () => {
    const notes = await readAll();
    const existing = notes.find((n) => n.id === id);
    if (!existing) return undefined;

    const updated: Note = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    await writeAll(notes.map((n) => (n.id === id ? updated : n)));
    return updated;
  });
}

export function deleteNote(id: string): Promise<boolean> {
  return exclusive(async () => {
    const notes = await readAll();
    const remaining = notes.filter((n) => n.id !== id);
    if (remaining.length === notes.length) return false;
    await writeAll(remaining);
    return true;
  });
}

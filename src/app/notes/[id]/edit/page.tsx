import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NoteForm from "@/components/NoteForm";
import { getNote } from "@/lib/db";
import { updateNoteAction } from "../../actions";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNote((await params).id);
  return { title: note ? `Edycja: ${note.title}` : "Nie znaleziono notatki" };
}

export default async function EditNotePage({ params }: Props) {
  const { id } = await params;
  const note = await getNote(id);
  if (!note) notFound(); // np. /notes/abc/edit

  // bind dokleja id jako pierwszy argument: akcja dostaje (id, poprzedniStan, formData)
  const action = updateNoteAction.bind(null, note.id);

  return (
    <>
      <Link href="/notes">← Wszystkie notatki</Link>
      <h1>Edycja notatki</h1>
      <NoteForm
        action={action}
        defaultValues={{ title: note.title, content: note.content }}
        submitLabel="Zapisz zmiany"
      />
    </>
  );
}

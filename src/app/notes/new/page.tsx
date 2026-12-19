import type { Metadata } from "next";
import Link from "next/link";
import NoteForm from "@/components/NoteForm";
import { createNoteAction } from "../actions";

export const metadata: Metadata = { title: "Nowa notatka" };

export default function NewNotePage() {
  return (
    <>
      <Link href="/notes">← Wszystkie notatki</Link>
      <h1>Nowa notatka</h1>
      <NoteForm action={createNoteAction} submitLabel="Dodaj notatkę" />
    </>
  );
}

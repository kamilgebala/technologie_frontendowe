"use client";

import { useFormStatus } from "react-dom";

type Props = { title: string };

/** Przycisk usuwania – osobny komponent, bo useFormStatus czyta stan otaczającego <form>. */
export default function DeleteButton({ title }: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="btn btn-danger"
      disabled={pending}
      aria-label={`Usuń notatkę „${title}”`}
      onClick={(e) => {
        // Potwierdzenie działa tylko z JS; bez JS formularz wysyła się od razu
        if (!confirm(`Usunąć notatkę „${title}”?`)) e.preventDefault();
      }}
    >
      {pending ? "Usuwanie…" : "Usuń"}
    </button>
  );
}

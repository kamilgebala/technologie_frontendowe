"use client";

import { useFormStatus } from "react-dom";

type Props = { children: React.ReactNode; pendingText?: string };

/** Przycisk wysyłania – musi być renderowany WEWNĄTRZ <form>, bo useFormStatus czyta stan rodzica. */
export default function SubmitButton({ children, pendingText = "Zapisywanie…" }: Props) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn btn-primary" disabled={pending} aria-disabled={pending}>
      {pending ? pendingText : children}
    </button>
  );
}

"use client";

export default function PostsError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section role="alert">
      <h1>Coś poszło nie tak</h1>
      <p>{error.message}</p>
      <button className="btn btn-primary" onClick={() => reset()}>
        Spróbuj ponownie
      </button>
    </section>
  );
}

import { getComments } from "@/lib/api";

type Props = { postId: number };

/** Asynchroniczny Server Component – pobiera dane sam, bez useEffect i bez JS w przeglądarce. */
export default async function Comments({ postId }: Props) {
  const comments = await getComments(postId);

  return (
    <section aria-labelledby="comments-heading" style={{ marginTop: 40 }}>
      <h2 id="comments-heading">Komentarze ({comments.length})</h2>
      {comments.length === 0 ? (
        <p className="muted">Brak komentarzy.</p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
          {comments.map((comment) => (
            <li
              key={comment.id}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <p style={{ margin: "0 0 4px", fontWeight: 600 }}>{comment.email}</p>
              <p style={{ margin: 0 }}>{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function CommentsSkeleton() {
  return (
    <section style={{ marginTop: 40 }}>
      <h2>Komentarze</h2>
      <p className="muted" role="status" aria-live="polite">
        Ładowanie komentarzy…
      </p>
    </section>
  );
}

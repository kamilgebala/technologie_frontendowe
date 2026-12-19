import Link from "next/link";
import { getPostsWithAuthors } from "@/lib/api";
import PostGrid from "./PostGrid";

export const POSTS_PER_PAGE = 12;

type Props = { author: number | null; q: string; page: number };

/** Adres listy z zachowaniem filtrów; parametr page pomijamy dla pierwszej strony. */
function listHref(author: number | null, q: string, page: number): string {
  const params = new URLSearchParams();
  if (author !== null) params.set("author", String(author));
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/posts?${query}` : "/posts";
}

/** Pobiera, filtruje i dzieli wpisy na strony – wszystko po stronie serwera, streamowane przez Suspense. */
export default async function PostResults({ author, q, page }: Props) {
  const needle = q.toLowerCase();
  const posts = (await getPostsWithAuthors()).filter(
    (post) =>
      (author === null || post.userId === author) &&
      (needle === "" ||
        post.title.toLowerCase().includes(needle) ||
        post.body.toLowerCase().includes(needle)),
  );

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const current = Math.min(page, totalPages); // ?page=99 przy 2 stronach → ostatnia strona
  const visible = posts.slice((current - 1) * POSTS_PER_PAGE, current * POSTS_PER_PAGE);

  const authorName = author !== null ? posts[0]?.author.name : undefined;
  const isFiltered = author !== null || q !== "";

  return (
    <>
      <p className="muted" role="status">
        Liczba wyników: <strong>{posts.length}</strong>
        {totalPages > 1 && <> · strona {current} z {totalPages}</>}
        {authorName && <> · autor: {authorName}</>}
        {q && <> · fraza: „{q}”</>}
        {isFiltered && (
          <>
            {" · "}
            <Link href="/posts">wyczyść filtry</Link>
          </>
        )}
      </p>

      {visible.length > 0 ? <PostGrid posts={visible} /> : <p>Brak wpisów spełniających kryteria.</p>}

      {totalPages > 1 && (
        <nav
          aria-label="Paginacja"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}
        >
          {current > 1 ? (
            <Link href={listHref(author, q, current - 1)} className="btn" rel="prev">
              ← Poprzednia
            </Link>
          ) : (
            <span className="btn" aria-disabled="true" style={{ opacity: 0.5 }}>
              ← Poprzednia
            </span>
          )}
          <span className="muted">
            {current} / {totalPages}
          </span>
          {current < totalPages ? (
            <Link href={listHref(author, q, current + 1)} className="btn" rel="next">
              Następna →
            </Link>
          ) : (
            <span className="btn" aria-disabled="true" style={{ opacity: 0.5 }}>
              Następna →
            </span>
          )}
        </nav>
      )}
    </>
  );
}

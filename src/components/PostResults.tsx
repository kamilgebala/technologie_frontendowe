import Link from "next/link";
import { getPostsWithAuthors } from "@/lib/api";
import PostGrid from "./PostGrid";

type Props = { author: number | null; q: string };

/** Pobiera i filtruje wpisy – wydzielone, żeby strona /posts mogła streamować wyniki przez Suspense. */
export default async function PostResults({ author, q }: Props) {
  const needle = q.toLowerCase();
  const posts = (await getPostsWithAuthors()).filter(
    (post) =>
      (author === null || post.userId === author) &&
      (needle === "" ||
        post.title.toLowerCase().includes(needle) ||
        post.body.toLowerCase().includes(needle)),
  );

  const authorName = author !== null ? posts[0]?.author.name : undefined;
  const isFiltered = author !== null || q !== "";

  return (
    <>
      <p className="muted" role="status">
        Liczba wyników: <strong>{posts.length}</strong>
        {authorName && <> · autor: {authorName}</>}
        {q && <> · fraza: „{q}”</>}
        {isFiltered && (
          <>
            {" · "}
            <Link href="/posts">wyczyść filtry</Link>
          </>
        )}
      </p>
      {posts.length > 0 ? <PostGrid posts={posts} /> : <p>Brak wpisów spełniających kryteria.</p>}
    </>
  );
}

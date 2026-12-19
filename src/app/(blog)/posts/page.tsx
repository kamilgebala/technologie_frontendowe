import type { Metadata } from "next";
import Link from "next/link";
import PostGrid from "@/components/PostGrid";
import { getPostsWithAuthors } from "@/lib/api";

export const metadata: Metadata = {
  title: "Wpisy",
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** Parametr może wystąpić w URL wielokrotnie (?q=a&q=b) – bierzemy pierwszą wartość. */
function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function PostsPage({ searchParams }: Props) {
  // searchParams to Promise; jego użycie sprawia, że strona renderuje się dynamicznie (ƒ)
  const params = await searchParams;
  const author = Number(first(params.author)) || null;
  const q = first(params.q).trim().toLowerCase();

  const posts = (await getPostsWithAuthors()).filter(
    (post) =>
      (author === null || post.userId === author) &&
      (q === "" || post.title.toLowerCase().includes(q) || post.body.toLowerCase().includes(q)),
  );

  const authorName = author !== null ? posts[0]?.author.name : undefined;
  const isFiltered = author !== null || q !== "";

  return (
    <>
      <h1>Wpisy</h1>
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
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <p>Brak wpisów spełniających kryteria.</p>
      )}
    </>
  );
}

import Link from "next/link";
import PostGrid from "@/components/PostGrid";
import { getPostsWithAuthors } from "@/lib/api";

export default async function HomePage() {
  // API nie zwraca dat – za „najnowsze” uznajemy wpisy z największym id
  const latest = (await getPostsWithAuthors()).sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <>
      <section style={{ padding: "48px 0 32px" }}>
        <h1 style={{ fontSize: "2.5rem", margin: "0 0 8px" }}>Blogownik</h1>
        <p className="muted" style={{ fontSize: "1.1rem", margin: "0 0 20px" }}>
          Blog o frontendzie: React, Next.js i TypeScript.
        </p>
        <Link href="/posts" className="btn btn-primary">
          Zobacz wszystkie wpisy
        </Link>
      </section>

      <h2>Najnowsze wpisy</h2>
      <PostGrid posts={latest} />
    </>
  );
}

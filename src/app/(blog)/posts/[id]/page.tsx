import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Comments, { CommentsSkeleton } from "@/components/Comments";
import FavoriteButton from "@/components/FavoriteButton";
import { getCoverUrl, getExcerpt, getPostWithAuthor, getPosts } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

/** Zamienia parametr z URL na id wpisu; null dla wartości, które nie są dodatnią liczbą całkowitą. */
function parseId(raw: string): number | null {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// Pierwsze 12 wpisów powstaje podczas budowania (● SSG). Pozostałe id (np. 50) renderują się
// przy pierwszym żądaniu i trafiają do bufora – bo dynamicParams domyślnie ma wartość true.
export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    return posts.slice(0, 12).map((post) => ({ id: String(post.id) }));
  } catch {
    return []; // brak sieci podczas budowania – wszystkie wpisy wygenerują się na żądanie
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseId((await params).id);
  const post = id ? await getPostWithAuthor(id) : null;
  if (!post) return { title: "Nie znaleziono wpisu" };

  const description = getExcerpt(post.body, 160);
  return {
    title: post.title, // szablon z layoutu głównego dopisze „| Blogownik”
    description,
    openGraph: {
      type: "article",
      title: post.title,
      description,
      authors: [post.author.name],
      images: [{ url: getCoverUrl(post.id), width: 800, height: 400 }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const raw = (await params).id;
  if (raw === "test-error") throw new Error("Testowy błąd"); // Lab 5, zadanie 5 – celowy błąd

  const id = parseId(raw);
  if (!id) notFound(); // /posts/abc, /posts/0, /posts/1.5
  const post = await getPostWithAuthor(id);
  if (!post) notFound(); // /posts/999 – API odpowiada 404

  return (
    <article>
      <Link href="/posts">← Wszystkie wpisy</Link>

      <h1 style={{ marginBottom: 4 }}>{post.title}</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        <Link href={`/posts?author=${post.author.id}`}>{post.author.name}</Link> ·{" "}
        {post.author.company.name}
      </p>

      {/* jedyna „wyspa interaktywności” na tej stronie – tylko ten kod trafia do przeglądarki */}
      <p>
        <FavoriteButton postId={post.id} />
      </p>

      <Image
        src={getCoverUrl(post.id)}
        alt=""
        width={800}
        height={400}
        priority
        sizes="(max-width: 960px) 100vw, 720px"
        style={{ width: "100%", height: "auto", borderRadius: 12 }}
      />

      {post.body.split("\n").map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      {/* Wpis jest wysyłany od razu, komentarze „dopływają” w strumieniu, gdy będą gotowe */}
      <Suspense fallback={<CommentsSkeleton />}>
        <Comments postId={post.id} />
      </Suspense>
    </article>
  );
}

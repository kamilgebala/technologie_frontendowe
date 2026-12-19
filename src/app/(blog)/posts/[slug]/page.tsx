import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getCoverUrl, getPostBySlug } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

// Wpisy są znane podczas budowania – generujemy je jako strony statyczne (● w tabeli tras)
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return post
    ? {
        title: post.title,
        description: post.excerpt,
        openGraph: {
          type: "article",
          title: post.title,
          description: post.excerpt,
          publishedTime: post.date,
          authors: [post.author],
          tags: post.tags,
          images: [{ url: getCoverUrl(post.slug), width: 800, height: 400 }],
        },
      }
    : { title: "Nie znaleziono wpisu" };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  if (slug === "test-error") throw new Error("Testowy błąd"); // Zadanie 5 – celowy błąd
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <Link href="/posts">← Wszystkie wpisy</Link>

      <h1 style={{ marginBottom: 4 }}>{post.title}</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        {post.author} · <time dateTime={post.date}>{post.date}</time>
      </p>

      <Image
        src={getCoverUrl(post.slug)}
        alt=""
        width={800}
        height={400}
        priority
        sizes="(max-width: 960px) 100vw, 720px"
        style={{ width: "100%", height: "auto", borderRadius: 12 }}
      />

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
        {post.tags.map((tag) => (
          <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="tag">
            {tag}
          </Link>
        ))}
      </div>

      {post.content.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </article>
  );
}

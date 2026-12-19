import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostGrid from "@/components/PostGrid";
import { getAllTags, getPostsByTag } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag);
  return {
    title: `Tag: ${tag}`,
    description: `Wpisy oznaczone tagiem „${tag}”.`,
  };
}

export default async function TagPage({ params }: Props) {
  const tag = decodeURIComponent((await params).tag);
  const posts = await getPostsByTag(tag);
  if (posts.length === 0) notFound();

  return (
    <>
      <Link href="/posts">← Wszystkie wpisy</Link>
      <h1>
        Tag: <span className="tag" style={{ fontSize: "1.2rem", verticalAlign: "middle" }}>{tag}</span>
      </h1>
      <p className="muted">Liczba wpisów: {posts.length}</p>
      <PostGrid posts={posts} />
    </>
  );
}

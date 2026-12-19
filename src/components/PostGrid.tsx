import type { PostWithAuthor } from "@/lib/api";
import PostCard from "./PostCard";

type Props = { posts: PostWithAuthor[] };

export default function PostGrid({ posts }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 20,
      }}
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

/** Szkielet siatki wyświetlany, zanim dopłyną wyniki (fallback dla Suspense). */
export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <p className="muted">Ładowanie wpisów…</p>
      <div
        aria-hidden="true"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            style={{
              height: 300,
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              opacity: 0.6,
            }}
          />
        ))}
      </div>
    </div>
  );
}

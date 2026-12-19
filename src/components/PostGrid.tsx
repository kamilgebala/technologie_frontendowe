import type { Post } from "@/lib/posts";
import PostCard from "./PostCard";

type Props = { posts: Post[] };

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
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}

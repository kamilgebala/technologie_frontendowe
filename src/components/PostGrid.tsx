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

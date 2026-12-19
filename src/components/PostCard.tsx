import Image from "next/image";
import Link from "next/link";
import { getCoverUrl, type Post } from "@/lib/posts";
import styles from "./PostCard.module.css";

type Props = { post: Post };

export default function PostCard({ post }: Props) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={getCoverUrl(post.slug)}
        alt=""
        width={800}
        height={400}
        sizes="(max-width: 640px) 100vw, 300px"
      />
      <div className={styles.body}>
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <h2 className={styles.title}>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="muted">{post.excerpt}</p>
        <p className={styles.meta}>
          {post.author} · <time dateTime={post.date}>{post.date}</time>
        </p>
      </div>
    </article>
  );
}

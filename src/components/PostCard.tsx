import Image from "next/image";
import Link from "next/link";
import { getCoverUrl, getExcerpt, type PostWithAuthor } from "@/lib/api";
import styles from "./PostCard.module.css";

type Props = { post: PostWithAuthor };

export default function PostCard({ post }: Props) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={getCoverUrl(post.id)}
        alt=""
        width={800}
        height={400}
        sizes="(max-width: 640px) 100vw, 300px"
      />
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        <p className="muted">{getExcerpt(post.body)}</p>
        <p className={styles.meta}>
          <Link href={`/posts?author=${post.author.id}`}>{post.author.name}</Link> · wpis #{post.id}
        </p>
      </div>
    </article>
  );
}

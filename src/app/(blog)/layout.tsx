import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const tags = await getAllTags();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 200px",
        gap: 32,
        alignItems: "start",
      }}
    >
      <div>{children}</div>
      <aside
        aria-labelledby="tags-heading"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: 16,
          position: "sticky",
          top: 80,
        }}
      >
        <h2 id="tags-heading" style={{ fontSize: "1rem", margin: "0 0 12px" }}>
          Tagi
        </h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${encodeURIComponent(tag)}`} className="tag">
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

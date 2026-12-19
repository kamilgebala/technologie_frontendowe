import Link from "next/link";
import { getUsers } from "@/lib/api";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const users = await getUsers();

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
        aria-labelledby="authors-heading"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: 16,
          position: "sticky",
          top: 80,
        }}
      >
        <h2 id="authors-heading" style={{ fontSize: "1rem", margin: "0 0 12px" }}>
          Autorzy
        </h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
          {users.map((user) => (
            <li key={user.id}>
              <Link href={`/posts?author=${user.id}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

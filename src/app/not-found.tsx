import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ textAlign: "center", padding: "64px 0" }}>
      <p className="muted" style={{ fontSize: "4rem", fontWeight: 700, margin: 0 }}>404</p>
      <h1>Nie znaleziono strony</h1>
      <p className="muted">Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
      <Link href="/" className="btn btn-primary">
        Wróć na stronę główną
      </Link>
    </section>
  );
}

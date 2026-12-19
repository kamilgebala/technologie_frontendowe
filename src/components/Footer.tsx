export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "24px 16px",
        textAlign: "center",
        fontSize: ".9rem",
      }}
      className="muted"
    >
      © {new Date().getFullYear()} Blogownik. Wszelkie prawa zastrzeżone.
    </footer>
  );
}

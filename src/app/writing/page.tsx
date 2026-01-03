// src/app/writing/page.tsx
import Link from "next/link";
import { getAllWritingPosts } from "../../lib/writing";

export const dynamic = "force-dynamic";

export default async function WritingIndexPage() {
  const posts = await getAllWritingPosts();

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.badge}>Writing</div>
        <h1 style={styles.h1}>文章</h1>
        <p style={styles.sub}>
          这里是我的写作合集（从 <code style={styles.codeInline}>content/writing</code> 读取 .docx）。
        </p>
      </header>

      {posts.length === 0 ? (
        <div style={styles.empty}>
          <div style={styles.emptyTitle}>还没有文章</div>
          <div style={styles.emptyText}>
            请确认 <code style={styles.codeInline}>content/writing</code> 里有 .docx 文件。
          </div>
        </div>
      ) : (
        <section style={styles.grid}>
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/writing/${encodeURIComponent(p.slug)}`}
              style={styles.card}
            >
              <div style={styles.cardTop}>
                <div style={styles.title}>{p.title}</div>
                <div style={styles.arrow} aria-hidden>
                  →
                </div>
              </div>
              <div style={styles.meta}>
                <span style={styles.pill}>DOCX</span>
                <span style={styles.metaText}>点击阅读</span>
              </div>
            </Link>
          ))}
        </section>
      )}

      <footer style={styles.footer}>
        <span style={styles.footerText}>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 980,
    margin: "0 auto",
    padding: "48px 20px 56px",
  },
  header: {
    marginBottom: 28,
  },
  badge: {
    display: "inline-block",
    fontSize: 12,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "rgba(0,0,0,0.55)",
    border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 999,
    padding: "6px 10px",
    marginBottom: 14,
  },
  h1: {
    fontSize: 34,
    lineHeight: 1.2,
    margin: 0,
    fontWeight: 800,
    letterSpacing: "-0.02em",
  },
  sub: {
    marginTop: 10,
    marginBottom: 0,
    color: "rgba(0,0,0,0.60)",
    lineHeight: 1.7,
    fontSize: 14,
  },
  codeInline: {
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: 12,
    padding: "2px 6px",
    borderRadius: 6,
    background: "rgba(0,0,0,0.06)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 12,
    marginTop: 18,
  },
  card: {
    display: "block",
    textDecoration: "none",
    color: "inherit",
    border: "1px solid rgba(0,0,0,0.10)",
    borderRadius: 14,
    padding: "16px 16px",
    background: "rgba(255,255,255,0.7)",
    boxShadow: "0 1px 0 rgba(0,0,0,0.02)",
    transition: "transform 120ms ease, border-color 120ms ease, box-shadow 120ms ease",
  },
  cardTop: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    fontSize: 16,
    lineHeight: 1.5,
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  arrow: {
    fontSize: 18,
    color: "rgba(0,0,0,0.40)",
    marginTop: 1,
  },
  meta: {
    marginTop: 10,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  pill: {
    fontSize: 12,
    padding: "4px 8px",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.12)",
    color: "rgba(0,0,0,0.60)",
  },
  metaText: {
    fontSize: 12,
    color: "rgba(0,0,0,0.55)",
  },
  empty: {
    border: "1px dashed rgba(0,0,0,0.18)",
    borderRadius: 14,
    padding: 18,
    marginTop: 18,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 13,
    color: "rgba(0,0,0,0.6)",
    lineHeight: 1.7,
  },
  footer: {
    marginTop: 40,
    paddingTop: 14,
    borderTop: "1px solid rgba(0,0,0,0.08)",
  },
  footerText: {
    fontSize: 12,
    color: "rgba(0,0,0,0.45)",
  },
};

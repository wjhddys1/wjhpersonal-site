// src/app/writing/[slug]/page.tsx
import Link from "next/link";
import { getWritingPostBySlug } from "../../../lib/writing";

export const dynamic = "force-dynamic";

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getWritingPostBySlug(slug);

  if (!post) {
    return (
      <main style={styles.page}>
        <Link href="/writing" style={styles.back}>
          ← 返回
        </Link>
        <h1 style={styles.h1}>文章不存在</h1>
        <p style={styles.sub}>
          检查一下：<code style={styles.codeInline}>content/writing</code> 里是否有同名 docx（文件名=slug）。
        </p>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <div style={styles.topBar}>
        <Link href="/writing" style={styles.back}>
          ← 返回
        </Link>
      </div>

      <header style={styles.header}>
        <div style={styles.badge}>Writing</div>
        <h1 style={styles.h1}>{post.title}</h1>
        {post.updatedAt ? (
          <div style={styles.time}>
            {new Date(post.updatedAt).toLocaleString()}
          </div>
        ) : null}
      </header>

      <article
        style={styles.article}
        className="writing-article"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {/* 仅用内联样式也能“文章化” docx 的 HTML */}
      <style>{`
        .writing-article {
          font-size: 16px;
          line-height: 1.9;
          color: rgba(0,0,0,0.86);
        }
        .writing-article h1, .writing-article h2, .writing-article h3 {
          line-height: 1.35;
          margin: 26px 0 12px;
          letter-spacing: -0.01em;
        }
        .writing-article h1 { font-size: 26px; }
        .writing-article h2 { font-size: 22px; }
        .writing-article h3 { font-size: 18px; }

        .writing-article p { margin: 12px 0; }
        .writing-article strong { font-weight: 800; }
        .writing-article em { font-style: italic; }

        .writing-article ul, .writing-article ol {
          padding-left: 1.25rem;
          margin: 12px 0;
        }
        .writing-article li { margin: 6px 0; }

        .writing-article blockquote {
          margin: 16px 0;
          padding: 10px 14px;
          border-left: 3px solid rgba(0,0,0,0.18);
          background: rgba(0,0,0,0.03);
          border-radius: 10px;
          color: rgba(0,0,0,0.72);
        }

        .writing-article code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
          font-size: 0.92em;
          padding: 2px 6px;
          border-radius: 6px;
          background: rgba(0,0,0,0.06);
        }

        .writing-article hr {
          border: 0;
          height: 1px;
          background: rgba(0,0,0,0.10);
          margin: 28px 0;
        }

        .writing-article a {
          color: inherit;
          text-decoration: underline;
          text-decoration-color: rgba(0,0,0,0.25);
          text-underline-offset: 3px;
        }

        /* mammoth 转出来有时会给 span/p 加内联样式，尽量让排版统一 */
        .writing-article * {
          max-width: 100%;
        }
      `}</style>

      <footer style={styles.footer}>
        <Link href="/writing" style={styles.footerLink}>
          ← 返回列表
        </Link>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 980,
    margin: "0 auto",
    padding: "44px 20px 60px",
  },
  topBar: {
    marginBottom: 18,
  },
  back: {
    display: "inline-block",
    textDecoration: "none",
    color: "rgba(0,0,0,0.65)",
    border: "1px solid rgba(0,0,0,0.10)",
    borderRadius: 999,
    padding: "8px 12px",
    fontSize: 13,
  },
  header: {
    marginTop: 12,
    paddingBottom: 18,
    borderBottom: "1px solid rgba(0,0,0,0.08)",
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
    fontWeight: 850 as any,
    letterSpacing: "-0.02em",
  },
  sub: {
    marginTop: 10,
    color: "rgba(0,0,0,0.60)",
    lineHeight: 1.7,
    fontSize: 14,
  },
  time: {
    marginTop: 10,
    fontSize: 12,
    color: "rgba(0,0,0,0.45)",
  },
  article: {
    marginTop: 22,
    paddingTop: 4,
  },
  codeInline: {
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: 12,
    padding: "2px 6px",
    borderRadius: 6,
    background: "rgba(0,0,0,0.06)",
  },
  footer: {
    marginTop: 42,
    paddingTop: 16,
    borderTop: "1px solid rgba(0,0,0,0.08)",
  },
  footerLink: {
    textDecoration: "none",
    color: "rgba(0,0,0,0.60)",
    fontSize: 13,
  },
};

import Link from "next/link";

export const dynamic = "force-static";

export default function ResumePage() {
  return (
    <main
      style={{
        maxWidth: 980,
        margin: "0 auto",
        padding: "32px 20px",
      }}
    >
      <Link
        href="/"
        style={{
          fontSize: 14,
          color: "#666",
          textDecoration: "none",
        }}
      >
        ← Back
      </Link>

      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          marginTop: 16,
          marginBottom: 24,
        }}
      >
        Resume
      </h1>

      {/* 下载按钮 */}
      <div style={{ marginBottom: 16 }}>
        <a
          href="/resume.pdf"
          download
          style={{
            display: "inline-block",
            padding: "8px 14px",
            borderRadius: 8,
            border: "1px solid #ddd",
            textDecoration: "none",
            fontSize: 14,
          }}
        >
          下载 PDF 简历
        </a>
      </div>

      {/* PDF 预览 */}
      <iframe
        src="/resume.pdf"
        style={{
          width: "100%",
          height: "85vh",
          border: "1px solid #eee",
          borderRadius: 12,
        }}
      />
    </main>
  );
}

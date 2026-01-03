import "./globals.css";
import Link from "next/link";
import { Sparkles, BookText, Camera, FileText, Mail } from "lucide-react";

export const metadata = {
  title: "Your Name",
  description: "personal system",
};

function TopNavLink({ href, icon: Icon, label }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-medium text-black/60 transition hover:bg-black/5 hover:text-black"
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white text-black">
        {/* 背景氛围 */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_15%_0%,rgba(0,0,0,0.06),transparent_60%),radial-gradient(900px_600px_at_85%_10%,rgba(0,0,0,0.04),transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.25)_1px,transparent_0)] [background-size:22px_22px]" />
        </div>

        {/* 全站统一 Header */}
        <header className="sticky top-0 z-20 border-b border-black/10 bg-white/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[980px] items-center justify-between gap-3 px-5 py-3">
            <Link className="group inline-flex items-center gap-2" href="/">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-black/10 bg-black/5">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold tracking-tight">Your Name</span>
              <span className="text-xs text-black/50">• personal system</span>
            </Link>

            <nav className="hidden items-center gap-2 md:flex">
              <TopNavLink href="/writing" icon={BookText} label="Writing" />
              <TopNavLink href="/photos" icon={Camera} label="Photos" />
              <TopNavLink href="/resume" icon={FileText} label="Resume" />
            </nav>

            <a
              className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-black/5 px-3 py-2 text-xs font-medium transition hover:bg-black/10"
              href="mailto:you@example.com"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>
        </header>

        {/* 全站统一容器 */}
        <main className="mx-auto max-w-[980px] px-5 pb-24 pt-10">{children}</main>

        {/* 全站统一 Footer */}
        <footer className="mx-auto max-w-[980px] px-5 pb-10 text-xs text-black/55">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-6">
            <span>© {new Date().getFullYear()} Your Name</span>
            <span className="text-black/35">built with Next.js</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

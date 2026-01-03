import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");

export function getWritingList() {
  const dir = path.join(CONTENT_DIR, "writing");
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const posts = files.map((filename) => {
    const full = path.join(dir, filename);
    const raw = fs.readFileSync(full, "utf8");
    const { data } = matter(raw);

    const slug = filename.replace(/\.mdx?$/, "");
    const title = data.title || slug;
    const date = data.date || "";
    const desc = data.desc || data.description || "";

    return { slug, title, date, desc };
  });

  // 日期倒序（没有日期就按文件名）
  posts.sort((a, b) => (b.date || b.slug).localeCompare(a.date || a.slug));
  return posts;
}

export function getWritingBySlug(slug) {
  const dir = path.join(CONTENT_DIR, "writing");

  const tryFiles = [`${slug}.md`, `${slug}.mdx`];
  const found = tryFiles.find((f) => fs.existsSync(path.join(dir, f)));
  if (!found) return null;

  const raw = fs.readFileSync(path.join(dir, found), "utf8");
  const { data, content } = matter(raw);

  const html = marked.parse(content);

  return {
    slug,
    title: data.title || slug,
    date: data.date || "",
    desc: data.desc || data.description || "",
    html,
  };
}

export function getResumeHtml() {
  const file = path.join(CONTENT_DIR, "resume.md");
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const html = marked.parse(content);

  return {
    title: data.title || "Resume",
    html,
  };
}

// src/lib/writing.ts
import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";

const CONTENT_DIR = path.join(process.cwd(), "content", "writing");

export type WritingPost = {
  slug: string;
  title: string;
  html: string;
  updatedAt: string;
};

type WritingIndexItem = {
  slug: string;
  title: string;
  fileName: string;
  updatedAt: string;
};

// 把各种“看起来一样但其实不一样”的字符统一掉
function normalizeText(input: string) {
  return input
    .normalize("NFKC") // 统一全角/半角等
    .replace(/\u00A0/g, " ") // nbsp -> space
    .replace(/\s+/g, " ") // 多空格合一
    .trim();
}

// 用同一规则生成 slug（列表页和详情页必须一致）
function makeSlugFromFileName(fileName: string) {
  // 去后缀（大小写都兼容）
  const base = fileName.replace(/\.docx$/i, "");
  return normalizeText(base);
}

// 对 URL 传来的 slug 做一次“尽可能安全的还原”
function normalizeIncomingSlug(slug: string) {
  // Next 的 params.slug 有时已经解码，有时你自己又 decode 了
  // 这里做“容错”：如果 decode 失败就用原值
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {}
  return normalizeText(s);
}

async function readIndex(): Promise<WritingIndexItem[]> {
  const files = await fs.readdir(CONTENT_DIR).catch(() => []);
  const docx = files.filter((f) => f.toLowerCase().endsWith(".docx"));

  const items: WritingIndexItem[] = [];

  for (const fileName of docx) {
    const fullPath = path.join(CONTENT_DIR, fileName);
    let updatedAt = "";
    try {
      const stat = await fs.stat(fullPath);
      updatedAt = stat.mtime.toISOString();
    } catch {
      updatedAt = new Date(0).toISOString();
    }

    const slug = makeSlugFromFileName(fileName);
    items.push({
      slug,
      title: slug,
      fileName,
      updatedAt,
    });
  }

  // 让列表稳定：按更新时间倒序
  items.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  return items;
}

export async function getAllWritingPosts() {
  const items = await readIndex();
  // 列表页只需要 slug/title/updatedAt
  return items.map(({ slug, title, updatedAt }) => ({ slug, title, updatedAt }));
}

export async function getWritingPostBySlug(slug: string): Promise<WritingPost | null> {
  const wanted = normalizeIncomingSlug(slug);
  const items = await readIndex();

  // 打印诊断信息（你看终端就知道到底哪里不一样）
  console.log("[writing] CONTENT_DIR =", CONTENT_DIR);
  console.log("[writing] wanted slug =", JSON.stringify(wanted));
  console.log(
    "[writing] available slugs =",
    items.map((x) => JSON.stringify(x.slug)).join(", ")
  );

  const hit = items.find((x) => x.slug === wanted);

  if (!hit) {
    console.log("[writing] NO MATCH for", JSON.stringify(wanted));
    return null;
  }

  const filePath = path.join(CONTENT_DIR, hit.fileName);

  try {
    const buffer = await fs.readFile(filePath);
    const result = await mammoth.convertToHtml({ buffer });

    console.log("[writing] HIT file =", hit.fileName);

    return {
      slug: hit.slug,
      title: hit.title,
      html: result.value || "",
      updatedAt: hit.updatedAt,
    };
  } catch (e) {
    console.log("[writing] READ FAILED file =", hit.fileName, "error =", e);
    return null;
  }
}

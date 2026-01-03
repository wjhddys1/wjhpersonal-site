import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(_req, { params }) {
  try {
    const resolvedParams = await Promise.resolve(params);
    const slug = String(resolvedParams?.slug || "").trim();


    // 关键：明确从项目根目录的 public/photos 读取
    const dir = path.join(process.cwd(), "public", "photos", slug);

    if (!slug) return NextResponse.json({ dir, files: [], error: "empty slug" });

    if (!fs.existsSync(dir)) {
      return NextResponse.json({ dir, files: [], error: "dir_not_found" });
    }

    const allow = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
    const files = fs
      .readdirSync(dir)
      .filter((name) => allow.has(path.extname(name).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    // 返回 web 可访问路径
    const urls = files.map((name) => `/photos/${slug}/${name}`);

    return NextResponse.json({ dir, files: urls });
  } catch (e) {
    return NextResponse.json({ dir: null, files: [], error: String(e?.message || e) });
  }
}

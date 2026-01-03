import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const ALLOWED = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

export async function GET(_req, { params }) {
  try {
    const slug = (params?.slug || "").toString().trim();

    if (!slug) {
      return NextResponse.json({ files: [] });
    }

    // 关键：从项目根目录找到 public/photos/<slug>
    const dir = path.join(process.cwd(), "public", "photos", slug);

    if (!fs.existsSync(dir)) {
      return NextResponse.json({ files: [] });
    }

    const files = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isFile())
      .map((d) => d.name)
      .filter((name) => ALLOWED.has(path.extname(name).toLowerCase()))
      // 排序：优先数字 1.jpg 2.jpg…，否则按名字排
      .sort((a, b) => {
        const na = parseInt(a, 10);
        const nb = parseInt(b, 10);
        const aNum = Number.isFinite(na) && String(na) === a.split(".")[0];
        const bNum = Number.isFinite(nb) && String(nb) === b.split(".")[0];
        if (aNum && bNum) return na - nb;
        return a.localeCompare(b, "en");
      })
      // 返回给前端用的 URL
      .map((name) => `/photos/${slug}/${name}`);

    return NextResponse.json({ files });
  } catch (e) {
    return NextResponse.json({ files: [], error: String(e) }, { status: 500 });
  }
}

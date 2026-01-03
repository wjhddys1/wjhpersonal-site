import fs from "fs";
import path from "path";

function titleCase(slug) {
  return slug
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function isImage(file) {
  return /\.(jpg|jpeg|png|webp|gif)$/i.test(file);
}

export async function GET() {
  try {
    const photosDir = path.join(process.cwd(), "public", "photos");

    // public/photos 不存在就返回空数组
    if (!fs.existsSync(photosDir)) {
      return Response.json([]);
    }

    // 找出所有文件夹（每个文件夹 = 一个相册）
    const folders = fs
      .readdirSync(photosDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);

    const result = folders
      .map((slug) => {
        const folderPath = path.join(photosDir, slug);
        const files = fs
          .readdirSync(folderPath)
          .filter((f) => isImage(f))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        const count = files.length;
        const cover = count ? `/photos/${slug}/${files[0]}` : `/photos/placeholder.jpg`;

        return {
          id: slug,
          slug,
          title: titleCase(slug),
          meta: count ? `${count} photos` : "empty",
          cover,
          count,
        };
      })
      // 没照片的也可以留着；如果你想隐藏空相册，把下面注释去掉
      // .filter((g) => g.count > 0)
      .sort((a, b) => a.slug.localeCompare(b.slug));

    return Response.json(result);
  } catch (e) {
    // 出错就返回空数组，不让页面崩
    return Response.json([]);
  }
}

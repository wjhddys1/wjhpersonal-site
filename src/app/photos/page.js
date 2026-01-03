"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Folder } from "lucide-react";

const card = {
  hidden: { opacity: 0, y: 10 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut", delay: d },
  }),
};

export default function PhotosPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("/api/galleries")
      .then((r) => r.json())
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]));
  }, []);

  return (
    <div>
      {/* 顶部说明区：只保留页面内容，不要再写 header */}
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-black/5 px-3 py-2 text-xs font-medium text-black/70">
            <span className="h-1.5 w-1.5 rounded-full bg-black/60" />
            Photos
          </div>

          <h1 className="mt-5 text-balance text-[40px] font-semibold leading-[1.06] tracking-tight md:text-[52px]">
            影像归档 <span className="text-black/55">（分类入口）</span>
          </h1>

          <p className="mt-4 max-w-[72ch] text-pretty text-[15px] leading-[1.9] text-black/65">
            这里是所有相册的入口页。点击进入某个分类，查看该分类下的全部照片。
          </p>

          <div className="mt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white/70 px-4 py-2 text-xs font-medium text-black/70 transition hover:bg-black/5"
            >
              ← 返回主页
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-black/10 bg-white/70 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl">
          <div className="text-xs font-semibold">Tips</div>
          <div className="mt-1 text-xs text-black/55">
            你以后只需要往 <span className="font-mono">public/photos/</span> 下加文件夹即可。
          </div>

          <div className="mt-4 grid gap-2">
            <Tip title="Folder" desc="public/photos/travel/ 这样一个文件夹 = 一个相册" />
            <Tip title="Images" desc="里面放 1.jpg 2.jpg ... 或任意文件名都行" />
            <Tip title="Link" desc="点击卡片进入 /gallery/[slug]" />
          </div>
        </div>
      </div>

      {/* 列表 */}
      <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm font-semibold tracking-tight">All galleries</div>
          <div className="mt-1 text-xs text-black/55">自动读取 public/photos 下的文件夹</div>
        </div>
        <Link className="text-xs text-black/60 underline-offset-4 hover:underline" href="/gallery/travel">
          Go gallery
        </Link>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.a
            key={it.id}
            href={`/gallery/${it.slug}`}
            variants={card}
            initial="hidden"
            animate="show"
            custom={0.08 + i * 0.05}
            className="group relative overflow-hidden rounded-[28px] border border-black/10 bg-white/70 p-4 transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.10)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-black/10 bg-black/5">
              <motion.img
                src={it.cover || "/photos/placeholder.jpg"}
                alt={it.title}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_300px_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.00),rgba(0,0,0,0.08))]" />
            </div>

            <div className="mt-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4 text-black/40" />
                  <div className="text-sm font-semibold tracking-tight">{it.title}</div>
                </div>
                <div className="mt-1 text-xs text-black/55">{it.meta}</div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 text-black/35 transition group-hover:translate-x-0.5 group-hover:text-black/70" />
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

function Tip({ title, desc }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-black/5 p-3">
      <div className="text-xs font-semibold">{title}</div>
      <div className="mt-1 text-xs text-black/55">{desc}</div>
    </div>
  );
}

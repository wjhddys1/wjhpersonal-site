"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";

const wrap = (n, len) => ((n % len) + len) % len;

export default function GalleryClient({ slug, images, captions }) {
  // images: ["/photos/shibuya/1.jpg", ...]
  // captions: ["注解1", "注解2", ...]  (可选，没有就不显示)

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const count = images?.length || 0;

  const openAt = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const close = () => setOpen(false);

  const next = () => setIndex((i) => wrap(i + 1, count));
  const prev = () => setIndex((i) => wrap(i - 1, count));

  // 键盘控制：ESC 关闭，← → 切换
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, count]);

  const headerSubtitle = useMemo(() => {
    return `这里将展示「${slug}」这一组的所有照片`;
  }, [slug]);

  // 动画：整体淡入 + 卡片 stagger
  const container = {
    hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.45, ease: "easeOut", staggerChildren: 0.06 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 10, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
  };

  return (
    <div className="mx-auto max-w-[980px] px-5 pb-16 pt-8">
      {/* 顶部：返回 + 面包屑 */}
      <div className="mb-8 flex items-center justify-between">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-black/5 px-3 py-2 text-xs font-medium text-black/70 transition hover:bg-black/10"
        >
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </a>

        <div className="text-xs text-black/45">/gallery/{slug}</div>
      </div>

      {/* 标题区 */}
      <div className="mb-10">
        <div className="text-[28px] font-semibold tracking-tight">{slug}</div>
        <div className="mt-2 text-sm text-black/55">{headerSubtitle}</div>
        <div className="mt-2 text-xs text-black/40">{count} photos</div>
      </div>

      {/* 如果没有图片，提示 */}
      {count === 0 ? (
        <div className="rounded-[28px] border border-black/10 bg-white/70 p-6 text-sm text-black/60">
          这个相册还没有配置图片清单。你可以先在 <b>GALLERIES</b> 里加文件名。
        </div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4 sm:grid-cols-2"
        >
          {images.map((src, i) => {
            const cap = captions?.[i]; // 可能为空
            return (
              <motion.button
                key={src}
                variants={item}
                type="button"
                onClick={() => openAt(i)}
                className="group relative overflow-hidden rounded-[26px] border border-black/10 bg-white/70 p-3 text-left transition hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(0,0,0,0.10)]"
              >
                {/* 图片容器 */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-black/10 bg-black/5">
                  <motion.img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    loading="lazy"
                  />

                  {/* 右下角的“点击放大”提示（非常淡） */}
                  <div className="pointer-events-none absolute bottom-3 right-3 rounded-2xl border border-black/10 bg-white/70 px-2 py-1 text-[11px] text-black/55 opacity-0 backdrop-blur transition group-hover:opacity-100">
                    Click to zoom
                  </div>
                </div>

                {/* 底部信息：默认不强制显示注解 */}
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold tracking-tight">#{String(i + 1).padStart(2, "0")}</div>

                    {/* 这里：cap 有内容才显示，不会增加你工作量 */}
                    {cap ? (
                      <div className="mt-1 text-xs leading-[1.7] text-black/55">
                        {cap}
                      </div>
                    ) : (
                      <div className="mt-1 text-xs text-black/35 opacity-0 transition group-hover:opacity-100">
                        （以后你想加注解再加）
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {open && count > 0 && (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.18 } }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
          >
            {/* 背景遮罩（点击可关闭） */}
            <div
              className="absolute inset-0 bg-black/70"
              onClick={close}
            />

            {/* 内容层 */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: "easeOut" } }}
                exit={{ opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.18, ease: "easeIn" } }}
                className="relative w-full max-w-[1100px]"
              >
                {/* 顶部工具条 */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-xs text-white/80">
                    {slug} · {index + 1}/{count}
                  </div>

                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs text-white/90 backdrop-blur transition hover:bg-white/15"
                  >
                    <X className="h-4 w-4" />
                    关闭（ESC）
                  </button>
                </div>

                {/* 图片 */}
                <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-black">
                  <img
                    src={images[index]}
                    alt=""
                    className="max-h-[78vh] w-full object-contain"
                  />
                </div>

                {/* 左右切换按钮 */}
                <button
                  type="button"
                  onClick={prev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-2xl bg-white/10 p-3 text-white/90 backdrop-blur transition hover:bg-white/15"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-2xl bg-white/10 p-3 text-white/90 backdrop-blur transition hover:bg-white/15"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* 底部注解（有就显示） */}
                {captions?.[index] ? (
                  <div className="mt-3 text-sm text-white/80">
                    {captions[index]}
                  </div>
                ) : null}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

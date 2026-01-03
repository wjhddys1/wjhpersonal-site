"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export default function Page() {
  const router = useRouter();
  const params = useParams();
  const slug = (params?.slug || "").toString();

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lightbox
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const images = useMemo(() => {
    return Array.isArray(files) ? files : [];
  }, [files]);

  // 拉取真实文件列表（不再猜 1..60）
  useEffect(() => {
    if (!slug) return;

    let cancelled = false;
    setLoading(true);

    fetch(`/api/photos/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const arr = Array.isArray(data?.files) ? data.files : [];
        setFiles(arr);
      })
      .catch(() => {
        if (cancelled) return;
        setFiles([]);
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const close = useCallback(() => setOpen(false), []);
  const show = useCallback((idx) => {
    setActive(idx);
    setOpen(true);
  }, []);

  const prev = useCallback(() => {
    setActive((v) => (images.length ? (v - 1 + images.length) % images.length : 0));
  }, [images.length]);

  const next = useCallback(() => {
    setActive((v) => (images.length ? (v + 1) % images.length : 0));
  }, [images.length]);

  // 键盘控制：ESC 关闭，左右切换
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);

    // 打开时锁滚动
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, prev, next]);

  const gridAnim = {
    hidden: {},
    show: { transition: { staggerChildren: 0.035 } },
  };
  const cardAnim = {
    hidden: { opacity: 0, y: 10, scale: 0.99 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
  };

  return (
    <div className="mx-auto max-w-[980px] px-5 pb-20 pt-10">
      {/* 顶部栏 */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => router.push("/photos")}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-black/70 backdrop-blur transition hover:bg-white"
        >
          <span className="text-base">←</span>
          返回 Photos
        </button>

        <div className="text-xs text-black/35">{`/gallery/${slug}`}</div>
      </div>

      {/* 标题 */}
      <div className="mt-8">
        <div className="text-sm text-black/45">Gallery</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{slug}</h1>
        <p className="mt-3 text-sm text-black/55">点击图片可放大预览（ESC 关闭，← → 切换）</p>
      </div>

      {/* 加载态 */}
      {loading ? (
        <div className="mt-10 rounded-3xl border border-black/10 bg-white/70 p-6 text-sm text-black/55">
          正在读取图片列表…
        </div>
      ) : images.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-black/10 bg-white/70 p-6 text-sm text-black/55">
          这个相册里暂时没有可显示的图片。请检查：
          <div className="mt-3 space-y-1 text-xs text-black/45">
            <div>1）图片是否放在：public/photos/{slug}/</div>
            <div>2）文件名是否正确（例如：1.jpg、2.jpg...）</div>
            <div>3）你也可以访问：/api/photos/{slug} 看 files 是否有返回</div>
          </div>
        </div>
      ) : (
        <>
          {/* 网格 */}
          <motion.div
            variants={gridAnim}
            initial="hidden"
            animate="show"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {images.map((src, idx) => (
              <motion.button
                key={src}
                variants={cardAnim}
                onClick={() => show(idx)}
                className="group relative overflow-hidden rounded-[22px] border border-black/10 bg-white/70 p-2 text-left shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-black/5">
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.02]"
                  />
                  {/* 轻微暗角 / 质感层 */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_300px_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.00),rgba(0,0,0,0.08))]" />
                </div>

                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="text-xs text-black/40 truncate">{src}</div>
                  <div className="text-xs text-black/35 opacity-0 transition group-hover:opacity-100">
                    点击放大
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {open && images[active] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                onClick={close}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 10 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="relative w-full max-w-5xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20 backdrop-blur">
                    <img src={images[active]} alt="" className="max-h-[82vh] w-full object-contain" />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur hover:bg-white/15"
                      onClick={close}
                    >
                      关闭（ESC）
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur hover:bg-white/15"
                        onClick={prev}
                      >
                        ← 上一张
                      </button>
                      <button
                        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur hover:bg-white/15"
                        onClick={next}
                      >
                        下一张 →
                      </button>
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-white/60">{images[active]}</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

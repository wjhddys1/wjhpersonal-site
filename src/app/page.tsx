"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  return (
    <main style={styles.page}>
      <BackgroundFX />

      <div style={styles.container}>
        {/* 不做第二个导航：避免和 layout.tsx 里的导航重复 */}
        <section style={styles.heroGrid}>
          <div style={{ ...styles.card, ...styles.heroCard }}>
            <div style={styles.kicker}>PROFILE</div>
            <h1 style={styles.h1}>你好，我是吴京昊。</h1>
            <p style={styles.p}>这里是我的个人站点：写作、作品集、简历和一些小玩具。</p>

            <div style={styles.ctaRow}>
              <Link href="/writing" style={styles.primaryBtn}>
                看文章 →
              </Link>
              <Link href="/resume" style={styles.secondaryBtn}>
                看简历 →
              </Link>
            </div>

            <div style={styles.metaRow}>
              <span style={styles.badge}>Next.js</span>
              <span style={styles.badge}>Writing / Photos / Resume</span>
              <span style={styles.badge}>Mini Game</span>
            </div>
          </div>

          <div style={{ ...styles.card, ...styles.sideCard }}>
            <div style={styles.kicker}>CONTACT</div>
            <h2 style={styles.h2}>联系方式</h2>

            <div style={styles.contactList}>
              <ContactRow label="手机号" value="18926569783" />
              <ContactRow label="微信号" value="Sparrow9783" />
              <ContactRow label="QQ" value="1229264262" />
            </div>

            <div style={styles.tip}>提示：导航栏在顶部（layout），主页这里只放内容。</div>
          </div>
        </section>

        {/* 游戏固定在框架里（不是小窗） */}
        <section style={{ marginTop: 18 }}>
          <div style={{ ...styles.card, ...styles.gameSection }}>
            <GameCard />
          </div>
        </section>

        <footer style={styles.footer}>
          <div style={{ opacity: 0.7 }}>© {new Date().getFullYear()} 吴京昊</div>
          <div style={{ opacity: 0.55 }}>built with Next.js</div>
        </footer>
      </div>
    </main>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.contactRow}>
      <div style={styles.contactLabel}>{label}</div>
      <div style={styles.contactValue}>{value}</div>
    </div>
  );
}

function GameCard() {
  const [started, setStarted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  async function startFullscreen() {
    setStarted(true);
    await new Promise((r) => setTimeout(r, 0));

    try {
      await wrapRef.current?.requestFullscreen();
    } catch {
      // 全屏失败也没关系：仍能在卡片里玩
    }

    try {
      iframeRef.current?.contentWindow?.focus();
    } catch {}
  }

  async function exitFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
    } catch {}
  }

  return (
    <div>
      <div style={styles.sectionTitleRow}>
        <div>
          <div style={styles.kicker}>PLAY</div>
          <h2 style={{ ...styles.h2, margin: 0 }}>弹幕小游戏</h2>
        </div>

        <div style={styles.gameActions}>
          {!started ? (
            <button style={styles.primaryBtnAsButton} onClick={startFullscreen}>
              开始游戏（全屏）
            </button>
          ) : (
            <>
              <button style={styles.secondaryBtnAsButton} onClick={() => setStarted(false)}>
                返回封面
              </button>
              <button
                style={{
                  ...styles.secondaryBtnAsButton,
                  opacity: isFullscreen ? 1 : 0.5,
                  cursor: isFullscreen ? "pointer" : "not-allowed",
                }}
                onClick={exitFullscreen}
                disabled={!isFullscreen}
                title="ESC 也可以退出全屏"
              >
                退出全屏
              </button>
            </>
          )}
        </div>
      </div>

      <div ref={wrapRef} style={styles.gameFrame}>
        <div style={styles.gameFrameGlow} />

        {!started ? (
          <div style={styles.gameCover}>
            <div style={styles.gameCoverInner}>
              <div style={styles.gameCoverTitle}>5 分钟通关小挑战</div>
              <div style={styles.gameCoverDesc}>
                鼠标/触屏移动 · 空格炸弹 · 30 秒给一次 buff · 最后有 boss
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button style={styles.primaryBtnAsButton} onClick={startFullscreen}>
                  开始游戏（全屏）
                </button>
                <Link href="/writing" style={styles.secondaryBtn}>
                  先看文章 →
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            src="/games/neon-shooter.html"
            title="Neon Shooter"
            style={styles.iframe}
            allow="fullscreen; autoplay"
          />
        )}
      </div>

      <div style={styles.gameHint}>
        {isFullscreen ? "提示：按 ESC 退出全屏。" : "提示：不全屏也能玩，但体验更推荐全屏。"}
      </div>
    </div>
  );
}

function BackgroundFX() {
  return (
    <>
      <div style={styles.bgGrid} />
      <div style={styles.blobA} />
      <div style={styles.blobB} />
      <style>{cssKeyframes}</style>
    </>
  );
}

const cssKeyframes = `
@keyframes floaty {
  0% { transform: translate3d(0,0,0) scale(1); opacity: .55; }
  50% { transform: translate3d(20px,-14px,0) scale(1.05); opacity: .85; }
  100% { transform: translate3d(0,0,0) scale(1); opacity: .55; }
}
@keyframes floaty2 {
  0% { transform: translate3d(0,0,0) scale(1); opacity: .45; }
  50% { transform: translate3d(-18px,10px,0) scale(1.08); opacity: .8; }
  100% { transform: translate3d(0,0,0) scale(1); opacity: .45; }
}
@keyframes softIn {
  from { transform: translateY(6px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
`;

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    position: "relative",
    background: "#fafafa",
    overflowX: "hidden",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "22px 18px 26px",
    position: "relative",
    zIndex: 2,
    animation: "softIn .35s ease-out both",
  },

  heroGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: 18,
  },

  card: {
    borderRadius: 18,
    background: "rgba(255,255,255,0.82)",
    border: "1px solid rgba(0,0,0,0.08)",
    boxShadow: "0 18px 55px rgba(0,0,0,0.07)",
    backdropFilter: "blur(10px)",
  },

  heroCard: { padding: 22 },
  sideCard: { padding: 22 },

  kicker: {
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: 800,
    opacity: 0.55,
    marginBottom: 8,
  },
  h1: { margin: 0, fontSize: 34, letterSpacing: -0.5 },
  h2: { margin: "6px 0 0", fontSize: 18, letterSpacing: -0.2 },
  p: { margin: "12px 0 0", opacity: 0.75, lineHeight: 1.7, fontSize: 14 },

  ctaRow: { marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" },

  primaryBtn: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "#111",
    color: "white",
    textDecoration: "none",
    fontWeight: 800,
    fontSize: 14,
    border: "1px solid rgba(0,0,0,0.08)",
  },
  secondaryBtn: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "rgba(255,255,255,0.9)",
    color: "#111",
    textDecoration: "none",
    fontWeight: 800,
    fontSize: 14,
    border: "1px solid rgba(0,0,0,0.14)",
  },
  primaryBtnAsButton: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "#111",
    color: "white",
    fontWeight: 800,
    fontSize: 14,
    border: "1px solid rgba(0,0,0,0.08)",
    cursor: "pointer",
  },
  secondaryBtnAsButton: {
    padding: "10px 14px",
    borderRadius: 12,
    background: "rgba(255,255,255,0.9)",
    color: "#111",
    fontWeight: 800,
    fontSize: 14,
    border: "1px solid rgba(0,0,0,0.14)",
    cursor: "pointer",
  },

  metaRow: { marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" },
  badge: {
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.10)",
    background: "rgba(255,255,255,0.8)",
    opacity: 0.8,
  },

  contactList: { marginTop: 12, display: "grid", gap: 10 },
  contactRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 12,
    padding: "10px 12px",
    borderRadius: 14,
    background: "rgba(0,0,0,0.03)",
    border: "1px solid rgba(0,0,0,0.06)",
  },
  contactLabel: { fontSize: 12, opacity: 0.65, fontWeight: 800 },
  contactValue: { fontSize: 14, fontWeight: 900, letterSpacing: 0.2 },
  tip: { marginTop: 12, fontSize: 12, opacity: 0.55, lineHeight: 1.6 },

  gameSection: { padding: 18 },

  sectionTitleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },
  gameActions: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  gameFrame: {
    position: "relative",
    borderRadius: 18,
    overflow: "hidden",
    border: "1px solid rgba(0,0,0,0.10)",
    background:
      "radial-gradient(900px 360px at 30% 20%, rgba(0,0,0,0.08), transparent), radial-gradient(900px 420px at 70% 10%, rgba(0,0,0,0.07), transparent), #f6f6f6",
    height: 360,
    boxShadow: "0 18px 60px rgba(0,0,0,0.10)",
  },
  gameFrameGlow: {
    position: "absolute",
    inset: -2,
    background:
      "radial-gradient(600px 220px at 30% 20%, rgba(0,0,0,0.08), transparent), radial-gradient(600px 280px at 70% 40%, rgba(0,0,0,0.05), transparent)",
    pointerEvents: "none",
  },
  gameCover: { position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 18 },
  gameCoverInner: {
    width: "min(760px, 100%)",
    borderRadius: 18,
    padding: 18,
    background: "rgba(255,255,255,0.85)",
    border: "1px solid rgba(0,0,0,0.08)",
    boxShadow: "0 18px 55px rgba(0,0,0,0.10)",
    backdropFilter: "blur(10px)",
  },
  gameCoverTitle: { fontSize: 18, fontWeight: 900, letterSpacing: -0.2 },
  gameCoverDesc: { marginTop: 8, fontSize: 13, opacity: 0.7, lineHeight: 1.7 },

  iframe: { width: "100%", height: "100%", border: "none", display: "block", background: "transparent" },
  gameHint: { marginTop: 10, fontSize: 12, opacity: 0.6 },

  footer: {
    marginTop: 22,
    padding: "14px 4px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: 12,
  },

  bgGrid: {
    position: "fixed",
    inset: 0,
    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)",
    backgroundSize: "18px 18px",
    opacity: 0.35,
    pointerEvents: "none",
    zIndex: 0,
  },
  blobA: {
    position: "fixed",
    width: 520,
    height: 520,
    left: -160,
    top: -180,
    background: "radial-gradient(circle at 30% 30%, rgba(0,0,0,0.12), transparent 55%)",
    filter: "blur(6px)",
    animation: "floaty 7.5s ease-in-out infinite",
    pointerEvents: "none",
    zIndex: 1,
  },
  blobB: {
    position: "fixed",
    width: 520,
    height: 520,
    right: -180,
    bottom: -220,
    background: "radial-gradient(circle at 40% 40%, rgba(0,0,0,0.10), transparent 58%)",
    filter: "blur(6px)",
    animation: "floaty2 8.5s ease-in-out infinite",
    pointerEvents: "none",
    zIndex: 1,
  },
};

// src/components/DeskPetHero.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./deskpet-hero.module.css";
import ParticlesCanvas from "./ParticlesCanvas";

export default function DeskPetHero() {
  return (
    <main className={styles.wrap}>
      {/* 背景：渐变 + 柔光 */}
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      {/* 星尘粒子（Canvas） */}
      <ParticlesCanvas className={styles.particles} />

      {/* 主内容 */}
      <section className={styles.center}>
        <div className={styles.card}>
          <h1 className={styles.h1}>
            Hi there! <span className={styles.wave}>👋</span>{" "}
            <span className={styles.subtle}>这是我的小桌宠主页</span>
          </h1>

          <p className={styles.p}>
            这里会放我的 Writing / Photos / Resume。背景有轻微动态，底部有桌宠。
          </p>

          <div className={styles.actions}>
            <Link className={styles.btn} href="/writing">
              Writing
            </Link>
            <Link className={styles.btnGhost} href="/photos">
              Photos
            </Link>
            <Link className={styles.btnGhost} href="/resume">
              Resume
            </Link>
            <a className={styles.btnGhost} href="mailto:your@email.com">
              Contact
            </a>
          </div>
        </div>

        {/* 桌宠区 */}
        <div className={styles.petStage}>
          <div className={styles.petGlow} aria-hidden="true" />
          <div className={styles.petFloat}>
            <Image
              src="/deskpet.png"
              alt="Desk pet"
              width={820}
              height={460}
              priority
              className={styles.petImg}
            />
          </div>

          <div className={styles.petHint}>
            <span className={styles.dot} />
            桌宠正在打盹…（你也该睡了）
          </div>
        </div>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Your Name</span>
          <span className={styles.sep}>·</span>
          <span className={styles.muted}>built with Next.js</span>
        </footer>
      </section>
    </main>
  );
}

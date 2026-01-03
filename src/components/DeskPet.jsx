"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const ASSETS = {
  idle: "/pet/idle.png",
  wave: "/pet/wave.png",
  happy: "/pet/happy.png",
  angry: "/pet/angry.png",
  sleep: "/pet/sleep.png",
  surprise: "/pet/surprise.png",
  magic: "/pet/magic.png",
  think: "/pet/think.png",
};

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

export default function DeskPet() {
  // 位置（右下角起步）
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  // 动作状态
  const [action, setAction] = useState("idle");
  const actionRef = useRef(action);
  actionRef.current = action;

  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef({ dx: 0, dy: 0 });

  const lastInteractAt = useRef(Date.now());
  const hoverTimer = useRef(null);
  const clickTimer = useRef(null);

  // 初始化位置：localStorage 优先，否则右下角
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    const saved = localStorage.getItem("deskpet_pos");
    if (saved) {
      try {
        const p = JSON.parse(saved);
        setPos({
          x: clamp(p.x, 80, w - 80),
          y: clamp(p.y, 80, h - 80),
        });
      } catch {
        setPos({ x: w - 160, y: h - 220 });
      }
    } else {
      setPos({ x: w - 160, y: h - 220 });
    }
    setReady(true);
  }, []);

  // 位置保存
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("deskpet_pos", JSON.stringify(pos));
  }, [pos, ready]);

  // 自动动作：think / sleep
  useEffect(() => {
    const t = setInterval(() => {
      const idleMs = Date.now() - lastInteractAt.current;

      // sleep：30s 无操作，且不在拖拽
      if (!dragging && idleMs > 30000) {
        if (actionRef.current !== "sleep") setAction("sleep");
        return;
      }

      // think：5s 无操作，短暂一下（不打断 sleep）
      if (!dragging && idleMs > 5000 && idleMs < 6500) {
        if (actionRef.current !== "sleep") setAction("think");
      }

      // think 后回 idle
      if (!dragging && idleMs >= 6500 && actionRef.current === "think") {
        setAction("idle");
      }
    }, 400);

    return () => clearInterval(t);
  }, [dragging]);

  // 全局拖拽移动
  useEffect(() => {
    function onMove(e) {
      if (!dragging) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = clamp(e.clientX - dragOffset.current.dx, 80, w - 80);
      const y = clamp(e.clientY - dragOffset.current.dy, 80, h - 80);
      setPos({ x, y });
    }
    function onUp() {
      if (!dragging) return;
      setDragging(false);
      // 放手后回 idle（除非它已经 sleep）
      if (actionRef.current !== "sleep") setAction("idle");
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  const styleAnimClass = useMemo(() => {
    // 不同动作不同“伪动态”
    if (action === "angry") return "pet-angry";
    if (action === "sleep") return "pet-sleep";
    if (action === "magic") return "pet-magic";
    return "pet-float";
  }, [action]);

  function touch() {
    lastInteractAt.current = Date.now();
    // 只要你互动，就把 sleep 拉回（除非你想让它一直睡）
    if (actionRef.current === "sleep") setAction("idle");
  }

  function onPointerDown(e) {
    touch();
    setDragging(true);
    setAction("surprise");
    dragOffset.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onMouseEnter() {
    touch();
    hoverTimer.current = setTimeout(() => {
      // hover 1s -> wave
      if (!dragging && actionRef.current !== "sleep") {
        setAction("wave");
        setTimeout(() => {
          if (actionRef.current === "wave") setAction("idle");
        }, 1200);
      }
    }, 900);
  }

  function onMouseLeave() {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }

  function onContextMenu(e) {
    e.preventDefault();
    touch();
    setAction("angry");
    setTimeout(() => {
      if (actionRef.current === "angry") setAction("idle");
    }, 1400);
  }

  function onClick() {
    // 单击/双击分流（不依赖浏览器 dblclick）
    touch();
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      // 双击 -> magic
      setAction("magic");
      setTimeout(() => {
        if (actionRef.current === "magic") setAction("idle");
      }, 1600);
      return;
    }

    clickTimer.current = setTimeout(() => {
      clickTimer.current = null;
      // 单击 -> happy
      setAction("happy");
      setTimeout(() => {
        if (actionRef.current === "happy") setAction("idle");
      }, 1300);
    }, 260);
  }

  if (!ready) return null;

  return (
    <>
      {/* 组件自带样式（你也可以挪到 globals.css） */}
      <style>{`
        .deskpet-wrap{
          position: fixed;
          left: 0; top: 0;
          transform: translate(-50%,-50%);
          z-index: 9999;
          user-select: none;
          -webkit-user-select: none;
          pointer-events: auto;
        }
        .deskpet{
          width: 140px;
          height: 140px;
          display: grid;
          place-items: center;
          border-radius: 22px;
          background: rgba(255,255,255,0.55);
          border: 1px solid rgba(0,0,0,0.08);
          backdrop-filter: blur(10px);
          box-shadow: 0 18px 60px rgba(0,0,0,0.12);
          cursor: grab;
        }
        .deskpet:active{ cursor: grabbing; }

        .pet-img{
          width: 120px;
          height: 120px;
          object-fit: contain;
          image-rendering: auto;
          transition: opacity .18s ease, transform .18s ease;
        }

        /* 伪动态 */
        .pet-float .pet-img{
          animation: floaty 2.6s ease-in-out infinite;
        }
        @keyframes floaty{
          0%{ transform: translateY(0px) }
          50%{ transform: translateY(-6px) }
          100%{ transform: translateY(0px) }
        }

        .pet-angry .pet-img{
          animation: shake .35s ease-in-out infinite;
        }
        @keyframes shake{
          0%{ transform: translateX(0) rotate(0deg); }
          25%{ transform: translateX(-2px) rotate(-1deg); }
          50%{ transform: translateX(2px) rotate(1deg); }
          75%{ transform: translateX(-2px) rotate(-1deg); }
          100%{ transform: translateX(0) rotate(0deg); }
        }

        .pet-sleep .pet-img{
          animation: breathe 2.8s ease-in-out infinite;
          opacity: .95;
        }
        @keyframes breathe{
          0%{ transform: scale(1.00) translateY(0px); }
          50%{ transform: scale(1.03) translateY(2px); }
          100%{ transform: scale(1.00) translateY(0px); }
        }

        .pet-magic .pet-img{
          animation: pop 0.8s ease-in-out infinite alternate;
        }
        @keyframes pop{
          from{ transform: scale(1.00) rotate(-1deg); }
          to{ transform: scale(1.06) rotate(1deg); }
        }

        /* 小气泡提示（可删） */
        .bubble{
          position:absolute;
          left: 50%;
          top: -12px;
          transform: translate(-50%,-100%);
          padding: 6px 10px;
          font-size: 12px;
          border-radius: 999px;
          background: rgba(255,255,255,0.75);
          border: 1px solid rgba(0,0,0,0.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.10);
          white-space: nowrap;
          pointer-events:none;
          opacity: 0;
          transition: opacity .2s ease, transform .2s ease;
        }
        .deskpet-wrap:hover .bubble{
          opacity: 1;
          transform: translate(-50%,-110%);
        }
      `}</style>

      <div
        className="deskpet-wrap"
        style={{ left: pos.x, top: pos.y }}
        onPointerDown={onPointerDown}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onContextMenu={onContextMenu}
        onClick={onClick}
        title="左键：开心｜双击：施法｜右键：傲娇｜拖拽：移动"
      >
        <div className="bubble">
          {action === "sleep"
            ? "Zzz…（点我叫醒）"
            : action === "angry"
            ? "哼！"
            : action === "magic"
            ? "咒文启动！"
            : "在这儿～"}
        </div>

        <div className={`deskpet ${styleAnimClass}`}>
          <img className="pet-img" src={ASSETS[action] || ASSETS.idle} alt="desk pet" draggable={false} />
        </div>
      </div>
    </>
  );
}

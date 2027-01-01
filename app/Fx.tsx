"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function Fx() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const fadeEls = Array.from(document.querySelectorAll<HTMLElement>(".fade-in"));
    if (reduced) {
      fadeEls.forEach((el) => el.classList.add("visible"));
      document.querySelectorAll<HTMLElement>(".char-visible").forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    // Smooth scrolling via Lenis
    const lenis = new Lenis({ anchors: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Fade-in observer
    const timers: number[] = [];
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.delay || "0", 10);
            const id = window.setTimeout(() => el.classList.add("visible"), delay);
            timers.push(id);
            fadeObserver.unobserve(el);
          }
        });
      },
      { rootMargin: "40px", threshold: 0 }
    );
    fadeEls.forEach((el) => fadeObserver.observe(el));

    // Scroll-linked effects
    const marqueeSection = document.getElementById("marqueeSection");
    const row1El = document.getElementById("marqueeRow1");
    const row2El = document.getElementById("marqueeRow2");
    // Progressively wrap #animatedText into single-copy spans (zero duplicate text in DOM or SSR HTML)
    const textContainer = document.getElementById("animatedText");
    const originalAboutText = textContainer?.textContent ?? "";
    const charEls: HTMLElement[] = [];
    if (textContainer && originalAboutText) {
      const frag = document.createDocumentFragment();
      const words = originalAboutText.trim().split(/\s+/);
      words.forEach((word, wIdx) => {
        const wordWrap = document.createElement("span");
        wordWrap.className = "word-wrap";
        for (const ch of word) {
          const span = document.createElement("span");
          span.className = "char-visible";
          span.textContent = ch;
          wordWrap.appendChild(span);
          charEls.push(span);
        }
        frag.appendChild(wordWrap);
        if (wIdx < words.length - 1) {
          frag.appendChild(document.createTextNode(" "));
        }
      });
      textContainer.textContent = "";
      textContainer.appendChild(frag);
    }
    const projectsStack = document.getElementById("projectCards");
    const cardEls = Array.from(document.querySelectorAll<HTMLElement>(".project-card"));

    let tickPending = false;
    const updateScrollEffects = () => {
      tickPending = false;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      // 1. Opposing horizontal marquee rows
      if (marqueeSection && row1El && row2El) {
        const rect = marqueeSection.getBoundingClientRect();
        const sectionTop = scrollY + rect.top;
        const scrolled = scrollY - sectionTop + vh;
        const offset = scrolled * 0.28;
        row1El.style.transform = `translate3d(${offset - 240}px, 0, 0)`;
        row2El.style.transform = `translate3d(${-(offset - 240)}px, 0, 0)`;
      }

      // 2. Character-by-character opacity scrub
      if (textContainer && charEls.length > 0) {
        const rect = textContainer.getBoundingClientRect();
        const start = vh * 0.85;
        const end = vh * 0.25;
        const totalHeight = rect.height + (start - end);
        const progress = Math.max(0, Math.min(1, (start - rect.top) / totalHeight));
        const total = charEls.length;
        for (let i = 0; i < total; i++) {
          const charProgress = i / total;
          const charStart = Math.max(0, charProgress - 0.1);
          const charEnd = Math.min(1, charProgress + 0.05);
          let opacity: number;
          if (progress <= charStart) opacity = 0.2;
          else if (progress >= charEnd) opacity = 1;
          else opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
          charEls[i].style.opacity = opacity.toFixed(3);
        }
      }

      // 3. Sticky project cards depth scale (tablet/desktop only)
      if (projectsStack && cardEls.length > 0) {
        if (window.innerWidth < 768) {
          for (const card of cardEls) card.style.transform = "";
        } else {
          const rect = projectsStack.getBoundingClientRect();
          const denom = Math.max(1, projectsStack.scrollHeight - vh);
          const progress = Math.max(0, Math.min(1, -rect.top / denom));
          const totalCards = cardEls.length;
          for (const card of cardEls) {
            const index = parseInt(card.dataset.projectIndex || "0", 10);
            const rangeStart = index / totalCards;
            const targetScale = 1 - (totalCards - 1 - index) * 0.032;
            let scale = 1;
            if (progress > rangeStart) {
              scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
            }
            scale = Math.max(targetScale, Math.min(1, scale));
            card.style.transform = `scale(${scale.toFixed(4)})`;
          }
        }
      }
    };

    const scheduleUpdate = () => {
      if (!tickPending) {
        tickPending = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    lenis.on("scroll", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateScrollEffects();

    // Magnetic hover pull on hero portrait (desktop fine pointer only)
    const magnetWrap = document.getElementById("magnetWrap");
    const magnetInner = document.getElementById("magnetInner");
    const onMove = (e: PointerEvent) => {
      if (!magnetWrap || !magnetInner) return;
      const rect = magnetWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (Math.abs(dx) < rect.width / 2 + 160 && Math.abs(dy) < rect.height / 2 + 160) {
        const x = dx / 18;
        const y = dy / 18;
        const ry = (dx / rect.width) * 8;
        const rx = -(dy / rect.height) * 6;
        magnetInner.style.transition = "transform 0.25s ease-out";
        magnetInner.style.transform = `translate3d(${x}px, ${y}px, 0) perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
      } else {
        magnetInner.style.transition = "transform 0.6s ease-in-out";
        magnetInner.style.transform = "translate3d(0, 0, 0)";
      }
    };
    const onLeave = () => {
      if (!magnetInner) return;
      magnetInner.style.transition = "transform 0.6s ease-in-out";
      magnetInner.style.transform = "translate3d(0, 0, 0)";
    };

    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((id) => clearTimeout(id));
      fadeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (finePointer) {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      }
      if (textContainer && originalAboutText) {
        textContainer.textContent = originalAboutText;
      }
      lenis.destroy();
    };
  }, []);

  return null;
}

'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import styles from './HeroBackdrop.module.css';

/**
 * Backdrop interaktif untuk Hero.
 * - Kursor bergerak -> tiap layer bergeser dengan kedalaman berbeda (parallax) + sorotan cahaya mengikuti.
 * - Scroll ke bawah -> layer naik, berputar pelan, lalu memudar.
 * Cara kerja: satu loop requestAnimationFrame mengisi CSS variable (--mx, --my, --sp) pada <section> induk;
 * semua gerakan dihitung di CSS. Loop berhenti sendiri saat gerakan sudah berhenti / hero tidak terlihat.
 */
export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current?.parentElement as HTMLElement | null;
    if (!root) return;
    // prefers-reduced-motion: komposisi tetap diam (variable tetap 0).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    const target = { x: 0, y: 0, s: 0 };
    const cur = { x: 0, y: 0, s: 0 };
    let raf = 0;
    let visible = true;

    const readScroll = () => {
      target.s = clamp(window.scrollY / Math.max(root.offsetHeight, 1), 0, 1);
    };

    const tick = () => {
      const dx = target.x - cur.x;
      const dy = target.y - cur.y;
      const ds = target.s - cur.s;
      cur.x += dx * 0.08;
      cur.y += dy * 0.08;
      cur.s += ds * 0.12;
      root.style.setProperty('--mx', cur.x.toFixed(4));
      root.style.setProperty('--my', cur.y.toFixed(4));
      root.style.setProperty('--sp', cur.s.toFixed(4));
      const settled = Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005 && Math.abs(ds) < 0.0005;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      target.x = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      target.y = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    const onScroll = () => {
      readScroll();
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(root);

    readScroll();
    kick();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      ['--mx', '--my', '--sp'].forEach((v) => root.style.removeProperty(v));
    };
  }, []);

  // Posisi (--x, --y dalam %), kedalaman parallax (--d) dan rotasi dasar (--r, derajat) per layer.
  const L = (x: number, y: number, d: number, r = 0) =>
    ({ '--x': `${x}%`, '--y': `${y}%`, '--d': d, '--r': r }) as CSSProperties;

  return (
    <div ref={ref} aria-hidden="true" className={styles.stage}>
      <div className={styles.spotlight} />
      <div className={styles.dotsGlow} />

      {/* Cincin registrasi di tengah */}
      <div className={styles.layer} style={L(50, 50, 0.25)}>
        <svg className={styles.spin} width="620" height="620" viewBox="0 0 620 620" fill="none">
          <circle cx="310" cy="310" r="300" className={styles.ringA} strokeDasharray="3 9" />
          <circle cx="310" cy="310" r="226" className={styles.ringB} strokeDasharray="1 7" />
          <g className={styles.ringB}>
            <path d="M310 0v26M310 594v26M0 310h26M594 310h26" />
          </g>
        </svg>
      </div>

      {/* Layer tengah: posisinya relatif terhadap container, jadi ikut melebar di layar besar */}
      <div className={styles.frame}>
      <div className={styles.frameInner}>
      {/* Tumpukan layer isometrik: fx / flats / lineart */}
      {[
        { y: 58, d: 0.8, c: styles.isoBase, label: 'fx' },
        { y: 49, d: 1.15, c: styles.isoMid, label: 'flats' },
        { y: 40, d: 1.5, c: styles.isoTop, label: 'lineart' },
      ].map((l) => (
        <div key={l.label} className={`${styles.layer} ${styles.hideSm} ${styles.hideMd}`} style={L(58.75, l.y, l.d)}>
          <div className={styles.float} style={{ animationDelay: `${-l.d * 2}s` }}>
            <svg width="300" height="160" viewBox="0 0 300 160" className={l.c}>
              <polygon points="150,10 288,80 150,150 12,80" />
              <text x="150" y="84" textAnchor="middle">{l.label}</text>
            </svg>
          </div>
        </div>
      ))}

      {/* Kartu API / kode */}
      <div className={`${styles.layer} ${styles.hideSm}`} style={L(21, 8, 1.3, -4)}>
        <div className={`${styles.card} ${styles.code}`}>
          <div className={styles.dots}><i /><i /><i /></div>
          <p><b className={styles.kw}>GET</b> /api/projects</p>
          <p><span className={styles.mut}>→</span> <b className={styles.ok}>200 OK</b> · 3 items</p>
          <p className={styles.mut}>{'{ "stack": ["NestJS",'}</p>
          <p className={styles.mut}>{'  "Next.js", "Prisma"] }'}</p>
        </div>
      </div>

      {/* Kartu onion-skin: bola memantul */}
      <div className={`${styles.layer} ${styles.hideSm} ${styles.hideLg}`} style={L(25, 90, 0.95, 4)}>
        <div className={`${styles.card} ${styles.onion}`}>
          <svg width="210" height="110" viewBox="0 0 210 110" fill="none">
            <path d="M14 94 C 60 -10, 120 -10, 196 94" className={styles.arc} strokeDasharray="3 5" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = i / 5;
              const x = 14 + (196 - 14) * t;
              const y = 94 - 4 * 86 * t * (1 - t) * 0.92;
              return <circle key={i} cx={x} cy={y} r={7} className={styles.ghost} style={{ opacity: 0.15 + i * 0.15 }} />;
            })}
          </svg>
          <span className={styles.tag}>onion skin · 6 frames</span>
        </div>
      </div>

      {/* Kartu timeline */}
      <div className={`${styles.layer} ${styles.hideSm}`} style={L(75, 90, 1.6, -3)}>
        <div className={`${styles.card} ${styles.timeline}`}>
          <div className={styles.ticks}>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={i % 4 === 0 ? styles.tickMajor : undefined} />
            ))}
            <em className={styles.playhead} />
          </div>
          <span className={styles.tag}>12 fps · loop</span>
        </div>
      </div>

      {[
        { t: 'NestJS', x: 45, y: 8, d: 1.9, r: -4 },
        { t: 'PostgreSQL', x: 50, y: 94, d: 2.1, r: 3 },
        { t: 'FlipaClip', x: 95, y: 8, d: 1.7, r: 5 },
      ].map((c) => (
        <div key={c.t} className={`${styles.layer} ${styles.hideSm}`} style={L(c.x, c.y, c.d, c.r)}>
          <span className={styles.chip}>{c.t}</span>
        </div>
      ))}
      </div>
      </div>

      {/* Chip di tepi layar (di luar container) */}
      {[
        { t: 'Next.js', x: 4.5, y: 46, d: 1.4, r: -3 },
        { t: 'MediBang', x: 95.5, y: 60, d: 1.2, r: 4 },
      ].map((c) => (
        <div key={c.t} className={`${styles.layer} ${styles.hideSm} ${styles.edge}`} style={L(c.x, c.y, c.d, c.r)}>
          <span className={styles.chip}>{c.t}</span>
        </div>
      ))}
    </div>
  );
}

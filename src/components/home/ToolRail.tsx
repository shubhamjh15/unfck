"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * [FIG. 03] Live tool cards. Each card is a tiny hand-built SVG of the tool
 * doing its job; animations only run while the card is on screen.
 * The rail scrolls natively (wheel, trackpad, touch) and can be dragged.
 */
const M = "var(--mint)", B = "var(--fg)", D = "#2a2d2c", P = "#141615";

function MergeArt() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      <g className="tc-merge-a">
        <rect x="30" y="34" width="62" height="82" rx="5" fill={P} stroke={B} strokeWidth="1.5" />
        <path d="M42 54h38M42 64h38M42 74h26" stroke={D} strokeWidth="3" />
        <text x="61" y="100" textAnchor="middle" fill={B} fontSize="10" fontFamily="var(--f-mono)">A.pdf</text>
      </g>
      <g className="tc-merge-b">
        <rect x="148" y="34" width="62" height="82" rx="5" fill={P} stroke={B} strokeWidth="1.5" />
        <path d="M160 54h38M160 64h38M160 74h26" stroke={D} strokeWidth="3" />
        <text x="179" y="100" textAnchor="middle" fill={B} fontSize="10" fontFamily="var(--f-mono)">B.pdf</text>
      </g>
      <g className="tc-merge-out">
        <rect x="94" y="40" width="62" height="82" rx="5" fill={P} stroke={M} strokeWidth="1.8" />
        <rect x="88" y="34" width="62" height="82" rx="5" fill={P} stroke={M} strokeWidth="1.8" />
        <path d="M100 54h38M100 64h38M100 74h26" stroke={M} strokeWidth="3" opacity=".6" />
        <text x="119" y="140" textAnchor="middle" fill={M} fontSize="10" fontFamily="var(--f-mono)">merged.pdf</text>
      </g>
    </svg>
  );
}
function CompressArt() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      <g className="tc-shrink">
        <rect x="40" y="22" width="160" height="110" rx="6" fill="#1b2a2e" />
        <path d="M40 112l44-40 30 28 22-18 64 46v4H40z" fill="#2f4a52" />
        <circle cx="168" cy="50" r="12" fill={M} />
      </g>
      <text x="120" y="156" textAnchor="middle" fill={B} fontSize="12" fontFamily="var(--f-mono)">
        <tspan className="tc-size-a">2.4 MB</tspan>
        <tspan className="tc-size-b" fill={M}>612 KB</tspan>
      </text>
    </svg>
  );
}
function JsonArt() {
  const clean = ["{", '  "name": "Ana",', '  "tags": ["a","b"],', '  "ok": true', "}"];
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true" fontFamily="var(--f-mono)" fontSize="11">
      <text className="tc-json-messy" x="20" y="40" fill={B}>{'{"name":"Ana","tags":["a","b"],"ok":true}'}</text>
      {clean.map((l, k) => (
        <text key={k} className="tc-json-line" style={{ ["--k" as string]: k }} x="40" y={60 + k * 20} fill={k === 0 || k === 4 ? M : B} xmlSpace="preserve">
          {l}
        </text>
      ))}
    </svg>
  );
}
function QrArt() {
  const mods: [number, number][] = [];
  let s = 11;
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    const finder = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9);
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    if (!finder && s % 5 < 2) mods.push([x, y]);
  }
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      <g transform="translate(75 12)">
        {[[0, 0], [60, 0], [0, 60]].map(([x, y], k) => (
          <g key={k} className="tc-qr-f">
            <rect x={x} y={y} width="30" height="30" rx="3" fill="none" stroke={B} strokeWidth="4" />
            <rect x={x + 9} y={y + 9} width="12" height="12" fill={M} />
          </g>
        ))}
        {mods.map(([x, y], k) => (
          <rect key={k} className="tc-qr-m" style={{ ["--k" as string]: (k * 7) % 40 }} x={x * 6} y={y * 6} width="5" height="5" fill={B} />
        ))}
      </g>
    </svg>
  );
}
function TrimArt() {
  const bars = [14, 26, 18, 40, 56, 34, 62, 48, 28, 44, 20, 32, 52, 36, 22, 46, 58, 30, 16, 26];
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      {bars.map((h, k) => (
        <rect key={k} x={22 + k * 10} y={80 - h / 2} width="5" height={h} rx="2.5" fill={k >= 5 && k <= 14 ? M : D} className="tc-wave" style={{ ["--k" as string]: k }} />
      ))}
      <g className="tc-handle-l">
        <rect x="68" y="30" width="3" height="100" fill={B} />
        <rect x="62" y="122" width="15" height="12" rx="3" fill={B} />
      </g>
      <g className="tc-handle-r">
        <rect x="168" y="30" width="3" height="100" fill={B} />
        <rect x="162" y="122" width="15" height="12" rx="3" fill={B} />
      </g>
      <text x="120" y="160" textAnchor="middle" fill={B} fontSize="11" fontFamily="var(--f-mono)">0:12 → 0:31</text>
    </svg>
  );
}
function PasswordArt() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      <rect x="20" y="58" width="200" height="46" rx="8" fill={P} stroke={D} strokeWidth="1.5" />
      <text x="120" y="87" textAnchor="middle" fill={M} fontSize="15" fontFamily="var(--f-mono)" className="tc-pw">
        <tspan className="tc-pw-1">x7#Kq!fR2@vL9m</tspan>
        <tspan className="tc-pw-2">Hp$4wZ8&amp;nT1!cY</tspan>
        <tspan className="tc-pw-3">aQ9%eJ3^bV7*sD</tspan>
      </text>
      <rect x="20" y="118" width="200" height="6" rx="3" fill={D} />
      <rect x="20" y="118" width="200" height="6" rx="3" fill={M} className="tc-strength" />
      <text x="20" y="146" fill={B} fontSize="10" fontFamily="var(--f-mono)">entropy 104 bits</text>
    </svg>
  );
}
function WebpArt() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      <g className="tc-flip">
        <rect x="70" y="26" width="100" height="100" rx="8" fill="#1b2a2e" />
        <path d="M70 106l30-28 22 20 16-12 32 22v18H70z" fill="#2f4a52" />
        <rect x="80" y="36" width="44" height="18" rx="4" fill={B} />
        <text x="102" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0b0b0c" fontFamily="var(--f-mono)" className="tc-badge-a">PNG</text>
        <text x="102" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0b0b0c" fontFamily="var(--f-mono)" className="tc-badge-b">WEBP</text>
      </g>
      <text x="120" y="152" textAnchor="middle" fill={M} fontSize="11" fontFamily="var(--f-mono)">−31% · transparency kept</text>
    </svg>
  );
}
function CountArt() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} className="tc-count-line" style={{ ["--k" as string]: k }} x="24" y={30 + k * 16} width={[180, 160, 190, 120, 150][k]} height="7" rx="3.5" fill={D} />
      ))}
      <text x="24" y="142" fill={M} fontSize="26" fontWeight="600" fontFamily="var(--f-display)" className="tc-count">
        1,248
      </text>
      <text x="104" y="142" fill={B} fontSize="11" fontFamily="var(--f-mono)">words · 5 min read</text>
    </svg>
  );
}

const CARDS = [
  { id: "merge-pdf", name: "Merge PDF", what: "Combine files, in your order", Art: MergeArt },
  { id: "image-compressor", name: "Image Compressor", what: "Real sizes, before and after", Art: CompressArt },
  { id: "json-formatter", name: "JSON Formatter", what: "Pretty, valid, sorted", Art: JsonArt },
  { id: "qr-code-generator", name: "QR Code Generator", what: "Never expires, no watermark", Art: QrArt },
  { id: "categories/audio", name: "Audio Trimmer", what: "Cut the bit you need", Art: TrimArt },
  { id: "password-generator", name: "Password Generator", what: "Crypto-grade randomness", Art: PasswordArt },
  { id: "png-to-webp", name: "PNG to WebP", what: "Smaller, transparency kept", Art: WebpArt },
  { id: "word-counter", name: "Word Counter", what: "Words, reading time, more", Art: CountArt },
];

export function ToolRail() {
  const rail = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = rail.current!;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)), { threshold: 0.3 });
    el.querySelectorAll(".tc").forEach((c) => io.observe(c));
    // drag to scroll (mouse only; touch uses native scrolling)
    let down = false, x0 = 0, s0 = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      x0 = e.clientX;
      s0 = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = s0 - dx;
    };
    const onUp = () => (down = false);
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);
  return (
    <ul className="rail-x" ref={rail} aria-label="Featured tools">
      {CARDS.map(({ id, name, what, Art }, k) => (
        <li key={id} className="tc">
          <Link href={`/${id.startsWith("categories") ? id : `tools/${id}`}`} draggable={false}>
            <span className="tc__bar">
              <span className="mono-label">[ {String(k + 1).padStart(2, "0")} ]</span>
              <span className="tc__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="tc__art">
              <Art />
            </span>
            <span className="tc__name">{name}</span>
            <span className="tc__what">{what}</span>
            <span className="tc__go" aria-hidden="true">
              Open →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

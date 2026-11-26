import React from "react";
import useScrollReveal from "../hooks/useScrollReveal.js";
import "../styles/happyFamilies.css";

/* ── Polaroid data — easy to swap images / captions ────────── */
const polaroids = [
  { id: 1, caption: "Lulu 🤍 with her new mummy 🤍",   bg: "#c8835a", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop" },
  { id: 2, caption: "Adorable Maltipoo baby 🤍💖",       bg: "#a0785a", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop" },
  { id: 3, caption: "My new teddy puppy 🧸🤍",           bg: "#8b5e3c", img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&h=400&fit=crop" },
  { id: 4, caption: "Our new puppies 🧸🧸🤍",            bg: "#d4a76a", img: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400&h=400&fit=crop" },
  { id: 5, caption: "New puppy 🤍😍",                    bg: "#b8956a", img: "https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400&h=400&fit=crop" },
  { id: 6, caption: "Gang of 3 🧸🧸🧸",                  bg: "#6d9b4e", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop" },
  { id: 7, caption: "So happy 🤍🇦🇪",                    bg: "#c49b6a", img: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop" },
  { id: 8, caption: "New pup 🤍💫",                      bg: "#a67c52", img: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&h=400&fit=crop" },
];

/* ── Skyline buildings (variable widths & heights) ─────────── */
const buildings = [
  { w: 18, h: 45 }, { w: 12, h: 72 }, { w: 22, h: 110, r: "4px 4px 0 0" },
  { w: 8, h: 55 }, { w: 14, h: 88 }, { w: 20, h: 65 },
  { w: 10, h: 48 }, { w: 16, h: 95 }, { w: 12, h: 60 },
  { w: 24, h: 130, r: "3px 3px 0 0" }, { w: 10, h: 50 },
  { w: 14, h: 75 }, { w: 18, h: 55 }, { w: 8, h: 38 },
];

export default function HappyFamiliesSection({ onNavigate }) {
  const ref = useScrollReveal();

  return (
    <section className="families-section" id="families">
      {/* ═══ TOP HERO BAND — dark brown with skyline ═══ */}
      <div className="families-hero">
        {/* Sun accent */}
        <div className="families-sun" aria-hidden="true" />

        {/* City skyline silhouette */}
        <div className="families-skyline" aria-hidden="true">
          {buildings.map((b, i) => (
            <div
              key={i}
              className="sky-block"
              style={{
                width: b.w,
                height: b.h,
                borderRadius: b.r || "2px 2px 0 0",
              }}
            />
          ))}
        </div>

        {/* Two-column: Heading + Testimonial */}
        <div className="families-hero-inner container scroll-reveal" ref={ref}>
          {/* Left — heading */}
          <div className="families-hero-left">
            <p className="families-eyebrow">love stories</p>
            <h2 className="families-heading">
              Happy families<br />&amp; puppies
            </h2>
            <p className="families-intro">
              Our puppies have become cherished members of loving families
              across the UAE, GCC, and beyond. Every tail wag tells a story
              of trust, care, and pure joy.
            </p>
          </div>

          {/* Right — testimonial bubble */}
          <div className="families-hero-right">
            <div className="testimonial-bubble">
              <div className="bubble-tail" aria-hidden="true" />
              <div className="quote-mark" aria-hidden="true">"</div>
              <blockquote>
                TeddyPups truly made our dream a reality. From the first
                WhatsApp message to the moment we held our puppy, everything
                was seamless, transparent, and filled with genuine care.
              </blockquote>
              <cite>— Sarah M., Dubai, UAE</cite>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ POLAROID BOARD — warm sand framed container ═══ */}
      <div className="polaroid-board">
        {/* Paw-print accents on the board */}
        <div className="board-paws" aria-hidden="true">
          <span className="board-paw bp-1">🐾</span>
          <span className="board-paw bp-2">🐾</span>
          <span className="board-paw bp-3">🐾</span>
        </div>

        <div className="polaroid-grid container">
          {polaroids.map((p, i) => (
            <div
              key={p.id}
              className={`polaroid-card stagger rot-${(i % 4) + 1}`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                if (onNavigate) onNavigate("families");
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${p.caption} in Happy Families gallery`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  if (onNavigate) onNavigate("families");
                }
              }}
            >
              <div className="polaroid-img-wrap">
                <img
                  src={p.img}
                  alt={p.caption}
                  className="polaroid-img"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.backgroundColor = p.bg;
                  }}
                />
                {/* Fallback paw if no image */}
                <span className="polaroid-paw" aria-hidden="true">🐾</span>
              </div>
              <p className="polaroid-caption">{p.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ BOTTOM CTA — arched door + button ═══ */}
      <div className="families-cta">
        {/* Arched door SVG */}
        <div className="families-door" aria-hidden="true">
          <svg viewBox="0 0 120 160" fill="none" className="door-svg">
            {/* Door frame */}
            <path d="M10 160 V60 Q10 10 60 10 Q110 10 110 60 V160" fill="#6B4226" />
            {/* Door panels */}
            <path d="M18 160 V64 Q18 20 60 20 Q102 20 102 64 V160" fill="#8B5E3C" />
            {/* Center line */}
            <line x1="60" y1="25" x2="60" y2="160" stroke="#5A3822" strokeWidth="2" />
            {/* Handle left */}
            <circle cx="52" cy="100" r="3" fill="#D4A04A" />
            {/* Handle right */}
            <circle cx="68" cy="100" r="3" fill="#D4A04A" />
            {/* Arch detail */}
            <path d="M24 64 Q24 28 60 28 Q96 28 96 64" fill="none" stroke="#5A3822" strokeWidth="1.5" />
          </svg>
        </div>

        <a
          href="#families"
          className="btn-pill filled families-cta-btn"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate("families");
            }
          }}
        >
          See every happy family
        </a>

        {/* Target anchor for single moving mascot */}
        <div id="mascot-anchor-families" className="families-cta-mascot anchor-only" aria-hidden="true" />
      </div>
    </section>
  );
}

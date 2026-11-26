import React, { useState, useEffect, useRef } from "react";
import useScrollReveal from "../hooks/useScrollReveal.js";
import MascotPoodle from "./MascotPoodle.jsx";
import "../styles/hero.css";

// Exact puppy breeds matching the reference in the user's video
const peekPuppies = [
  {
    id: 1,
    breed: "Toy Poodle",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    breed: "Korean Teacup Maltipoo",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    breed: "Korean Teacup Pomeranian",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    isMascot: true,
    breed: "Teddy",
  },
  {
    id: 5,
    breed: "Maltipoo",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    breed: "Cavapoo & Maltipoo",
    image: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 7,
    breed: "Shih Tzu",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=500&q=80",
  },
];

export default function HeroSection({ onNavigate }) {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const mascotRef = useRef(null);

  // Eye tracking for the curly poodle mascot
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [mascotSpeech, setMascotSpeech] = useState(null);

  // Sequential auto-popup (EXCLUDES the mascot index 3)
  const [activePopupIndex, setActivePopupIndex] = useState(2); // Starts on Pomeranian (matching image)
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!mascotRef.current) return;
      const rect = mascotRef.current.getBoundingClientRect();
      const mascotCenterX = rect.left + rect.width / 2;
      const mascotCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - mascotCenterX;
      const dy = e.clientY - mascotCenterY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.hypot(dx, dy);

      // Max eye pupil displacement
      const maxDistance = 4.2;
      const dist = Math.min(maxDistance, distance / 30);

      setPupilOffset({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      });

      // If mouse gets close to mascot, it asks "hm?" (as in video frame 00:07)
      if (distance < 140) {
        setMascotSpeech("hm?");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Mascot speech timer (periodically pops "hm?" just like video frame 00:07)
  useEffect(() => {
    const speechTimer = setInterval(() => {
      setMascotSpeech("hm?");
      const hideTimeout = setTimeout(() => {
        setMascotSpeech(null);
      }, 2400);
      return () => clearTimeout(hideTimeout);
    }, 6500);

    return () => clearInterval(speechTimer);
  }, []);

  // Sequential pop-up cycle for surrounding puppy photos (mascot NEVER pops up)
  useEffect(() => {
    if (hoveredIndex !== null) return;

    // Only indices 0, 1, 2, 4, 5, 6 (mascot at index 3 is strictly omitted)
    const sequence = [2, 1, 4, 5, 0, 6];
    let step = 0;

    const interval = setInterval(() => {
      step = (step + 1) % sequence.length;
      setActivePopupIndex(sequence[step]);
    }, 3200);

    return () => clearInterval(interval);
  }, [hoveredIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-content container scroll-reveal" ref={revealRef}>
        <p className="hero-eyebrow">every puppy is family</p>

        <h1 className="hero-heading">
          Premium teacup<br />puppies in Dubai
        </h1>

        <p className="hero-sub">
          Meet your new best friend in our Dubai showroom, or order a rare
          miniature breed from trusted breeders worldwide.
        </p>

        <div className="hero-btns">
          <a
            href="#puppies"
            className="btn-pill filled"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("puppies");
              }
            }}
          >
            View available puppies
          </a>
          <a
            href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noreferrer"
            className="btn-pill outlined"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>

      {/* ── PEEK THEATER CONTAINER ── */}
      <div className="peek-theater">
        {/* Layer 1: Puppies and Mascot Row */}
        <div className="peek-puppy-row">
          {peekPuppies.map((p, index) => {
            if (p.isMascot) {
              return (
                /* The mascot stays 100% stationary (NEVER pops up on hover or timer) */
                <div
                  key={p.id}
                  className="peek-slot mascot-slot"
                  ref={mascotRef}
                  onMouseEnter={() => setMascotSpeech("hm?")}
                  onMouseLeave={() => setMascotSpeech(null)}
                >
                  <MascotPoodle pupilOffset={pupilOffset} speechBubble={mascotSpeech} />
                </div>
              );
            }

            const isHovered = hoveredIndex === index;
            const isAutoPopped = hoveredIndex === null && activePopupIndex === index;
            const isPopped = isHovered || isAutoPopped;

            return (
              <a
                key={p.id}
                href="#puppies"
                className={`peek-slot puppy-slot ${isPopped ? "popped" : ""}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("puppies");
                  }
                }}
              >
                {/* Speech bubble tag with generous upside clearance */}
                {isPopped && (
                  <div className="speech-bubble">
                    <span className="bubble-text">{p.breed}</span>
                    <div className="bubble-tail" />
                  </div>
                )}

                {/* Arched Photo Window */}
                <div className="arched-frame">
                  <img src={p.image} alt={p.breed} className="arched-img" />
                </div>
              </a>
            );
          })}
        </div>

        {/* Layer 2: The Scalloped Quilted Cloud Wall with Stitches (Front Wall) */}
        <div className="quilted-cloud-wall" aria-hidden="true">
          {/* Target anchor for single moving mascot */}
          <div id="mascot-anchor-hero" className="hero-mascot-anchor anchor-only" aria-hidden="true" />

          {/* Top Scalloped Edge SVG with Stitches */}
          <svg
            className="scallop-svg"
            viewBox="0 0 1440 68"
            preserveAspectRatio="none"
          >
            {/* Scalloped Arc Border */}
            <path
              d="
                M 0 34
                Q 30 2 60 34
                Q 90 2 120 34
                Q 150 2 180 34
                Q 210 2 240 34
                Q 270 2 300 34
                Q 330 2 360 34
                Q 390 2 420 34
                Q 450 2 480 34
                Q 510 2 540 34
                Q 570 2 600 34
                Q 630 2 660 34
                Q 690 2 720 34
                Q 750 2 780 34
                Q 810 2 840 34
                Q 870 2 900 34
                Q 930 2 960 34
                Q 990 2 1020 34
                Q 1050 2 1080 34
                Q 1110 2 1140 34
                Q 1170 2 1200 34
                Q 1230 2 1260 34
                Q 1290 2 1320 34
                Q 1350 2 1380 34
                Q 1410 2 1440 34
                L 1440 68
                L 0 68
                Z
              "
              fill="#F8EED9"
              stroke="#2B160C"
              strokeWidth="2.8"
            />

            {/* Dashed Stitches Running Beneath the Scallop */}
            <path
              d="
                M 0 41
                Q 30 11 60 41
                Q 90 11 120 41
                Q 150 11 180 41
                Q 210 11 240 41
                Q 270 11 300 41
                Q 330 11 360 41
                Q 390 11 420 41
                Q 450 11 480 41
                Q 510 11 540 41
                Q 570 11 600 41
                Q 630 11 660 41
                Q 690 11 720 41
                Q 750 11 780 41
                Q 810 11 840 41
                Q 870 11 900 41
                Q 930 11 960 41
                Q 990 11 1020 41
                Q 1050 11 1080 41
                Q 1110 11 1140 41
                Q 1170 11 1200 41
                Q 1230 11 1260 41
                Q 1290 11 1320 41
                Q 1350 11 1380 41
                Q 1410 11 1440 41
              "
              fill="none"
              stroke="#8A5A35"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Lower Tall Quilted Diamond Field */}
          <div className="quilt-body">
            <div className="quilt-grid-bg" />
          </div>
        </div>
      </div>
    </section>
  );
}

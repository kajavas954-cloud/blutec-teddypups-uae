import React, { useEffect, useRef, useState } from "react";
import "../styles/waysToMeet.css";

// Quadratic Bezier curve points matching the SVG flight path: M 48 215 Q 240 28 432 185
const P0 = { x: 48, y: 215 };
const P1 = { x: 240, y: 28 };
const P2 = { x: 432, y: 185 };

function getBezierPointAndAngle(t) {
  const u = 1 - t;
  const x = u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x;
  const y = u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y;

  // Derivative for tangent direction
  const dx = 2 * u * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * u * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  return { x, y, angle };
}

export default function WaysToMeetSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const [flightProgress, setFlightProgress] = useState(0.35);

  useEffect(() => {
    let rafId = null;

    const updateFlight = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress 0 when section top enters bottom 85% of viewport -> 1 when section bottom leaves top 25%
      const start = vh * 0.85;
      const end = -rect.height * 0.35;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setFlightProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFlight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateFlight();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Keep rocket comfortably along the visible arc between Korea (0.08) and Dubai (0.92)
  const t = 0.08 + flightProgress * 0.84;
  const { x, y, angle } = getBezierPointAndAngle(t);

  return (
    <section className="ways-section" id="ways" ref={sectionRef}>
      <div className="ways-inner">
        <h2 className="ways-heading">
          Two ways to
          <br />
          meet your puppy
        </h2>

        <div className="ways-stage">
          {/* ── Left Column: Puppies in Dubai (Showroom) ── */}
          <div className="ways-col ways-col-left">
            <div className="showroom-scene">
              {/* Subtle Dubai Skyline Line Art */}
              <svg
                className="dubai-skyline-svg"
                viewBox="0 0 420 220"
                fill="none"
                aria-hidden="true"
              >
                {/* Ground line */}
                <line x1="8" y1="212" x2="412" y2="212" stroke="#AE8E66" strokeWidth="2.2" strokeLinecap="round" />
                {/* Left buildings */}
                <rect x="24" y="156" width="26" height="56" stroke="#AE8E66" strokeWidth="1.8" />
                <rect x="58" y="132" width="20" height="80" stroke="#AE8E66" strokeWidth="1.8" />
                {/* Burj Khalifa silhouette */}
                <path
                  d="M222 212 L222 140 L228 140 L228 96 L233 96 L233 52 L236 22 L239 52 L239 96 L244 96 L244 140 L250 140 L250 212"
                  stroke="#AE8E66"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Right skyline buildings */}
                <rect x="266" y="138" width="24" height="74" stroke="#AE8E66" strokeWidth="1.8" />
                <path d="M300 212 L300 120 L314 108 L328 120 L328 212" stroke="#AE8E66" strokeWidth="1.8" />
                <rect x="342" y="152" width="32" height="60" stroke="#AE8E66" strokeWidth="1.8" />
              </svg>

              {/* Showroom Window Frame with Awning & Real Puppy Photo */}
              <div className="showroom-frame-wrap">
                <div className="showroom-awning" aria-hidden="true">
                  <span /><span /><span /><span /><span /><span /><span /><span />
                </div>
                <div className="showroom-photo-box">
                  <img
                    src="https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=500&q=80"
                    alt="Toy poodle puppy in our Dubai showroom"
                    className="showroom-photo"
                    loading="lazy"
                  />
                </div>
                <p className="showroom-caption">In our showroom</p>
              </div>
            </div>

            <div className="ways-copy">
              <p>
                See them play, check their size and coat in person, and take
                your favorite puppy home the very same day from our Dubai
                boutique.
              </p>
              <a
                href="#puppies"
                className="btn-pill filled ways-cta"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("puppies", { where: "Everywhere" });
                  }
                }}
              >
                Puppies in Dubai
              </a>
            </div>
          </div>

          {/* ── Center Wooden Signpost + Curly Poodle Mascot ── */}
          <div className="ways-signpost-col" aria-hidden="true">
            <svg className="signpost-svg" viewBox="0 0 420 340" fill="none">
              {/* Vertical wooden post */}
              <rect
                x="202"
                y="10"
                width="16"
                height="330"
                rx="8"
                fill="#C47E44"
                stroke="#2B160C"
                strokeWidth="2.6"
              />
              <line x1="208" y1="22" x2="208" y2="332" stroke="#D99B62" strokeWidth="2" opacity="0.6" />

              {/* Left pointed wooden sign: Puppies in Dubai */}
              <g
                transform="rotate(-2 210 58)"
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                aria-label="Filter Puppies in Dubai"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate("puppies", { where: "Everywhere" });
                  }
                }}
              >
                <path
                  d="M 206 30 L 34 30 L 10 58 L 34 86 L 206 86 Z"
                  fill="#CA8446"
                  stroke="#2B160C"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <line x1="40" y1="42" x2="196" y2="42" stroke="#DFA368" strokeWidth="1.4" opacity="0.55" />
                <line x1="45" y1="74" x2="196" y2="74" stroke="#A6652E" strokeWidth="1.4" opacity="0.55" />
                <text
                  x="114"
                  y="65"
                  textAnchor="middle"
                  className="signpost-svg-text"
                >
                  Puppies in Dubai
                </text>
              </g>

              {/* Right pointed wooden sign: Imported for you */}
              <g
                transform="rotate(2 210 64)"
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                aria-label="Filter Imported Puppies"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate("puppies", { where: "Imported" });
                  }
                }}
              >
                <path
                  d="M 214 36 L 386 36 L 410 64 L 386 92 L 214 92 Z"
                  fill="#CA8446"
                  stroke="#2B160C"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <line x1="224" y1="48" x2="380" y2="48" stroke="#DFA368" strokeWidth="1.4" opacity="0.55" />
                <line x1="224" y1="80" x2="375" y2="80" stroke="#A6652E" strokeWidth="1.4" opacity="0.55" />
                <text
                  x="306"
                  y="71"
                  textAnchor="middle"
                  className="signpost-svg-text"
                >
                  Imported for you
                </text>
              </g>
            </svg>

            {/* Target anchor for the single moving mascot */}
            <div id="mascot-anchor-ways" className="ways-mascot-anchor" aria-hidden="true" />
          </div>

          {/* ── Right Column: Imported for you (Scroll-Linked Korea -> Dubai Rocket) ── */}
          <div className="ways-col ways-col-right">
            <div className="flight-scene">
              <svg
                className="flight-arc-svg"
                viewBox="0 0 480 250"
                fill="none"
                aria-label="Flight route from Korea to Dubai"
              >
                <defs>
                  <clipPath id="rocket-puppy-clip">
                    <circle cx="14" cy="0" r="16" />
                  </clipPath>
                </defs>

                {/* Dashed Arc from Korea to Dubai */}
                <path
                  d="M 48 215 Q 240 28 432 185"
                  stroke="#9C4318"
                  strokeWidth="2.6"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                />

                {/* Korea Origin Dot & Label */}
                <circle cx="48" cy="215" r="5" fill="#9C4318" />
                <text x="48" y="242" textAnchor="middle" className="flight-city-label">
                  Korea
                </text>

                {/* Dubai Destination Dot & Label */}
                <circle cx="432" cy="185" r="5" fill="#9C4318" />
                <text x="432" y="212" textAnchor="middle" className="flight-city-label">
                  Dubai
                </text>

                {/* Scroll-Linked Airplane / Rocket with Puppy in Window */}
                <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
                  {/* Top Wing / Fin */}
                  <path
                    d="M -6 -16 L 10 -44 L 22 -42 L 10 -15 Z"
                    fill="#9C4318"
                    stroke="#2B160C"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  {/* Bottom Wing / Fin */}
                  <path
                    d="M 4 17 L 18 42 L 4 44 L -8 17 Z"
                    fill="#9C4318"
                    stroke="#2B160C"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  {/* Rear Tail Fin */}
                  <path
                    d="M -42 -4 L -56 -16 L -48 -18 L -34 -10 Z"
                    fill="#9C4318"
                    stroke="#2B160C"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M -42 4 L -56 16 L -48 18 L -34 10 Z"
                    fill="#9C4318"
                    stroke="#2B160C"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  {/* Main White Fuselage */}
                  <path
                    d="M -46 0 C -46 -15, -14 -21, 18 -19 C 38 -17, 50 -8, 52 0 C 50 8, 38 17, 18 19 C -14 21, -46 15, -46 0 Z"
                    fill="#FFFFFF"
                    stroke="#2B160C"
                    strokeWidth="2.8"
                  />
                  {/* Puppy Porthole Window */}
                  <circle
                    cx="14"
                    cy="0"
                    r="16.5"
                    fill="#F8E1B4"
                    stroke="#2B160C"
                    strokeWidth="2.4"
                  />
                  <image
                    href="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=160&q=80"
                    x="-2"
                    y="-16"
                    width="32"
                    height="32"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#rocket-puppy-clip)"
                  />
                </g>
              </svg>
            </div>

            <div className="ways-copy">
              <p>
                Exclusive Korean teacup puppies hand-selected from trusted
                championship breeders and flown safely with a nanny to Dubai.
              </p>
              <a
                href="#puppies"
                className="btn-pill filled ways-cta"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("puppies", { where: "Imported" });
                  }
                }}
              >
                Imported for you
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

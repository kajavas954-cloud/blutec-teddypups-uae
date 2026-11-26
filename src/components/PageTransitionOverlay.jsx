import React from "react";
import "../styles/pageTransitionOverlay.css";

/**
 * PageTransitionOverlay
 * Storybook-illustrated Maltipoo page transition overlay featuring:
 * - Refined, hand-crafted storybook puppy illustration (soft ear curls, head puff,
 *   pom-pom tail, warm golden-caramel fur #E5B26B, cream muzzle/belly shading #F9E4BD,
 *   thin 1.5px warm-brown linework #4A2613, happy curved eyes, soft blush cheeks,
 *   terracotta collar with gold charm, and soft ground shadow).
 * - Warm cream crosshatch/lattice backdrop (#FBF0D4 / #F8E8C4) and top paw accent.
 * - Three warm-brown paw prints trailing behind to the left.
 * - Centered handwritten script caption: "every puppy is family".
 * - Scalloped bottom edge with dashed inner stitch line.
 * - Instant roll-up dismissal (0s exit) when switching pages.
 */
export default function PageTransitionOverlay({ isTransitioning }) {
  return (
    <aside
      className={`page-transition-overlay ${isTransitioning ? "is-active" : ""}`}
      aria-hidden={!isTransitioning}
      role="status"
      aria-live="polite"
    >
      {/* Warm Cream Diagonal Crosshatch / Lattice Pattern */}
      <div className="overlay-lattice-bg" aria-hidden="true" />

      {/* Small Paw Print Near Top Center */}
      <div className="overlay-top-paw" aria-hidden="true">
        <svg viewBox="0 0 32 32" className="top-paw-svg">
          <ellipse cx="16" cy="20" rx="5" ry="3.8" fill="#4A2613" opacity="0.3" />
          <circle cx="10.5" cy="14" r="2" fill="#4A2613" opacity="0.3" />
          <circle cx="14" cy="11.5" r="2" fill="#4A2613" opacity="0.3" />
          <circle cx="18" cy="11.5" r="2" fill="#4A2613" opacity="0.3" />
          <circle cx="21.5" cy="14" r="2" fill="#4A2613" opacity="0.3" />
        </svg>
      </div>

      {/* Center Stage: Storybook Illustration & Handwritten Caption */}
      <div className="overlay-content">
        <div className="overlay-mascot-container">
          {/* Three small warm-brown paw prints trailing behind to the left */}
          <div className="overlay-paw-trail" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="trail-paw-svg p1">
              <ellipse cx="12" cy="15" rx="4.5" ry="3.6" fill="#7A3F1D" />
              <circle cx="7" cy="9.5" r="1.8" fill="#7A3F1D" />
              <circle cx="10.2" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="13.8" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="17" cy="9.5" r="1.8" fill="#7A3F1D" />
            </svg>
            <svg viewBox="0 0 24 24" className="trail-paw-svg p2">
              <ellipse cx="12" cy="15" rx="4.5" ry="3.6" fill="#7A3F1D" />
              <circle cx="7" cy="9.5" r="1.8" fill="#7A3F1D" />
              <circle cx="10.2" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="13.8" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="17" cy="9.5" r="1.8" fill="#7A3F1D" />
            </svg>
            <svg viewBox="0 0 24 24" className="trail-paw-svg p3">
              <ellipse cx="12" cy="15" rx="4.5" ry="3.6" fill="#7A3F1D" />
              <circle cx="7" cy="9.5" r="1.8" fill="#7A3F1D" />
              <circle cx="10.2" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="13.8" cy="7.2" r="1.8" fill="#7A3F1D" />
              <circle cx="17" cy="9.5" r="1.8" fill="#7A3F1D" />
            </svg>
          </div>

          {/* Refined Storybook Maltipoo Puppy */}
          <div className="overlay-puppy-mascot">
            <svg viewBox="0 0 160 150" className="storybook-puppy-svg" aria-label="Storybook Maltipoo Mascot">
              {/* Soft Elliptical Ground Shadow */}
              <ellipse cx="78" cy="133" rx="44" ry="6.5" fill="#4A2613" opacity="0.12" className="ground-shadow" />

              {/* Pom-Pom Tail with gentle wag */}
              <g className="storybook-tail">
                {/* Cloud-like pom-pom puffs */}
                <circle cx="34" cy="80" r="10.5" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                <circle cx="28" cy="75" r="8" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                <circle cx="38" cy="73" r="8" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                <circle cx="33" cy="70" r="7.5" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                {/* Inner cream highlight fluff */}
                <circle cx="33" cy="75" r="6" fill="#F9E4BD" opacity="0.9" />
              </g>

              {/* Hind Paws (Back Layer) */}
              <g className="storybook-hind-legs">
                <rect x="52" y="105" width="11" height="21" rx="5.5" fill="#D99F53" stroke="#4A2613" strokeWidth="1.5" />
                <line x1="57.5" y1="120" x2="57.5" y2="125" stroke="#4A2613" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="93" y="105" width="11" height="21" rx="5.5" fill="#D99F53" stroke="#4A2613" strokeWidth="1.5" />
                <line x1="98.5" y1="120" x2="98.5" y2="125" stroke="#4A2613" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              {/* Main Body */}
              <ellipse cx="78" cy="94" rx="33" ry="24" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />

              {/* Subtle Cream Muzzle/Belly Shading */}
              <path
                d="M 62 90 C 62 108 82 116 94 107 C 88 97 78 85 62 90 Z"
                fill="#F9E4BD"
                opacity="0.92"
              />

              {/* Fore Paws (Front Layer) */}
              <g className="storybook-fore-legs">
                <rect x="65" y="108" width="11" height="21" rx="5.5" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                <line x1="70.5" y1="123" x2="70.5" y2="128" stroke="#4A2613" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="83" y="108" width="11" height="21" rx="5.5" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />
                <line x1="88.5" y1="123" x2="88.5" y2="128" stroke="#4A2613" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              {/* Terracotta Collar with Gold Charm */}
              <path
                d="M 68 76 Q 84 81 98 75"
                fill="none"
                stroke="#C45A30"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="84" cy="83" r="4.5" fill="#F3C85C" stroke="#4A2613" strokeWidth="1.5" />
              <circle cx="84" cy="83" r="2.2" fill="#D99E2A" />

              {/* Head Group: Head Puff, Fluffy Ear Curls, Facial Features */}
              <g className="storybook-head-group">
                {/* Fluffy Ear Curls (Left & Right) */}
                <g className="storybook-ear ear-left">
                  <path
                    d="M 62 42 C 50 42 46 54 48 68 C 50 78 58 84 66 80 C 72 76 74 62 70 50 C 68 44 65 42 62 42 Z"
                    fill="#E5B26B"
                    stroke="#4A2613"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 58 52 C 54 58 54 68 62 72 C 64 68 64 58 60 52 Z"
                    fill="#F9E4BD"
                    opacity="0.88"
                  />
                  {/* Subtle curl detail line */}
                  <path
                    d="M 56 62 Q 62 64 64 58"
                    fill="none"
                    stroke="#4A2613"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>

                <g className="storybook-ear ear-right">
                  <path
                    d="M 106 42 C 118 42 122 54 120 68 C 118 78 110 84 102 80 C 96 76 94 62 98 50 C 100 44 103 42 106 42 Z"
                    fill="#E5B26B"
                    stroke="#4A2613"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 110 52 C 114 58 114 68 106 72 C 104 68 104 58 108 52 Z"
                    fill="#F9E4BD"
                    opacity="0.88"
                  />
                  {/* Subtle curl detail line */}
                  <path
                    d="M 112 62 Q 106 64 104 58"
                    fill="none"
                    stroke="#4A2613"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Head Base */}
                <circle cx="84" cy="51" r="26" fill="#E5B26B" stroke="#4A2613" strokeWidth="1.5" />

                {/* Fluffy Head Puff (Poodle Topknot) */}
                <g className="storybook-head-puff">
                  <path
                    d="M 72 32 C 67 23 77 15 84 17 C 91 13 101 21 96 30 C 100 35 94 41 87 39 C 81 41 73 39 72 32 Z"
                    fill="#E5B26B"
                    stroke="#4A2613"
                    strokeWidth="1.5"
                  />
                  <circle cx="84" cy="24" r="5" fill="#F9E4BD" opacity="0.85" />
                </g>

                {/* Cream Muzzle */}
                <ellipse cx="84" cy="58" rx="12" ry="9" fill="#F9E4BD" stroke="#4A2613" strokeWidth="1.5" />

                {/* Button Nose */}
                <path
                  d="M 81.5 53.5 Q 84 52 86.5 53.5 Q 88 56 84 57.5 Q 80 56 81.5 53.5 Z"
                  fill="#4A2613"
                />
                <circle cx="83.2" cy="54" r="0.8" fill="#FFFFFF" />

                {/* Happy Smiling Mouth */}
                <line x1="84" y1="57.5" x2="84" y2="60.5" stroke="#4A2613" strokeWidth="1.5" strokeLinecap="round" />
                <path
                  d="M 79.5 60.5 Q 84 64 88.5 60.5"
                  fill="none"
                  stroke="#4A2613"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Happy Curved Eyes */}
                <path
                  d="M 72 48 Q 76 43 80 48"
                  fill="none"
                  stroke="#4A2613"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 88 48 Q 92 43 96 48"
                  fill="none"
                  stroke="#4A2613"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Soft Blush Cheeks */}
                <circle cx="70" cy="57" r="4" fill="#F5A18C" opacity="0.55" />
                <circle cx="98" cy="57" r="4" fill="#F5A18C" opacity="0.55" />
              </g>
            </svg>
          </div>
        </div>

        {/* Warm Handwritten Caption */}
        <p className="overlay-caption">every puppy is family</p>
      </div>

      {/* Scalloped Bottom Edge with Dashed Inner Stitch Line */}
      <div className="overlay-scallop-trim" aria-hidden="true">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="scallop-trim-svg">
          {/* Scalloped Quilted Edge Border */}
          <path
            d="M 0 4 Q 24 26 48 4 Q 72 26 96 4 Q 120 26 144 4 Q 168 26 192 4 Q 216 26 240 4 Q 264 26 288 4 Q 312 26 336 4 Q 360 26 384 4 Q 408 26 432 4 Q 456 26 480 4 Q 504 26 528 4 Q 552 26 576 4 Q 600 26 624 4 Q 648 26 672 4 Q 696 26 720 4 Q 744 26 768 4 Q 792 26 816 4 Q 840 26 864 4 Q 888 26 912 4 Q 936 26 960 4 Q 984 26 1008 4 Q 1032 26 1056 4 Q 1080 26 1104 4 Q 1128 26 1152 4 Q 1176 26 1200 4 Q 1224 26 1248 4 Q 1272 26 1296 4 Q 1320 26 1344 4 Q 1368 26 1392 4 Q 1416 26 1440 4 L 1440 0 L 0 0 Z"
            fill="#F8E8C4"
          />
          {/* Dashed Inner Stitch Line */}
          <path
            d="M 0 2 Q 24 19 48 2 Q 72 19 96 2 Q 120 19 144 2 Q 168 19 192 2 Q 216 19 240 2 Q 264 19 288 2 Q 312 19 336 2 Q 360 19 384 2 Q 408 19 432 2 Q 456 19 480 2 Q 504 19 528 2 Q 552 19 576 2 Q 600 19 624 2 Q 648 19 672 2 Q 696 19 720 2 Q 744 19 768 2 Q 792 19 816 2 Q 840 19 864 2 Q 888 19 912 2 Q 936 19 960 2 Q 984 19 1008 2 Q 1032 19 1056 2 Q 1080 19 1104 2 Q 1128 19 1152 2 Q 1176 19 1200 2 Q 1224 19 1248 2 Q 1272 19 1296 2 Q 1320 19 1344 2 Q 1368 19 1392 2 Q 1416 19 1440 2"
            fill="none"
            stroke="#A3542B"
            strokeWidth="1.8"
            strokeDasharray="6 6"
            opacity="0.38"
          />
        </svg>
      </div>
    </aside>
  );
}

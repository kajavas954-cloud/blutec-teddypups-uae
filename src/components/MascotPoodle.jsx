import React from "react";

export default function MascotPoodle({ pupilOffset, speechBubble }) {
  return (
    <div className="curly-mascot-container">
      {/* Speech bubble: "hm?" popping up above topknot */}
      {speechBubble && (
        <div className="mascot-speech-bubble">
          <span className="mascot-bubble-text">{speechBubble}</span>
          <div className="mascot-bubble-tail" />
        </div>
      )}

      <svg viewBox="0 0 140 145" className="mascot-svg-detailed" aria-hidden="true">
        {/* ── 1. OUTER FLUFFY SILHOUETTE (EARS + HEAD) ── */}
        {/* Base curly head/ears outline */}
        <path
          d="
            M 52 32
            C 42 28, 30 36, 26 48
            C 18 50, 10 60, 10 72
            C 8 84, 14 96, 20 102
            C 18 110, 24 120, 34 122
            C 42 124, 50 120, 56 116
            L 84 116
            C 90 120, 98 124, 106 122
            C 116 120, 122 110, 120 102
            C 126 96, 132 84, 130 72
            C 130 60, 122 50, 114 48
            C 110 36, 98 28, 88 32
            Z
          "
          fill="#F2B258"
          stroke="#1F110B"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />

        {/* ── 2. TOPKNOT / HEAD PUFF (Distinct Poodle Cloud Puff) ── */}
        {/* Fluffy cloud curls on top */}
        <path
          d="
            M 52 34
            C 46 28, 48 18, 56 14
            C 62 10, 72 8, 78 12
            C 86 10, 94 18, 92 26
            C 96 32, 90 38, 84 38
            C 76 40, 62 40, 52 34
            Z
          "
          fill="#F2B258"
          stroke="#1F110B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Inner detail arches for the top puff */}
        <path d="M 60 18 Q 70 12 78 18" stroke="#DDA046" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M 68 24 Q 76 18 84 24" stroke="#DDA046" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* ── 3. INNER WARM FACE ── */}
        <ellipse cx="70" cy="74" rx="38" ry="34" fill="#F8C77E" />

        {/* Soft Cheeks Blush */}
        <ellipse cx="36" cy="80" rx="9" ry="7" fill="#F9A49B" opacity="0.9" />
        <ellipse cx="104" cy="80" rx="9" ry="7" fill="#F9A49B" opacity="0.9" />

        {/* ── 4. CREAM MUZZLE ── */}
        <ellipse
          cx="70"
          cy="87"
          rx="21"
          ry="15.5"
          fill="#FDF3DD"
          stroke="#1F110B"
          strokeWidth="2.6"
        />

        {/* Nose (Smooth rounded triangle) */}
        <path
          d="
            M 63 80
            Q 70 76 77 80
            Q 78 86 70 88
            Q 62 86 63 80
            Z
          "
          fill="#1F110B"
        />
        {/* Nose subtle top shine */}
        <ellipse cx="68" cy="79" rx="2" ry="1" fill="#FFFFFF" opacity="0.6" />

        {/* Mouth line & Smile */}
        <path d="M 70 88 L 70 93" stroke="#1F110B" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M 63 93 Q 70 99 77 93"
          stroke="#1F110B"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="#1F110B"
        />
        {/* Cute Pink Tongue */}
        <path
          d="M 66 94 Q 70 100 74 94 Z"
          fill="#E75D6A"
        />

        {/* ── 5. EYES (WITH DUAL WHITE HIGHLIGHT GLINTS) ── */}
        {/* Left Eye */}
        <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
          {/* Main Pupil Oval */}
          <ellipse cx="51" cy="67" rx="8" ry="11" fill="#1F110B" />
          {/* Primary Top-Left Glint */}
          <circle cx="48.5" cy="63.5" r="3.2" fill="#FFFFFF" />
          {/* Secondary Bottom-Right Glint */}
          <circle cx="53.5" cy="71" r="1.8" fill="#FFFFFF" />
        </g>

        {/* Right Eye */}
        <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
          {/* Main Pupil Oval */}
          <ellipse cx="89" cy="67" rx="8" ry="11" fill="#1F110B" />
          {/* Primary Top-Left Glint */}
          <circle cx="86.5" cy="63.5" r="3.2" fill="#FFFFFF" />
          {/* Secondary Bottom-Right Glint */}
          <circle cx="91.5" cy="71" r="1.8" fill="#FFFFFF" />
        </g>

        {/* ── 6. FRONT PAWS RESTING ON SCALLOPED CLOUD WALL ── */}
        {/* Left Paw */}
        <g>
          <ellipse
            cx="44"
            cy="119"
            rx="13.5"
            ry="10.5"
            fill="#F2B258"
            stroke="#1F110B"
            strokeWidth="2.8"
          />
          {/* Paw toe lines */}
          <path d="M 39 116 L 39 123" stroke="#1F110B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 47 116 L 47 123" stroke="#1F110B" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Right Paw */}
        <g>
          <ellipse
            cx="96"
            cy="119"
            rx="13.5"
            ry="10.5"
            fill="#F2B258"
            stroke="#1F110B"
            strokeWidth="2.8"
          />
          {/* Paw toe lines */}
          <path d="M 91 116 L 91 123" stroke="#1F110B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 99 116 L 99 123" stroke="#1F110B" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

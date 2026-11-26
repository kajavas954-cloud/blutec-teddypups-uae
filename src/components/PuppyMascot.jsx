import React from "react";
import "../styles/puppyMascot.css";

/**
 * PuppyMascot
 * Storybook-illustrated golden Maltipoo/Poodle puppy mascot.
 * Supports:
 * - variant: "walking" (trotting with 4 stepping legs) | "sitting" | "peeking"
 * - speechBubble: string (e.g. "ooh, photos!", "?", "hm?", "coming?")
 */
export default function PuppyMascot({
  variant = "sitting",
  speechBubble = null,
  className = "",
  style = {},
  ariaHidden = true,
}) {
  return (
    <div
      className={`puppy-mascot-unit variant-${variant} ${className}`}
      style={style}
      aria-hidden={ariaHidden}
    >
      {/* Speech bubble */}
      {speechBubble && (
        <div className="mascot-speech-bubble" role="status">
          <span className="bubble-text">{speechBubble}</span>
          <div className="bubble-tail" />
        </div>
      )}

      {/* SVG Mascot */}
      <svg
        viewBox="0 0 130 115"
        className="puppy-mascot-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground shadow */}
        <ellipse cx="65" cy="104" rx="38" ry="6.5" fill="#2B160C" opacity="0.12" className="mascot-ground-shadow" />

        {/* Tail */}
        <g className="mascot-tail-group">
          <circle cx="24" cy="66" r="9.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
          <circle cx="21" cy="63" r="4.5" fill="#F4C276" />
        </g>

        {/* Legs / Paws */}
        {variant === "walking" ? (
          <g className="mascot-walking-legs">
            <rect x="36" y="86" width="7.5" height="18" rx="3.5" fill="#D99F53" stroke="#2B160C" strokeWidth="2.2" className="leg leg-b1" />
            <rect x="74" y="86" width="7.5" height="18" rx="3.5" fill="#D99F53" stroke="#2B160C" strokeWidth="2.2" className="leg leg-b2" />
            <rect x="48" y="88" width="7.5" height="18" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" className="leg leg-f1" />
            <rect x="62" y="88" width="7.5" height="18" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" className="leg leg-f2" />
          </g>
        ) : (
          <g className="mascot-sitting-legs">
            <rect x="38" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
            <rect x="49" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
            <rect x="63" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
            <rect x="73" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
          </g>
        )}

        {/* Body */}
        <ellipse cx="56" cy="74" rx="25" ry="18" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />

        {/* Cream belly shading */}
        <path
          d="M 44 72 C 44 86 60 92 70 85 C 65 77 56 68 44 72 Z"
          fill="#FCEAD0"
          opacity="0.9"
        />

        {/* Terracotta collar with gold charm */}
        <path d="M 64 58 Q 76 62 84 56" stroke="#A34325" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="76" cy="64" r="3.6" fill="#E8B458" stroke="#2B160C" strokeWidth="1.4" />

        {/* Fluffy ears */}
        <g className="mascot-ears-group">
          <ellipse cx="57" cy="40" rx="8.5" ry="14" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" className="ear ear-l" />
          <ellipse cx="95" cy="40" rx="8.5" ry="14" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" className="ear ear-r" />
        </g>

        {/* Head Puff / Topknot */}
        <circle cx="76" cy="18" r="9" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        <circle cx="76" cy="16" r="4.5" fill="#F4C276" />

        {/* Head */}
        <circle cx="76" cy="39" r="19.5" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />

        {/* Sparkling eyes */}
        <circle cx="69" cy="35" r="3.2" fill="#2B160C" />
        <circle cx="68" cy="34" r="1.1" fill="#FFFFFF" />
        <circle cx="83" cy="35" r="3.2" fill="#2B160C" />
        <circle cx="82" cy="34" r="1.1" fill="#FFFFFF" />

        {/* Soft blush cheeks */}
        <circle cx="63" cy="42" r="3" fill="#F5A18C" opacity="0.6" />
        <circle cx="89" cy="42" r="3" fill="#F5A18C" opacity="0.6" />

        {/* Cream Muzzle */}
        <ellipse cx="76" cy="44" rx="8.5" ry="6.2" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.8" />
        <ellipse cx="76" cy="41.5" rx="3" ry="2" fill="#2B160C" />
        <path d="M 73.5 45.5 Q 76 48 78.5 45.5" stroke="#2B160C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

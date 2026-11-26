import React, { useEffect, useRef, useState } from "react";
import HeroSection from "../components/HeroSection.jsx";
import MeetPupsSection from "../components/MeetPupsSection.jsx";
import WaysToMeetSection from "../components/WaysToMeetSection.jsx";
import PuppyJourneySection from "../components/PuppyJourneySection.jsx";
import PuppyPassportSection from "../components/PuppyPassportSection.jsx";
import HappyFamiliesSection from "../components/HappyFamiliesSection.jsx";
import FAQSection from "../components/FAQSection.jsx";
import CTASection from "../components/CTASection.jsx";
import Footer from "../components/Footer.jsx";
import PuppyMascot from "../components/PuppyMascot.jsx";
import "../styles/puppyMascot.css";

/**
 * HomePage
 * Full Home page coordinating all sections and hosting the
 * SINGLE CONTINUOUS MOVING GOLDEN PUPPY MASCOT that smoothly
 * glides, trots, and reacts across all sections as the user scrolls.
 */
export default function HomePage({ onNavigate }) {
  const mascotRef = useRef(null);

  // Reactive state for visual presentation
  const [mascotVariant, setMascotVariant] = useState("walking");
  const [speechBubble, setSpeechBubble] = useState(null);

  // State cache ref to prevent duplicate React state dispatches during rAF
  const stateRef = useRef({
    variant: "walking",
    speech: null,
  });

  // Physics & position interpolation reference (60/120fps hardware-accelerated loop)
  const animRef = useRef({
    x: typeof window !== "undefined" ? window.innerWidth * 0.28 : 100,
    y: typeof window !== "undefined" ? 380 : 380,
    facing: 1,
    opacity: 1,
  });

  useEffect(() => {
    let rafId = null;

    // Ordered sequence of anchors from top to bottom of the Home page
    const waypointDefinitions = [
      {
        id: "mascot-anchor-hero",
        offsetX: 0,
        offsetY: -30,
        facing: 1,
        variant: "walking",
        speech: null,
      },
      {
        id: "mascot-anchor-meetpups",
        offsetX: 0,
        offsetY: -30,
        facing: 1,
        variant: "walking",
        speech: null,
      },
      {
        id: "mascot-anchor-ways",
        offsetX: -45,
        offsetY: -25,
        facing: 1,
        variant: "sitting",
        speech: null,
      },
      {
        id: "mascot-anchor-journey",
        offsetX: -25,
        offsetY: 20,
        facing: 1,
        variant: "sitting",
        getSpeech: (el) => (el && el.getAttribute("data-step") === "2" ? "ooh, photos!" : null),
      },
      {
        id: "mascot-anchor-families",
        offsetX: -30,
        offsetY: -15,
        facing: -1,
        variant: "walking",
        speech: "Aww!",
      },
      {
        id: "mascot-anchor-faq",
        offsetX: 15,
        offsetY: 10,
        facing: 1,
        variant: "sitting",
        speech: "?",
      },
      {
        id: "mascot-anchor-cta",
        offsetX: 10,
        offsetY: -20,
        facing: 1,
        variant: "sitting",
        speech: null,
      },
    ];

    // Smooth requestAnimationFrame interpolation loop
    const tick = () => {
      try {
        const anim = animRef.current;
        const vW = window.innerWidth;
        const vH = window.innerHeight;
        const mascotW = vW < 768 ? 90 : vW < 1440 ? 105 : 120;

        // Collect all available anchors with live screen bounding rects
        const resolvedWaypoints = [];
        for (const wp of waypointDefinitions) {
          const el = document.getElementById(wp.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            resolvedWaypoints.push({
              ...wp,
              el,
              screenX: rect.left + wp.offsetX,
              screenY: rect.top + wp.offsetY,
            });
          }
        }

        let targetX = anim.x;
        let targetY = anim.y;
        let targetFacing = anim.facing;
        let targetVariant = "walking";
        let targetSpeech = null;
        let targetOpacity = 1;

        if (resolvedWaypoints.length > 0) {
          // Focus zone on screen where active section content sits comfortably
          const focusY = vH * 0.58;

          if (resolvedWaypoints[0].screenY >= focusY) {
            // At top of page (Hero section)
            const first = resolvedWaypoints[0];
            targetX = first.screenX;
            targetY = first.screenY;
            targetFacing = first.facing;
            targetVariant = first.variant;
            targetSpeech = first.speech;
          } else if (resolvedWaypoints[resolvedWaypoints.length - 1].screenY <= focusY) {
            // At bottom of page (CTA Porch)
            const last = resolvedWaypoints[resolvedWaypoints.length - 1];
            targetX = last.screenX;
            targetY = last.screenY;
            targetFacing = last.facing;
            targetVariant = last.variant;
            targetSpeech = last.speech;
          } else {
            // Find active transition interval between two waypoints
            let activeIdx = 0;
            for (let i = 0; i < resolvedWaypoints.length - 1; i++) {
              if (
                resolvedWaypoints[i].screenY <= focusY &&
                resolvedWaypoints[i + 1].screenY > focusY
              ) {
                activeIdx = i;
                break;
              }
            }

            const wpA = resolvedWaypoints[activeIdx];
            const wpB = resolvedWaypoints[activeIdx + 1];
            const deltaY = wpB.screenY - wpA.screenY;
            const t =
              deltaY > 0 ? Math.max(0, Math.min(1, (focusY - wpA.screenY) / deltaY)) : 0;

            // Continuous position interpolation
            targetX = wpA.screenX + t * (wpB.screenX - wpA.screenX);
            targetY = wpA.screenY + t * (wpB.screenY - wpA.screenY);

            // Facing direction
            targetFacing = t > 0.5 ? wpB.facing : wpA.facing;

            // Trots when transitioning between sections; assumes resting pose near destination
            targetVariant =
              t > 0.12 && t < 0.88 ? "walking" : t > 0.5 ? wpB.variant : wpA.variant;

            // Dynamic speech bubble check
            const speechA =
              typeof wpA.getSpeech === "function" ? wpA.getSpeech(wpA.el) : wpA.speech;
            const speechB =
              typeof wpB.getSpeech === "function" ? wpB.getSpeech(wpB.el) : wpB.speech;
            targetSpeech = t > 0.65 ? speechB : speechA;
          }
        }

        // Footer Detection: smooth fade-out as footer approaches
        const footerEl = document.getElementById("footer");
        if (footerEl) {
          const fRect = footerEl.getBoundingClientRect();
          if (fRect.top < vH) {
            const fadeProgress = (vH - fRect.top) / (vH * 0.45);
            targetOpacity = Math.max(0, 1 - fadeProgress);
          }
        }

        // Clamped target within viewport bounds
        const clampedTargetX = Math.max(12, Math.min(vW - mascotW - 12, targetX));
        const clampedTargetY = Math.max(60, Math.min(vH - mascotW - 12, targetY));

        const dx = clampedTargetX - anim.x;
        const dy = clampedTargetY - anim.y;
        const dist = Math.hypot(dx, dy);
        const lerpRate = dist > 250 ? 0.22 : 0.14;

        // Smooth physics lerp
        anim.x += dx * lerpRate;
        anim.y += dy * lerpRate;
        anim.opacity += (targetOpacity - anim.opacity) * 0.18;

        // Facing direction: flip if moving significantly horizontally
        if (Math.abs(dx) > 1.5) {
          anim.facing = dx > 0 ? 1 : -1;
        } else {
          anim.facing = targetFacing;
        }

        // Apply hardware-accelerated transform directly to DOM
        if (mascotRef.current) {
          mascotRef.current.style.transform = `translate3d(${anim.x.toFixed(1)}px, ${anim.y.toFixed(1)}px, 0) scaleX(${anim.facing})`;
          mascotRef.current.style.opacity = anim.opacity.toFixed(2);
          mascotRef.current.dataset.facing = anim.facing;
        }

        // Dispatch React state updates ONLY when variant or speech actually changes
        if (targetVariant !== stateRef.current.variant) {
          stateRef.current.variant = targetVariant;
          setMascotVariant(targetVariant);
        }
        if (targetSpeech !== stateRef.current.speech) {
          stateRef.current.speech = targetSpeech;
          setSpeechBubble(targetSpeech);
        }
      } catch (err) {
        console.error("Mascot animation tick error:", err);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []); // Run continuously on mount without cancelling on state change!

  return (
    <main className="home-page-container">
      {/* ── Single Continuous Moving Golden Puppy Mascot ── */}
      <div
        ref={mascotRef}
        className="single-moving-mascot-container"
        aria-hidden="true"
      >
        <PuppyMascot variant={mascotVariant} speechBubble={speechBubble} />
      </div>

      <HeroSection onNavigate={onNavigate} />
      <MeetPupsSection onNavigate={onNavigate} />
      <WaysToMeetSection onNavigate={onNavigate} />
      <div className="merged-journey-to-families">
        <PuppyJourneySection onNavigate={onNavigate} />
        <PuppyPassportSection />
        <HappyFamiliesSection onNavigate={onNavigate} />
      </div>
      <FAQSection onNavigate={onNavigate} />
      <CTASection onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </main>
  );
}

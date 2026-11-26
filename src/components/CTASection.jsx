import React, { useEffect, useRef, useState } from "react";
import "../styles/cta.css";

export default function CTASection({ onNavigate }) {
  const sectionRef = useRef(null);
  const porchRef = useRef(null);
  const [doorAngle, setDoorAngle] = useState(0); // 0deg (closed) to -115deg (open)

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      const el = porchRef.current || sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Track progress of the porch moving through the viewport
      // 0 when the top of the porch enters the viewport from bottom
      // 1 when the bottom of the porch leaves the viewport towards top
      const enterThreshold = vh * 0.95;
      const exitThreshold = -rect.height * 0.2;
      const rawProgress = (enterThreshold - rect.top) / (enterThreshold - exitThreshold);
      const progress = Math.max(0, Math.min(1, rawProgress));

      // Delayed door opening:
      // - Keep door closed (0deg) while the user first approaches and admires the porch (0 <= progress <= 0.35)
      // - Smoothly swing open from 0deg to -115deg between progress 0.35 and 0.85
      // - Stays fully open at -115deg beyond 0.85
      // - Closes smoothly back when scrolling up!
      if (progress <= 0.35) {
        setDoorAngle(0);
      } else if (progress >= 0.85) {
        setDoorAngle(-115);
      } else {
        const doorProgress = (progress - 0.35) / (0.85 - 0.35); // 0 to 1
        // Smooth sine ease in-out
        const eased = 0.5 - 0.5 * Math.cos(doorProgress * Math.PI);
        setDoorAngle(eased * -115);
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    handleScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="cta-section" id="contact" ref={sectionRef}>
      <div className="cta-container">
        {/* Centered Typography Header */}
        <div className="cta-header">
          <h2 className="cta-heading">
            Ready to meet your<br />new best friend?
          </h2>
          <p className="cta-subtitle">
            Bring home a healthy, happy teacup or designer puppy with expert
            guidance every step of the way. We help you find the right match and
            ensure a smooth, safe delivery across the UAE.
          </p>
        </div>

        {/* Wooden Porch Facade & Arched Doorway Scene */}
        <div className="porch-scene-wrap" ref={porchRef}>
          {/* Main Wooden Porch Wall (Horizontal planks with soft storybook shading) */}
          <div className="porch-wall">
            <div className="porch-plank plank-1" />
            <div className="porch-plank plank-2" />
            <div className="porch-plank plank-3" />
            <div className="porch-plank plank-4" />
            <div className="porch-plank plank-5" />

            {/* Left Potted Plant with layered organic foliage */}
            <div className="porch-plant plant-left" aria-hidden="true">
              <div className="plant-foliage-wrap">
                <div className="foliage-leaf leaf-back" />
                <div className="foliage-leaf leaf-main" />
                <div className="foliage-leaf leaf-accent" />
              </div>
              <div className="plant-pot">
                <div className="pot-rim" />
              </div>
            </div>

            {/* Right Potted Plant with layered organic foliage */}
            <div className="porch-plant plant-right" aria-hidden="true">
              <div className="plant-foliage-wrap">
                <div className="foliage-leaf leaf-back" />
                <div className="foliage-leaf leaf-main" />
                <div className="foliage-leaf leaf-accent" />
              </div>
              <div className="plant-pot">
                <div className="pot-rim" />
              </div>
            </div>

            {/* Warm Glowing Porch Sconce on Right */}
            <div className="porch-sconce" aria-hidden="true">
              <div className="sconce-mount" />
              <div className="sconce-lamp">
                <div className="sconce-filament" />
              </div>
              <div className="sconce-glow" />
            </div>

            {/* Centered Arched Doorway (Backlit with Soft Golden Halo + Puppy Photo) */}
            <div className="doorway-portal">
              <div className="doorway-backlight" aria-hidden="true" />
              <div className="doorway-frame-bevel">
                <div className="doorway-photo-wrap">
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
                    alt="Cute fluffy puppy waiting at the door"
                    className="doorway-puppy-img"
                    loading="lazy"
                  />
                  <div className="doorway-inner-shadow" aria-hidden="true" />
                </div>
              </div>

              {/* 3D Delayed Scroll-Driven Arched Door Leaf */}
              <div
                className="door-3d-hinge"
                style={{
                  transform: `perspective(1100px) rotateY(${doorAngle}deg)`
                }}
              >
                <div className="door-leaf">
                  <div className="door-wood-grain" aria-hidden="true" />
                  {/* Oval Beveled Door Window */}
                  <div className="door-oval-window">
                    <div className="oval-glass-glint" />
                  </div>
                  {/* Antique Brass Door Handle */}
                  <div className="door-handle">
                    <div className="handle-glint" />
                  </div>
                </div>
              </div>

              {/* Threshold Doormat with stitched border */}
              <div className="porch-doormat">
                <span>welcome home</span>
              </div>
            </div>

            {/* Target anchor for single moving mascot */}
            <div id="mascot-anchor-cta" className="porch-mascot-wrap anchor-only" aria-hidden="true" />
          </div>

          {/* Porch Dark Beveled Base Step */}
          <div className="porch-base-step">
            <div className="base-step-highlight" />
          </div>
        </div>

        {/* ── Actions Row matching reference image ── */}
        <div className="porch-actions-row">
          <a
            href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noreferrer"
            className="porch-btn-whatsapp"
          >
            Enquire on WhatsApp
          </a>
          <a
            href="#contact"
            className="porch-btn-contact"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("contact");
              }
            }}
          >
            Visit &amp; contact
          </a>
        </div>
      </div>
    </section>
  );
}

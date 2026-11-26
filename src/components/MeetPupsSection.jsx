import React, { useState, useEffect, useRef, useCallback } from "react";
import "../styles/meetpups.css";

const puppiesData = [
  {
    id: 1,
    name: "Max",
    details: "Maltipoo, boy, 3 months, with video",
    doorColor: "#9A4621",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80",
    hasVideo: true,
  },
  {
    id: 2,
    name: "Korean Teacup Maltipoo",
    details: "girl, 2 months, with video",
    doorColor: "#3D2418",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=500&q=80",
    hasVideo: true,
  },
  {
    id: 3,
    name: "Korean Teacup Poodle",
    details: "girl, 2 months",
    doorColor: "#CA843F",
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=500&q=80",
    hasVideo: false,
  },
  {
    id: 4,
    name: "Maltipoo & Cavapoo",
    details: "boy, 3 months",
    doorColor: "#A34325",
    image: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=500&q=80",
    hasVideo: false,
  },
  {
    id: 5,
    name: "Toy Poodle",
    details: "boy, 2–3 months, with video",
    doorColor: "#5A331E",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=500&q=80",
    hasVideo: true,
  },
  {
    id: 6,
    name: "Copper",
    details: "Cavapoo, boy, 3 months",
    doorColor: "#9A4621",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=500&q=80",
    hasVideo: true,
  },
  {
    id: 7,
    name: "Korean Teacup Pomeranian",
    details: "girl, 2 months",
    doorColor: "#3D2418",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=500&q=80",
    hasVideo: false,
  },
  {
    id: 8,
    name: "Shih Tzu",
    details: "girl, 2–3 months, with video",
    doorColor: "#CA843F",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=500&q=80",
    hasVideo: true,
  },
];

function InteractiveDoorCard({ puppy, isOpen, onHover, onLeave, onClick, doorRef }) {
  return (
    <div className="door-column" ref={doorRef}>
      {/* Puppy name + details above the door */}
      <div className="door-meta-header">
        <h3 className="door-puppy-name">{puppy.name}</h3>
        <p className="door-puppy-details">{puppy.details}</p>
      </div>

      {/* 3D Interactive Door */}
      <div
        className={`door-unit ${isOpen ? "open" : ""}`}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={onClick}
        tabIndex={0}
        role="button"
        aria-expanded={isOpen}
        aria-label={`Open door for ${puppy.name}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        }}
      >
        {/* Interior revealed behind door */}
        <div className="door-interior">
          <img
            src={puppy.image}
            alt={puppy.name}
            className="door-revealed-photo"
            loading="lazy"
          />
          <div className="door-interior-shadow" />
          {puppy.hasVideo && (
            <span className="door-video-badge">▶ Video</span>
          )}
        </div>

        {/* The door leaf itself */}
        <div
          className="door-leaf"
          style={{ backgroundColor: puppy.doorColor }}
        >
          <div className="door-molding-arch" />
          <div className="door-paw-emblem">🐾</div>
          <div className="door-center-line" />
          <div className="door-brass-knob" />
          <div className="door-available-tag">
            <span>Available</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MeetPupsSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const doorRefs = useRef([]);

  const [translateX, setTranslateX] = useState(0);
  const [centerDoorId, setCenterDoorId] = useState(null);
  const [hoveredDoorId, setHoveredDoorId] = useState(null);
  const [clickedDoorId, setClickedDoorId] = useState(null);
  const [mascotX, setMascotX] = useState(60);

  const updateScroll = useCallback(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const rect = section.getBoundingClientRect();
    const scrollableDistance = section.offsetHeight - window.innerHeight;

    if (scrollableDistance > 0) {
      const scrolledIn = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolledIn / scrollableDistance));
      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setTranslateX(progress * maxTranslate);
    } else {
      setTranslateX(0);
    }

    // Find the door closest to viewport center
    const viewportCenter = window.innerWidth / 2;
    let closestId = null;
    let minDist = Infinity;

    doorRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dRect = el.getBoundingClientRect();
      const doorCenter = dRect.left + dRect.width / 2;
      const dist = Math.abs(doorCenter - viewportCenter);
      if (dist < minDist) {
        minDist = dist;
        closestId = puppiesData[idx].id;
      }
    });

    if (closestId !== null) {
      setCenterDoorId((prev) => {
        if (prev !== closestId) {
          setClickedDoorId(null);
        }
        return closestId;
      });

      // Track walking mascot with active/scrolled door along the ledge
      const closestIdx = puppiesData.findIndex((p) => p.id === closestId);
      const activeEl = doorRefs.current[closestIdx];
      if (activeEl && viewport) {
        const vRect = viewport.getBoundingClientRect();
        const dRect = activeEl.getBoundingClientRect();
        const target = Math.max(
          16,
          Math.min(vRect.width - 110, dRect.left - vRect.left + dRect.width / 2 - 45)
        );
        setMascotX(target);
      }
    }
  }, []);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    const ro = new ResizeObserver(handleScroll);
    if (trackRef.current) ro.observe(trackRef.current);

    updateScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      ro.disconnect();
    };
  }, [updateScroll]);

  // Only ONE door open at a time:
  // hover > click > auto-center
  const activeDoorId = hoveredDoorId ?? clickedDoorId ?? centerDoorId;

  return (
    <section className="meet-pups-section" id="puppies" ref={sectionRef}>
      <div className="meet-pups-sticky">
        {/* Header */}
        <div className="meet-pups-top-bar">
          <div className="meet-pups-heading-group">
            <h2 className="meet-pups-title">Meet the pups</h2>
            <p className="meet-pups-subtitle">
              Real puppies, real photos, looking for their families right now.
            </p>
          </div>
          <a
            href="#puppies"
            className="btn-pill filled meet-pups-cta-btn"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("puppies");
              }
            }}
          >
            See all available puppies
          </a>
        </div>

        {/* Stage with doors */}
        <div className="meet-pups-stage">
          <div className="doors-viewport" ref={viewportRef}>
            <div
              className="doors-track"
              ref={trackRef}
              style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
            >
              {puppiesData.map((puppy, idx) => (
                <InteractiveDoorCard
                  key={puppy.id}
                  puppy={puppy}
                  isOpen={activeDoorId === puppy.id}
                  onHover={() => setHoveredDoorId(puppy.id)}
                  onLeave={() => setHoveredDoorId(null)}
                  onClick={() =>
                    setClickedDoorId((prev) => (prev === puppy.id ? null : puppy.id))
                  }
                  doorRef={(el) => {
                    doorRefs.current[idx] = el;
                  }}
                />
              ))}
            </div>

            {/* Target anchor for the single moving mascot */}
            <div
              id="mascot-anchor-meetpups"
              className="ledge-walking-mascot anchor-only"
              style={{
                transform: `translate3d(${mascotX}px, 0, 0)`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* Floor plank */}
          <div className="wooden-floor-plank" aria-hidden="true">
            <div className="wood-grain-line" />
          </div>
        </div>
      </div>
    </section>
  );
}

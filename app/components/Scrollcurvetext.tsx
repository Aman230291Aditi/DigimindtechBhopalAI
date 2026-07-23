"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * ScrollCurveText
 *
 * A green swoosh shape with text bound to it via SVG <textPath>.
 * On scroll, THREE things animate together, driven by the same
 * 0 -> 1 scroll progress value:
 *   1. The path itself morphs (interpolated between a "curled" start
 *      shape and an "uncurled" end shape) — so the background shape moves.
 *   2. The whole group translates/rotates/scales across the screen.
 *   3. The text's startOffset slides along the (morphing) path.
 */
export default function ScrollCurveText() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(0); // 0 -> 1 across the section

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;

      const total = rect.height - viewportH;
      if (total <= 0) {
        setProgress(rect.top > 0 ? 0 : 1);
        return;
      }

      const scrolled = -rect.top;
      const p = Math.min(Math.max(scrolled / total, 0), 1);
      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ---- Two path states, same number/type of control points so they can
  // be linearly interpolated point-by-point. ----

  // START: tightly curled swoosh (like the reference image)
  const startPoints = useMemo(
    () => [
      [430, 410], [380, 430], [350, 400], [360, 360],
      [372, 312], [460, 300], [500, 340],
      [545, 385], [500, 460], [430, 470],
      [300, 485], [150, 460], [110, 360],
      [70, 260], [160, 150], [290, 120],
      [430, 90], [600, 110], [760, 220],
      [830, 268], [850, 320], [800, 360],
      [750, 400], [650, 360], [620, 300],
    ],
    []
  );

  // END: same point count, uncurled/stretched into a looser ribbon that
  // sweeps further across the canvas — gives a real "shape moves" feel.
  const endPoints = useMemo(
    () => [
      [250, 480], [200, 470], [180, 430], [210, 390],
      [250, 340], [340, 330], [400, 360],
      [460, 400], [440, 470], [370, 500],
      [260, 520], [120, 470], [90, 380],
      [80, 260], [180, 160], [320, 110],
      [480, 80], [650, 100], [800, 180],
      [870, 230], [880, 300], [840, 350],
      [790, 390], [690, 350], [660, 290],
    ],
    []
  );

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const buildPath = (t: number) => {
    const pts = startPoints.map(([sx, sy], i) => {
      const [ex, ey] = endPoints[i];
      return [lerp(sx, ex, t), lerp(sy, ey, t)];
    });

    // Build a smooth cubic-bezier path through interpolated points,
    // matching the original M ... C ... C ... structure.
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i += 3) {
      const c1 = pts[i];
      const c2 = pts[i + 1] ?? pts[i];
      const end = pts[i + 2] ?? pts[i];
      d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${end[0]} ${end[1]}`;
    }
    return d;
  };

  const pathD = buildPath(progress);

  // Text slides along the (morphing) path as well.
  const maxOffset = 90;
  const minOffset = -10;
  const startOffset = maxOffset - progress * (maxOffset - minOffset);

  // Whole-group movement: drifts, rotates and scales across the viewport
  // as the user scrolls, so the shape + text feel like they travel.
  const translateX = progress * 60 - 30; // drift left/right
  const translateY = progress * -40 + 20; // drift up
  const rotate = (1 - progress) * -6 + progress * 3;
  const scale = 0.92 + progress * 0.12;

  return (
    <section
      ref={sectionRef}
      style={{ height: "300vh", position: "relative", background: "#fff" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 900 600"
          width="90%"
          height="90%"
          style={{ maxWidth: 1000 }}
        >
          <g
            style={{
              transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
              transformOrigin: "450px 300px",
              transition: "transform 0.08s linear",
            }}
          >
            <defs>
              <path id="swooshPath" d={pathD} fill="none" />
            </defs>

            {/* Visible swoosh shape — morphs with scroll */}
            <path
              d={pathD}
              fill="none"
              stroke="#c6f135"
              strokeWidth="110"
              strokeLinecap="round"
              opacity={0.3 + progress * 0.7}
              style={{ transition: "d 0.05s linear" }}
            />

            {/* Text riding the same path, offset animates on scroll */}
            <text
              fontSize="42"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
              fill="#111"
            >
              <textPath href="#swooshPath" startOffset={`${startOffset}%`}>
                Welcome to the digimind Technology
              </textPath>
            </text>
          </g>
        </svg>

        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 14,
            color: "#888",
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Scroll {Math.round(progress * 100)}%
        </div>
      </div>
    </section>
  );
}

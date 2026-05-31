"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollLine1() {
  const containerRef = useRef<HTMLDivElement>(null);
  const redPathRef = useRef<SVGPathElement>(null);

  const pathData = "M 20 0 L 20 350 L 50 400 L 50 600 L 20 650 L 20 1000";

  useGSAP(
    () => {
      if (!redPathRef.current) return;

      const path = redPathRef.current;
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 0.5,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[200vh] bg-white flex flex-col px-10"
    >
      {/* SVG Container */}
      <svg
        className="absolute left-0 top-0 h-full w-40 pointer-events-none"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
      >
        {/* Gray Background Track */}
        <path
          d={pathData}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Red Progress Line */}
        <path
          ref={redPathRef}
          d={pathData}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Content to allow scrolling */}
      <div className="ml-24 py-20 max-w-2xl">
        <h2 className="text-3xl font-bold mb-[40vh] text-gray-800">
          Scroll to see the line follow the jog
        </h2>
        <p className="text-gray-500 mb-[40vh]">
          The line is perfectly straight, then indents exactly like your
          drawing.
        </p>
        <p className="text-gray-500 mb-[40vh]">
          The red line tracks the gray path precisely using SVG stroke
          interpolation.
        </p>
        <p className="text-gray-500">End of section.</p>
      </div>
    </section>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollLine() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!lineRef.current || !containerRef.current) return;

    gsap.to(lineRef.current, {
      scaleY: 1,

      scrollTrigger: {
        trigger: containerRef.current,
        scrub: 1.5,
        start: "top center",
        end: "bottom center",
      },
    });
  });

  return (
    <section ref={containerRef} className="relative bg-gray-200 py-20 px-30">
      <div className="absolute left-20 top-10 bottom-20 w-[2px] bg-amber-300" />

      <div
        ref={lineRef}
        className="absolute left-20 top-10 bottom-20 bg-red-600 w-[2px] scale-y-0 origin-top"
        style={{ zIndex: 5 }}
      />

      <div className="max-w-2xl ml-16">
        <h2 className="text-4xl font-bold mb-10 text-slate-900">Scroll Down</h2>
        <div className="space-y-96 text-slate-600">
          <p>The red line to the left will follow your scroll progress.</p>
          <p>It uses GSAP ScrollTrigger with scrub enabled.</p>
          <p>The animation is perfectly synced with the scrollbar.</p>
          <p>Section bottom reached.</p>
        </div>
      </div>
    </section>
  );
}

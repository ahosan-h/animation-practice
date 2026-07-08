"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function LandingPage() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const letters = document.querySelectorAll(".loading-letter");

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to("#loader", {
          opacity: 0,
          duration: 0.8,
          delay: 0.5,
          onComplete: () => setHide(true),
        });
      },
    });

    tl.fromTo(
      letters,
      {
        opacity: 0,
        color: "rgba(255,255,255,.15)",
      },
      {
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
      },
    );

    letters.forEach((letter, i) => {
      tl.to(
        letter,
        {
          color: "#ffffff",
          duration: 0.2,
        },
        i * 0.15,
      );

      tl.to(
        letter,
        {
          color: "rgba(255,255,255,.15)",
          duration: 0.2,
        },
        i * 0.15 + 0.35,
      );
    });
  }, []);

  if (hide) return null;

  return (
    <div
      id="loader"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <h1 className="flex text-[clamp(60px,10vw,120px)] font-black uppercase tracking-tight">
        {"NILOY".split("").map((letter, index) => (
          <span
            key={index}
            className="loading-letter text-white/15 select-none"
          >
            {letter}
          </span>
        ))}
      </h1>
    </div>
  );
}

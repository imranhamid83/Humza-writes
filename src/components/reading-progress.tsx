"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const next = height <= 0 ? 0 : Math.min(100, (window.scrollY / height) * 100);
      setProgress(next);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-30 h-1 bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[color:var(--amber)] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

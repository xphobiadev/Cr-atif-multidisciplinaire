"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Suppress on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const moveDot = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      requestAnimationFrame(animateRing);
    };

    const onLinkEnter = () => {
      dot.classList.add("hover");
      ring.classList.add("hover");
      label.textContent = "";
    };
    const onLinkLeave = () => {
      dot.classList.remove("hover");
      ring.classList.remove("hover", "project-hover");
      label.textContent = "";
    };
    const onProjectEnter = () => {
      dot.classList.add("hover");
      ring.classList.add("project-hover");
      label.textContent = "View →";
    };
    const onProjectLeave = () => {
      dot.classList.remove("hover");
      ring.classList.remove("project-hover");
      label.textContent = "";
    };

    window.addEventListener("mousemove", moveDot);
    animateRing();

    // Use MutationObserver to handle dynamically rendered elements
    const bindHoverEvents = () => {
      document.querySelectorAll("a, button").forEach(el => {
        el.addEventListener("mouseenter", onLinkEnter);
        el.addEventListener("mouseleave", onLinkLeave);
      });
      document.querySelectorAll(".project-card").forEach(el => {
        el.addEventListener("mouseenter", onProjectEnter);
        el.addEventListener("mouseleave", onProjectLeave);
      });
    };

    bindHoverEvents();

    const observer = new MutationObserver(() => bindHoverEvents());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveDot);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor" />
      <div ref={ringRef} className="cursor-follower">
        <span ref={labelRef} className="text-[11px] font-semibold pointer-events-none"></span>
      </div>
    </>
  );
}


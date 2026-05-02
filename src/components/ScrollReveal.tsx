"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children?: React.ReactNode;
}

export default function ScrollReveal({ children }: ScrollRevealProps) {
  useEffect(() => {
    // Animate elements with .reveal class
    const reveals = document.querySelectorAll(".reveal");
    
    reveals.forEach((element) => {
      gsap.fromTo(element, 
        { 
          y: 60, 
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Animate elements with .reveal-left class
    const revealLeft = document.querySelectorAll(".reveal-left");
    
    revealLeft.forEach((element) => {
      gsap.fromTo(element, 
        { 
          x: -60, 
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Animate elements with .reveal-right class
    const revealRight = document.querySelectorAll(".reveal-right");
    
    revealRight.forEach((element) => {
      gsap.fromTo(element, 
        { 
          x: 60, 
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Animate elements with .reveal-scale class
    const revealScale = document.querySelectorAll(".reveal-scale");
    
    revealScale.forEach((element) => {
      gsap.fromTo(element, 
        { 
          scale: 0.8, 
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Parallax effect for elements with .parallax class
    const parallaxElements = document.querySelectorAll(".parallax");
    
    parallaxElements.forEach((element) => {
      gsap.to(element, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return <>{children}</>;
}


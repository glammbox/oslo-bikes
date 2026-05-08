"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function useAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const rafId = requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "bottom 18%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".split-heading").forEach((heading) => {
        gsap.fromTo(
          heading,
          { yPercent: 18, opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      gsap.to(".hero-media img", {
        scale: 1.08,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".race-stripes", {
        xPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".goo-group",
        { scale: 0.78, transformOrigin: "50% 50%" },
        {
          scale: 1.2,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: ".liquid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.to(".blob-a", {
        x: -210,
        y: -70,
        scaleX: 1.9,
        ease: "none",
        scrollTrigger: {
          trigger: ".liquid",
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      });

      gsap.to(".blob-b", {
        x: 220,
        y: 80,
        scaleY: 0.45,
        scaleX: 2.3,
        ease: "none",
        scrollTrigger: {
          trigger: ".liquid",
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".race-line",
        { strokeDasharray: 980, strokeDashoffset: 980 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".liquid",
            start: "top 75%",
            end: "bottom 25%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".bike-image .bike-sketch").forEach((bike) => {
        gsap.fromTo(
          bike,
          { xPercent: -4, opacity: 0.55 },
          {
            xPercent: 4,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: bike.closest(".bike-section") || bike,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}
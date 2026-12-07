"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { ROUTES } from "@/lib/routes";
import styles from "./Hero.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(() => {
    if (!heroRef.current || !textRef.current || !imageRef.current || !wrapperRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Image expands
      tl.to(wrapperRef.current, {
        scale: 1.05,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        ease: "none",
      }, 0);

      // Text compresses/fades slightly
      tl.to(textRef.current, {
        y: 100,
        opacity: 0.5,
        scale: 0.95,
        transformOrigin: "left center",
        ease: "none",
      }, 0);

      // Parallax effect on the image itself
      tl.to(imageRef.current, {
        y: 50,
        ease: "none",
      }, 0);
    });
  }, { scope: heroRef });

  return (
    <section ref={heroRef} className={styles.heroSection} id="home">
      <div className={clsx("container", styles.heroContainer)}>
        
        {/* Left: Typography */}
        <div ref={textRef} className={styles.textContent}>
          <div className={styles.label}>
            <span className={styles.signalDot} />
            HIRE / CONNECT / GROW
          </div>
          
          <h1 className={clsx(styles.headline, "font-editorial")}>
            <span>THE RIGHT</span>
            <span>OPPORTUNITY</span>
            <span>SHOULDN&apos;T BE</span>
            <span>HARD TO FIND.</span>
          </h1>
          
          <p className={styles.description}>
            HireFlow brings candidates, opportunities and recruiting teams into one intelligent flow — helping every side move from signal to opportunity with greater clarity.
          </p>
          
          <div className={styles.actions}>
            <Link
              href={ROUTES.OPPORTUNITIES}
              className={styles.primaryBtn}
              onClick={(e) => {
                if (lenis) {
                  e.preventDefault();
                  lenis.scrollTo(ROUTES.OPPORTUNITIES, { duration: 1.2 });
                }
              }}
            >
              Find Your Next Move
            </Link>
            <Link
              href={ROUTES.HOW_IT_WORKS}
              className={styles.secondaryBtn}
              onClick={(e) => {
                if (lenis) {
                  e.preventDefault();
                  lenis.scrollTo(ROUTES.HOW_IT_WORKS, { duration: 1.2 });
                }
              }}
            >
              See How It Works
            </Link>
          </div>
        </div>

        {/* Right: Image */}
        <div ref={wrapperRef} className={styles.imageWrapper}>
          <div className={styles.imageOverlay} />
          <Image 
            ref={imageRef}
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop"
            alt="Professional recruiter conversation"
            fill
            priority
            className={styles.heroImage}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
      
      {/* Signal Line passing to the next section */}
      <div className={styles.signalLineContainer} />
    </section>
  );
}

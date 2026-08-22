"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import styles from "./HumanMoment.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function HumanMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current || !imageContainerRef.current || !imageWrapperRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Text Reveal
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        duration: 1.5,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 50%",
          scrub: 1,
        },
      }
    );

    // Image Clip Path Reveal
    gsap.fromTo(
      imageContainerRef.current,
      { clipPath: "inset(20% 10% 20% 10%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: "top 90%",
          end: "bottom 0%",
          scrub: 1,
        },
      }
    );

    // Image Parallax on the wrapper div
    gsap.to(imageWrapperRef.current, {
      y: "10%",
      ease: "none",
      scrollTrigger: {
        trigger: imageContainerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <p ref={textRef} className={styles.statement}>
        Finding work is easy.
        <span className={styles.highlight}>Finding the right opportunity is different.</span>
      </p>

      <div ref={imageContainerRef} className={styles.imageContainer}>
        <div ref={imageWrapperRef} className={styles.imageWrapper}>
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
            alt="Colleagues collaborating"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
      </div>
    </section>
  );
}

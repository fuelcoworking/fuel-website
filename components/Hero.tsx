"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Typed from "typed.js";

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: ["workspace", "office", "studio", "community", "hub"],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 2200,
      loop: true,
      showCursor: true,
      cursorChar: "_",
      smartBackspace: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="relative h-[76vh] min-h-[520px] md:h-[80vh] md:min-h-[600px] lg:min-h-[680px]">
      <Image
        src="/images/hero.jpg"
        alt="FUEL coworking open-plan workspace in downtown Spokane"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-[center_55%]"
      />
      <div className="absolute inset-0 bg-black/25" aria-hidden />

      <div className="absolute inset-0 z-10 mx-auto flex h-full max-w-site flex-col justify-between px-6 pb-8 pt-20 lg:px-10 lg:pb-10 xl:px-12">
        <h1 className="max-w-3xl font-display text-[clamp(2.75rem,8vw,6.75rem)] font-normal lowercase leading-[1.1] tracking-normal text-white">
          <span className="sr-only">
            Your coworking space in downtown Spokane for startups and entrepreneurs
          </span>
          <span className="block" aria-hidden>
            Your{" "}
            <span ref={typedRef} className="text-primary [&_.typed-cursor]:text-white" />
          </span>
          <span className="block" aria-hidden>in spokane</span>
        </h1>

        <Link
          href="/free-day"
          className="font-body w-fit rounded-full bg-white px-6 py-3 text-[15px] font-bold text-dark transition-opacity hover:opacity-90"
        >
          Try a free day
        </Link>
      </div>
    </section>
  );
}

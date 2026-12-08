"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SparkleIcon from "../svgFiles/SparkleIcon";

const EDITIONS = [
    {
        editionName: "9th Edition • 2026",
        title: "Innovate. Build. Inspire.",
        description:
            "48 hours of non-stop shipping with 500+ hackers, live mentor office hours, and hardware prototypes on campus.",
        image: "/assets/Gallery/demo.jpg",
    },
    {
        editionName: "8th Edition • 2025",
        title: "Think Beyond Limits.",
        description:
            "Cross-domain teams tackled AI, Web3, and sustainability challenges with nationwide finalists pitching to industry juries.",
        image: "",
    },
    {
        editionName: "7th Edition • 2024",
        title: "Where Ideas Come Alive.",
        description:
            "A landmark offline return packed with midnight coding sprints, workshops, and community-driven developer demos.",
        image: "",
    },
];

const PastTimelineSec = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [visible, setVisible] = useState<number[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const idx = Number((entry.target as HTMLElement).dataset.index);
                    setVisible((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
                });
            },
            { threshold: 0.25 }
        );

        itemRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        const tween = gsap.fromTo(
            fillRef.current,
            { scaleY: 0 },
            {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                    end: "bottom 65%",
                    scrub: true,
                },
            }
        );

        return () => {
            observer.disconnect();
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, []);

    return (
        <section
            id="past-timeline"
            className="relative bg-primary-dark text-primary-light overflow-hidden"
        >
            {/* Header & Outer Edge Sparkles */}
            <SparkleIcon className="size-4 sm:size-6 text-secondary absolute top-10 right-8 sm:top-14 sm:right-14 rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3.5 text-primary-light/70 absolute top-24 right-28 -rotate-15 pointer-events-none" />
            <SparkleIcon className="size-3.5 sm:size-5 text-primary-light/60 absolute top-8 left-6 sm:left-12 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-7 text-secondary/75 absolute top-36 right-1/4 rotate-25 pointer-events-none" />

            {/* Mid-Section Sparkles */}
            <SparkleIcon className="size-4 sm:size-5 text-secondary/85 absolute top-[28%] left-4 sm:left-10 rotate-18 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary-light/50 absolute top-[34%] right-8 -rotate-20 pointer-events-none" />
            <SparkleIcon className="hidden lg:block size-6 text-primary-light/65 absolute top-[46%] left-16 -rotate-6 pointer-events-none" />
            <SparkleIcon className="size-3.5 sm:size-5 text-secondary absolute top-[54%] right-5 sm:right-12 rotate-30 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-4 text-primary-light/75 absolute top-[62%] left-[46%] -rotate-18 pointer-events-none" />
            <SparkleIcon className="size-4 sm:size-6 text-secondary/70 absolute top-[72%] left-6 sm:left-14 rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3.5 text-primary-light/55 absolute top-[78%] right-16 -rotate-12 pointer-events-none" />

            {/* Bottom & Footer Sparkles */}
            <SparkleIcon className="size-4 sm:size-5 text-primary-light/65 absolute bottom-20 left-8 sm:left-12 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-6 text-secondary absolute bottom-14 right-10 sm:right-20 rotate-20 pointer-events-none" />
            <SparkleIcon className="size-3.5 text-secondary/80 absolute bottom-8 left-1/3 rotate-15 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-4 text-primary-light/60 absolute bottom-10 right-1/3 -rotate-25 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                <div className="relative border-b border-primary-light/15 px-6 py-12 md:px-10 md:py-16 lg:px-16 lg:py-20">
                    <SparkleIcon className="hidden sm:block size-4 text-secondary/80 absolute bottom-6 right-10 rotate-45 pointer-events-none" />
                    <div className="max-w-2xl space-y-4">
                        <span className="inline-block rounded-full border border-secondary/50 bg-primary px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-secondary">
                            Timeline
                        </span>
                        <div className="space-y-3">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                                The Journey So Far
                            </h2>
                            <p className="font-sans text-sm sm:text-base md:text-lg text-primary-light/70 leading-relaxed">
                                Nine editions of late-night commits, mentorship, and builders shipping real products at NMIT Bengaluru.
                            </p>
                        </div>
                    </div>
                </div>

                <div ref={sectionRef} className="relative border-primary-light/15 px-6 py-14 md:px-10 md:py-20">
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-primary-light/15" />
                    <div
                        ref={fillRef}
                        className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 origin-top bg-secondary"
                    />

                    {/* Inner Timeline Sparkles */}
                    <SparkleIcon className="hidden md:block size-5 text-secondary/80 absolute top-12 left-[22%] -rotate-12 pointer-events-none" />
                    <SparkleIcon className="hidden md:block size-3.5 text-primary-light/60 absolute top-[38%] right-[20%] rotate-22 pointer-events-none" />
                    <SparkleIcon className="hidden md:block size-5 text-primary-light/70 absolute bottom-24 left-[26%] rotate-15 pointer-events-none" />
                    <SparkleIcon className="hidden md:block size-4 text-secondary absolute bottom-12 right-[24%] -rotate-18 pointer-events-none" />

                    <div className="space-y-16 md:space-y-24">
                        {EDITIONS.map((item, idx) => {
                            const isEven = idx % 2 === 0;
                            const isShown = visible.includes(idx);

                            return (
                                <div
                                    key={item.editionName}
                                    ref={(el) => {
                                        itemRefs.current[idx] = el;
                                    }}
                                    data-index={idx}
                                    className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
                                >
                                    <span
                                        className={`hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-secondary z-10 transition-all duration-500 ease-out ${
                                            isShown
                                                ? "scale-125 bg-secondary shadow-[0_0_14px_#FFB458]"
                                                : "scale-90 bg-primary-dark"
                                        }`}
                                    />

                                    <div
                                        className={`space-y-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                            isEven ? "md:text-right md:pr-6" : "md:order-2 md:text-left md:pl-6"
                                        } ${
                                            isShown
                                                ? "opacity-100 translate-x-0"
                                                : `opacity-0 ${isEven ? "md:-translate-x-12" : "md:translate-x-12"}`
                                        }`}
                                    >
                                        <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-secondary">
                                            {`${item.editionName}`}
                                        </p>
                                        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p
                                            className={`font-sans text-sm sm:text-base text-primary-light/70 leading-relaxed max-w-md ${
                                                isEven ? "md:ml-auto" : ""
                                            }`}
                                        >
                                            {item.description}
                                        </p>
                                    </div>

                                    <div
                                        className={`transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                            isEven ? "md:pl-6" : "md:order-1 md:pr-6"
                                        } ${
                                            isShown
                                                ? "opacity-100 translate-x-0"
                                                : `opacity-0 ${isEven ? "md:translate-x-12" : "md:-translate-x-12"}`
                                        }`}
                                    >
                                        <div className="relative aspect-4/3 rounded-2xl border-2 border-primary-light/20 bg-primary overflow-hidden shadow-[6px_6px_0px_#3B146B] transition-transform duration-300 hover:-translate-y-1">
                                            {item.image ? (
                                                <Image
                                                    src={item.image}
                                                    alt={`${item.editionName} — ${item.title}`}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 45vw"
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="relative h-full w-full flex flex-col items-center justify-center gap-2 p-6 text-center select-none">
                                                    <span className="text-3xl sm:text-4xl font-black tracking-tight text-secondary">
                                                        {item.editionName}
                                                    </span>
                                                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary-light/50">
                                                        EDITION IMAGE
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="relative flex justify-center items-center gap-3 text-secondary h-20 md:h-26">
                    <span>The journey continues...</span>
                </div>
            </div>
        </section>
    );
};

export default PastTimelineSec;
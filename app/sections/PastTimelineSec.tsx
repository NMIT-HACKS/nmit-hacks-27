"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SparkleIcon from "../svgFiles/SparkleIcon";
import TopRightArrowIcon from "../svgFiles/TopRightArrowIcon";
import ThemeImage from "../components/ThemeImage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITIONS = [
    {
        editionName: "9th Edition • 2026",
        title: "Forge the Unthinkable",
        description:
            "With 7,100+ registrations, cutting-edge tech sessions on Gemini and GitHub Copilot, and unexpected midnight surprises, the 9th edition made its mark.",
        image: "/assets/gallery/2026/logo.webp",
        overviewUrl: "https://nmithacks26.devfolio.co/overview",
        projectsUrl: "https://nmithacks26.devfolio.co/projects",
    },
    {
        editionName: "8th Edition • 2025",
        title: "Code, Connect, Create: The Hub of Ideas",
        description:
            "Teamed up with Major League Hacking (MLH) to expand the tech experience, pulling in 5,800+ registrations and 3,600+ idea submissions.",
        image: "/assets/gallery/2025/logo.webp",
        overviewUrl: "https://nmithacks25.devfolio.co/overview",
        projectsUrl: "https://nmithacks25.devfolio.co/projects",
    },
    {
        editionName: "7th Edition • 2024",
        title: "India's Hottest Hackathon",
        description:
            "Built its entire identity around a super-volcano narrative, turning the edition's promo into something hard to forget.",
        image: "/assets/gallery/2024/logo.webp",
        overviewUrl: "https://nmithacks24.devfolio.co/overview",
        projectsUrl: "https://nmithacks24.devfolio.co/projects",
    },
];

const PastTimelineSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const section = sectionRef.current;
        const timeline = timelineRef.current;
        if (!section || !timeline) return;

        gsap.fromTo(
            ".past-intro",
            { autoAlpha: 0, y: 30 },
            {
                autoAlpha: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.6,
                ease: "power4.out",
                clearProps: "transform",
                scrollTrigger: { trigger: section, start: "top 85%", once: true },
            }
        );

        gsap.fromTo(
            ".past-sparkle",
            { autoAlpha: 0, scale: 0 },
            {
                autoAlpha: 1,
                scale: 1,
                duration: 0.5,
                ease: "back.out(2)",
                clearProps: "transform",
                scrollTrigger: { trigger: section, start: "top 85%", once: true },
            }
        );

        const items = gsap.utils.toArray<HTMLElement>(".past-item", timeline);
        items.forEach((item, idx) => {
            const isEven = idx % 2 === 0;
            const textX = isEven ? -48 : 48;
            const imageX = isEven ? 48 : -48;

            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: { trigger: item, start: "top 80%", once: true },
            });

            tl.fromTo(
                item.querySelector(".past-dot"),
                { autoAlpha: 0, scale: 0.5 },
                { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }
            )
                .fromTo(
                    item.querySelector(".past-text"),
                    { autoAlpha: 0, x: textX },
                    { autoAlpha: 1, x: 0, duration: 0.8, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    item.querySelector(".past-image"),
                    { autoAlpha: 0, x: imageX, scale: 0.96 },
                    { autoAlpha: 1, x: 0, scale: 1, duration: 0.8, clearProps: "transform" },
                    "-=0.6"
                );
        });

        gsap.fromTo(
            fillRef.current,
            { scaleY: 0 },
            {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: timeline,
                    start: "top 65%",
                    end: "bottom 65%",
                    scrub: true,
                },
            }
        );

        ScrollTrigger.refresh();
    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            id="past-timeline"
            className="relative bg-primary-dark text-primary-light overflow-hidden"
        >
            <SparkleIcon className="past-sparkle size-4 sm:size-6 text-secondary absolute top-10 right-8 sm:top-14 sm:right-14 rotate-12 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden sm:block size-3.5 text-primary-light/70 absolute top-24 right-28 -rotate-15 pointer-events-none" />
            <SparkleIcon className="past-sparkle size-3.5 sm:size-5 text-primary-light/60 absolute top-8 left-6 sm:left-12 -rotate-12 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden md:block size-7 text-secondary/75 absolute top-36 right-1/4 rotate-25 pointer-events-none" />

            <SparkleIcon className="past-sparkle size-4 sm:size-5 text-secondary/85 absolute top-[28%] left-4 sm:left-10 rotate-18 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden sm:block size-3 text-primary-light/50 absolute top-[34%] right-8 -rotate-20 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden lg:block size-6 text-primary-light/65 absolute top-[46%] left-16 -rotate-6 pointer-events-none" />
            <SparkleIcon className="past-sparkle size-3.5 sm:size-5 text-secondary absolute top-[54%] right-5 sm:right-12 rotate-30 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden md:block size-4 text-primary-light/75 absolute top-[62%] left-[46%] -rotate-18 pointer-events-none" />
            <SparkleIcon className="past-sparkle size-4 sm:size-6 text-secondary/70 absolute top-[72%] left-6 sm:left-14 rotate-12 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden sm:block size-3.5 text-primary-light/55 absolute top-[78%] right-16 -rotate-12 pointer-events-none" />

            <SparkleIcon className="past-sparkle size-4 sm:size-5 text-primary-light/65 absolute bottom-20 left-8 sm:left-12 -rotate-12 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden sm:block size-6 text-secondary absolute bottom-14 right-10 sm:right-20 rotate-20 pointer-events-none" />
            <SparkleIcon className="past-sparkle size-3.5 text-secondary/80 absolute bottom-8 left-1/3 rotate-15 pointer-events-none" />
            <SparkleIcon className="past-sparkle hidden md:block size-4 text-primary-light/60 absolute bottom-10 right-1/3 -rotate-25 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                <div className="relative border-b border-primary-light/15 px-6 py-12 md:px-10 md:py-16 lg:px-16 lg:py-20">
                    <SparkleIcon className="past-sparkle hidden sm:block size-4 text-secondary/80 absolute bottom-6 right-10 rotate-45 pointer-events-none" />
                    <div className="max-w-2xl space-y-4">
                        <span className="past-intro inline-block rounded-full border border-secondary/50 bg-primary px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-secondary">
                            Timeline
                        </span>
                        <div className="space-y-3">
                            <h2 className="past-intro text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                                The Journey So Far
                            </h2>
                            <p className="past-intro font-sans text-sm sm:text-base md:text-lg text-primary-light/70 leading-relaxed">
                                Nine editions of late-night commits, mentorship, and builders shipping real products at NMIT Bengaluru.
                            </p>
                        </div>
                    </div>
                </div>

                <div ref={timelineRef} className="relative border-primary-light/15 px-6 py-14 md:px-10 md:py-20">
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-primary-light/15" />
                    <div
                        ref={fillRef}
                        className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 origin-top bg-secondary"
                    />

                    <SparkleIcon className="past-sparkle hidden md:block size-5 text-secondary/80 absolute top-12 left-[22%] -rotate-12 pointer-events-none" />
                    <SparkleIcon className="past-sparkle hidden md:block size-3.5 text-primary-light/60 absolute top-[38%] right-[20%] rotate-22 pointer-events-none" />
                    <SparkleIcon className="past-sparkle hidden md:block size-5 text-primary-light/70 absolute bottom-24 left-[26%] rotate-15 pointer-events-none" />
                    <SparkleIcon className="past-sparkle hidden md:block size-4 text-secondary absolute bottom-12 right-[24%] -rotate-18 pointer-events-none" />

                    <div className="space-y-16 md:space-y-24">
                        {EDITIONS.map((item, idx) => {
                            const isEven = idx % 2 === 0;

                            return (
                                <div
                                    key={item.editionName}
                                    data-index={idx}
                                    className="past-item relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
                                >
                                    <span className="past-dot hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-secondary bg-secondary z-10 shadow-[0_0_14px_#FFB458]" />

                                    <div
                                        className={`past-text space-y-3 ${isEven ? "md:text-right md:pr-6" : "md:order-2 md:text-left md:pl-6"
                                            }`}
                                    >
                                        <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-secondary">
                                            {item.editionName}
                                        </p>
                                        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p
                                            className={`font-sans text-sm sm:text-base text-primary-light/70 leading-relaxed max-w-md ${isEven ? "md:ml-auto" : ""
                                                }`}
                                        >
                                            {item.description}
                                        </p>
                                        <div
                                            className={`flex flex-wrap items-center gap-3 pt-2 ${isEven ? "md:justify-end" : "md:justify-start"
                                                }`}
                                        >
                                            <a
                                                href={item.overviewUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full border-2 border-secondary bg-secondary px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-dark transition-transform duration-200 hover:-translate-y-0.5"
                                            >
                                                <span>Overview</span>
                                                <TopRightArrowIcon />
                                            </a>
                                            <a
                                                href={item.projectsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full border-2 border-secondary/60 px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-light transition-colors duration-200 hover:border-secondary hover:bg-secondary/10"
                                            >
                                                <span>Projects</span>
                                                <TopRightArrowIcon />
                                            </a>
                                        </div>
                                    </div>

                                    <div
                                        className={`past-image ${isEven ? "md:pl-6" : "md:order-1 md:pr-6"
                                            }`}
                                    >
                                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                                            <div className="relative h-full w-full transform-gpu transition-transform duration-300 ease-out hover:-translate-y-1">
                                                {item.image ? (
                                                    <ThemeImage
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
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="relative flex justify-center items-center gap-3 text-secondary h-20 md:h-26" />
            </div>
        </section>
    );
};

export default PastTimelineSec;
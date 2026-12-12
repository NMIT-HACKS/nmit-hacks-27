"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SparkleIcon from "../svgFiles/SparkleIcon";
import ArrowLeftIcon from "../svgFiles/ArrowLeftIcon";
import ArrowRightIcon from "../svgFiles/ArrowRightIcon";

const EDITIONS = ["9TH '26", "8TH '25", "7TH '24"];

const PHOTOS = [
    { id: "01", edition: "9TH '26", url: "/assets/gallery/2026/1.webp" },
    { id: "02", edition: "9TH '26", url: "/assets/gallery/2026/2.webp" },
    { id: "03", edition: "9TH '26", url: "/assets/gallery/2026/3.webp" },
    { id: "04", edition: "9TH '26", url: "/assets/gallery/2026/4.webp" },

    { id: "06", edition: "8TH '25", url: "/assets/gallery/2025/1.webp" },
    { id: "07", edition: "8TH '25", url: "/assets/gallery/2025/2.webp" },
    { id: "08", edition: "8TH '25", url: "/assets/gallery/2025/3.webp" },
    { id: "09", edition: "8TH '25", url: "/assets/gallery/2025/4.webp" },

    { id: "11", edition: "7TH '24", url: "/assets/gallery/2024/1.webp" },
    { id: "12", edition: "7TH '24", url: "/assets/gallery/2024/2.webp" },
    { id: "13", edition: "7TH '24", url: "/assets/gallery/2024/3.webp" },
    { id: "14", edition: "7TH '24", url: "/assets/gallery/2024/4.webp" },
];

const GallerySec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);
    const [showAll, setShowAll] = useState(false);

    const current = PHOTOS[active];
    const edition = current.edition;
    const thumbs = PHOTOS.filter((p) => p.edition === edition);
    const filtered = thumbs;

    const selectEdition = (next: string) => {
        setActive(PHOTOS.findIndex((p) => p.edition === next));
    };

    const step = (dir: number) => {
        setActive((prev) => (prev + dir + PHOTOS.length) % PHOTOS.length);
    };

    useLayoutEffect(() => {
        if (!sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    once: true,
                },
            });

            tl.fromTo(
                ".gallery-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8, clearProps: "transform" }
            )
                .fromTo(
                    ".gallery-edition-btn",
                    { autoAlpha: 0, y: -16 },
                    { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, clearProps: "transform" },
                    "-=0.5"
                )
                .fromTo(
                    ".gallery-sparkle",
                    { autoAlpha: 0, scale: 0, rotation: -40 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        rotation: 0,
                        stagger: { each: 0.06, from: "random" },
                        duration: 0.5,
                        ease: "back.out(2)",
                        clearProps: "transform",
                    },
                    "-=0.6"
                )
                .fromTo(
                    ".gallery-main",
                    { autoAlpha: 0, y: 50, scale: 0.96 },
                    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, clearProps: "transform" },
                    "-=0.4"
                )
                .fromTo(
                    ".gallery-thumb",
                    { autoAlpha: 0, y: 30, scale: 0.9 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        stagger: 0.08,
                        duration: 0.6,
                        clearProps: "transform",
                    },
                    "-=0.7"
                );
        }, sectionRef);

        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="gallery"
            className="relative bg-primary text-primary-light py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-x-clip"
        >
            {/* decorative sparckles */}
            <SparkleIcon className="gallery-sparkle size-6 text-secondary absolute top-10 left-8 rotate-12 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle size-3 text-primary-light/70 absolute top-24 left-24 -rotate-6 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle hidden sm:block size-5 text-secondary/80 absolute top-14 right-14 rotate-45 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle hidden md:block size-2.5 text-primary-light/60 absolute top-32 right-36 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle hidden lg:block size-4 text-primary-light absolute top-1/2 left-6 -rotate-12 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle hidden lg:block size-6 text-secondary absolute top-[55%] right-6 rotate-12 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle size-3.5 text-primary-light/75 absolute bottom-12 left-12 rotate-12 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle size-5 text-secondary absolute bottom-10 right-10 -rotate-12 pointer-events-none" />
            <SparkleIcon className="gallery-sparkle hidden sm:block size-2.5 text-primary-light/60 absolute bottom-24 right-28 pointer-events-none" />

            <div className="max-w-6xl mx-auto relative">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                    <div className="gallery-intro relative">
                        <SparkleIcon className="gallery-sparkle size-4 text-secondary absolute -top-3 right-6 rotate-12 pointer-events-none" />
                        <SparkleIcon className="gallery-sparkle hidden sm:block size-2.5 text-primary-light/80 absolute top-8 -right-4 pointer-events-none" />
                        <span className="gallery-intro inline-block rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                            PAST EDITIONS
                        </span>
                        <h2 className="gallery-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Some of our moments.
                        </h2>
                        <p className="gallery-intro mt-3 font-sans text-sm sm:text-base text-primary-light/85 max-w-md leading-relaxed">
                            Unfiltered frames from past NMIT Hacks editions.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {EDITIONS.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => selectEdition(item)}
                                className={`gallery-edition-btn rounded-full border-2 border-primary-dark px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${edition === item
                                    ? "bg-secondary text-primary-dark shadow-[3px_3px_0px_#0F0B14]"
                                    : "bg-primary-dark text-primary-light hover:bg-white hover:text-primary-dark"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="gallery-main lg:col-span-7 relative pt-3 pb-3">
                        <SparkleIcon className="gallery-sparkle hidden sm:block size-5 text-secondary absolute -top-3 -left-3 -rotate-12 z-20 pointer-events-none" />
                        <SparkleIcon className="gallery-sparkle hidden sm:block size-3.5 text-primary-light absolute -bottom-2 right-6 z-20 pointer-events-none" />
                        <div className="hidden sm:block absolute inset-x-4 top-1 bottom-4 rounded-3xl border-2 border-primary-dark bg-secondary -rotate-2" />
                        <div className="hidden sm:block absolute inset-x-2 top-2 bottom-2 rounded-3xl border-2 border-primary-dark bg-primary-dark rotate-1" />

                        <div className="relative rounded-3xl border-2 border-primary-dark bg-primary-light text-primary-dark p-3 sm:p-4 shadow-[8px_8px_0px_#0F0B14]">
                            <div className="relative aspect-16/10 rounded-2xl border-2 border-primary-dark overflow-hidden bg-primary-dark text-primary-light flex items-start p-5">
                                {current.url ? (
                                    <Image
                                        src={current.url}
                                        alt={`NMIT Hacks ${current.edition}`}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 60vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <span className="rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3 py-0.5 text-[11px] font-bold">
                                        {current.edition}
                                    </span>
                                )}
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-4 px-1">
                                <span className="rounded-full border border-primary-dark bg-white px-3 py-1 text-xs font-bold">
                                    {current.edition}
                                </span>

                                <div className="flex items-center gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => step(-1)}
                                        aria-label="Previous photo"
                                        className="h-9 w-9 rounded-full border-2 border-primary-dark bg-white text-sm font-bold shadow-[2px_2px_0px_#0F0B14] hover:bg-secondary transition-colors cursor-pointer flex justify-center items-center"
                                    >
                                        <ArrowLeftIcon />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => step(1)}
                                        aria-label="Next photo"
                                        className="h-9 w-9 rounded-full border-2 border-primary-dark bg-white text-sm font-bold shadow-[2px_2px_0px_#0F0B14] hover:bg-secondary transition-colors cursor-pointer flex justify-center items-center"
                                    >
                                        <ArrowRightIcon />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <div className="grid grid-cols-2 gap-3.5">
                            {thumbs.map((item) => {
                                const isCurrent = current.id === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setActive(PHOTOS.findIndex((p) => p.id === item.id))}
                                        className={`gallery-thumb text-left rounded-2xl border-2 border-primary-dark p-2.5 transition-all duration-150 cursor-pointer ${isCurrent
                                            ? "bg-secondary text-primary-dark shadow-[4px_4px_0px_#0F0B14] -translate-y-0.5"
                                            : "bg-primary-light text-primary-dark hover:bg-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#0F0B14]"
                                            }`}
                                    >
                                        <div className="relative aspect-4/3 rounded-xl border border-primary-dark overflow-hidden bg-primary-dark text-primary-light flex items-end p-2.5">
                                            {item.url ? (
                                                <Image
                                                    src={item.url}
                                                    alt={`NMIT Hacks ${item.edition}`}
                                                    fill
                                                    sizes="(max-width: 1024px) 50vw, 20vw"
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                                                    {item.edition}
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {showAll && (
                <div className="fixed inset-0 z-50 bg-primary-dark/95 text-primary-light p-5 sm:p-8 overflow-y-auto">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center justify-between gap-4 pb-6 border-b-2 border-primary-light/15">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                                    {`ARCHIVE // ${edition} (${filtered.length})`}
                                </p>
                                <h3 className="text-2xl sm:text-3xl font-bold mt-1">
                                    All Edition Moments
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowAll(false)}
                                className="h-10 w-10 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark text-lg font-bold shadow-[3px_3px_0px_#3B146B] cursor-pointer"
                            >
                                ×
                            </button>
                        </div>

                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {filtered.map((item, idx) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                        setActive(idx);
                                        setShowAll(false);
                                    }}
                                    className="text-left rounded-2xl border-2 border-primary-dark bg-primary-light text-primary-dark p-3 shadow-[4px_4px_0px_#FFB458] hover:-translate-y-1 transition-transform cursor-pointer"
                                >
                                    <div className="relative aspect-4/3 rounded-xl border border-primary-dark overflow-hidden bg-primary-dark text-primary-light mb-2.5 flex items-end justify-between p-3">
                                        {item.url ? (
                                            <Image
                                                src={item.url}
                                                alt={`NMIT Hacks ${item.edition} #${item.id}`}
                                                fill
                                                sizes="(max-width: 1024px) 50vw, 25vw"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <span className="text-xs font-bold uppercase text-secondary">
                                                {item.edition}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span>{item.edition}</span>
                                        <span className="text-primary">{`#${item.id}`}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default GallerySec;
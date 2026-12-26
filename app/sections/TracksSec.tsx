"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThemeImage from "../components/ThemeImage";

const TRACKS = [
    {
        name: "AI / ML",
        description: "Build intelligent models and automations that learn from data.",
        image: "/assets/tracks/1_aiml.webp",
    },
    {
        name: "IOT",
        description: "Connect sensors and smart hardware to solve real-world problems.",
        image: "/assets/tracks/2_iot.webp",
    },
    {
        name: "Cybersecurity",
        description: "Defend systems, spot vulnerabilities, and secure digital infrastructure.",
        image: "/assets/tracks/3_cybersecurity.webp",
    },
    {
        name: "Game Dev",
        description: "Design interactive worlds, mechanics, and playable experiences.",
        image: "/assets/tracks/4_gamedev.webp",
    },
    {
        name: "Open Innovation",
        description: "No boundaries—turn any bold idea into a working prototype.",
        image: "/assets/tracks/5_openinno.webp",
    },
];

const TracksSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    once: true,
                },
            });

            tl.fromTo(
                ".tracks-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8, clearProps: "transform" }
            )
                .fromTo(
                    ".track-card",
                    { autoAlpha: 0, y: 50 },
                    { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.8, clearProps: "transform" },
                    "-=0.4"
                );
        }, section);

        const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
            cancelAnimationFrame(rafId);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="tracks"
            className="bg-primary-light text-primary-dark border-t-2 border-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14"
        >
            <div className="relative max-w-6xl mx-auto">
                <span className="tracks-intro inline-block rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                    TRACKS
                </span>
                <div className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <h2 className="tracks-intro text-3xl sm:text-5xl font-bold tracking-tight text-primary-dark leading-[1.08] max-w-2xl">
                        Choose your Track. Pick your problem.
                    </h2>
                    <p className="tracks-intro max-w-sm font-sans text-sm sm:text-base text-primary-dark/75 leading-relaxed">
                        Solve under a specific domain or go wild with Open Innovation. No restrictions on tech stack.
                    </p>
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:h-130">
                    {TRACKS.map((track, i) => {
                        const isActive = i === active;

                        return (
                            <button
                                key={track.name}
                                type="button"
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                onClick={() => setActive(i)}
                                aria-expanded={isActive}
                                className={`track-card group relative min-w-0 overflow-hidden rounded-3xl border-2 border-primary-light bg-primary-light text-left shadow-[6px_6px_0px_#0F0B14] p-5 md:p-6 cursor-pointer transition-[flex-grow,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-auto ${
                                    isActive ? "h-85 md:flex-[4_1_0%]" : "h-21 md:flex-[1_1_0%]"
                                }`}
                            >
                                <ThemeImage
                                    src={track.image}
                                    alt=""
                                    aria-hidden="true"
                                    draggable={false}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                    className="object-cover"
                                />

                                <div
                                    className={`absolute inset-0 bg-linear-to-t from-primary-dark via-primary-dark/45 to-primary-dark/15 transition-opacity duration-500 ${isActive ? "opacity-65" : "opacity-95"
                                        }`}
                                />

                                <span
                                    className={`pointer-events-none absolute left-1/2 top-1/2 hidden md:block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-xl font-black uppercase tracking-tight text-primary-light [writing-mode:vertical-rl] rotate-180 transition-opacity duration-500 ${isActive ? "opacity-0" : "opacity-100"
                                        }`}
                                >
                                    {track.name}
                                </span>

                                <span
                                    className={`pointer-events-none absolute top-5 left-5 right-5 md:hidden text-lg font-black uppercase tracking-tight text-primary-light transition-opacity duration-500 ${isActive ? "opacity-0" : "opacity-100"
                                        }`}
                                >
                                    {track.name}
                                </span>

                                <div
                                    className={`absolute top-12 left-5 md:top-14 md:left-7 max-w-[55%] sm:max-w-[50%] md:max-w-64 flex flex-col gap-2.5 text-primary-light transition-all duration-500 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                                        }`}
                                >
                                    <div className="flex gap-2 items-center">
                                        <span className="text-4xl sm:text-4xl font-black text-secondary">|</span>
                                        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none">
                                            {track.name}
                                        </h3>
                                    </div>
                                    <p className="font-sans text-sm sm:text-base text-primary-light/85 leading-snug">
                                        {track.description}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TracksSec;
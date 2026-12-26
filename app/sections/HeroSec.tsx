"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import GradientASCII from "@/app/components/GradientASCII";
import EditionBadge from "../components/EditionBadge";
import { StaggeredMenu } from "../components/StaggeredMenu";
import ArrowRightIcon from "../svgFiles/ArrowRightIcon";
import TopRightArrowIcon from "../svgFiles/TopRightArrowIcon";
import HeroLogoBadge from "../components/HeroLogoBadge";
import HeroControls from "../components/HeroControls";

const HeroSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const titleStageRef = useRef<HTMLDivElement>(null);
    const [registerComingSoon, setRegisterComingSoon] = useState(false);
    const comingSoonTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (comingSoonTimerRef.current !== null) {
                window.clearTimeout(comingSoonTimerRef.current);
            }
        };
    }, []);

    const handleRegisterClick = () => {
        setRegisterComingSoon(true);
        if (comingSoonTimerRef.current !== null) {
            window.clearTimeout(comingSoonTimerRef.current);
        }
        comingSoonTimerRef.current = window.setTimeout(() => {
            setRegisterComingSoon(false);
        }, 2500);
    };

    useLayoutEffect(() => {
        gsap.set(".hero-hacks-pill", { rotation: -3 });
        gsap.set([".hero-edition-badge", ".sm-toggle-btn", ".hero-logo"], { opacity: 0, y: -20 });
        gsap.set([".hero-word-nmit", ".hero-hacks-pill", ".hero-year", ".hero-theme-title", ".hero-detail-line", ".hero-cta"], { opacity: 1 });

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.from(".hero-word-nmit", {
                yPercent: 110,
                skewY: 4,
                opacity: 0,
                duration: 0.85,
            })
                .from(
                    ".hero-hacks-pill",
                    {
                        scale: 0.75,
                        y: 45,
                        rotation: -6,
                        opacity: 0,
                        duration: 0.8,
                        ease: "back.out(1.7)",
                    },
                    "-=0.55"
                )
                .from(
                    ".hero-year",
                    {
                        x: -30,
                        rotation: 8,
                        opacity: 0,
                        duration: 0.7,
                        ease: "back.out(1.5)",
                    },
                    "-=0.55"
                )
                .from(
                    ".hero-theme-title",
                    {
                        y: 26,
                        scale: 0.94,
                        opacity: 0,
                        duration: 0.7,
                        ease: "back.out(1.4)",
                    },
                    "-=0.45"
                )
                .from(
                    ".hero-detail-line",
                    {
                        y: 22,
                        opacity: 0,
                        stagger: 0.12,
                        duration: 0.65,
                    },
                    "-=0.4"
                )
                .from(
                    ".hero-cta",
                    {
                        y: 24,
                        opacity: 0,
                        stagger: 0.14,
                        duration: 0.65,
                    },
                    "-=0.45"
                )
                .from(
                    ".hero-cta-line",
                    {
                        scaleX: 0,
                        transformOrigin: "left center",
                        stagger: 0.14,
                        duration: 0.6,
                        ease: "power3.inOut",
                    },
                    "-=0.45"
                )
                .fromTo(
                    [".hero-edition-badge", ".sm-toggle-btn", ".hero-logo"],
                    { y: -20, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.12,
                        duration: 0.2,
                        clearProps: "transform",
                    },
                    "-=0.4"
                );

            gsap.to(".hero-hacks-pill", {
                y: -5,
                duration: 2.4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 1.2,
            });

            if (titleStageRef.current) {
                const xTo = gsap.quickTo(titleStageRef.current, "x", {
                    duration: 0.6,
                    ease: "power3.out",
                });
                const yTo = gsap.quickTo(titleStageRef.current, "y", {
                    duration: 0.6,
                    ease: "power3.out",
                });

                const handleMouseMove = (e: MouseEvent) => {
                    const { innerWidth, innerHeight } = window;
                    const offsetX = ((e.clientX / innerWidth) - 0.5) * 18;
                    const offsetY = ((e.clientY / innerHeight) - 0.5) * 12;
                    xTo(offsetX);
                    yTo(offsetY);
                };

                window.addEventListener("mousemove", handleMouseMove);
                return () => window.removeEventListener("mousemove", handleMouseMove);
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleNmitEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            x: 12,
            skewX: -3,
            color: "#FFB458",
            duration: 0.35,
            ease: "power3.out",
        });
    };

    const handleNmitLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            x: 0,
            skewX: 0,
            color: "#F7F4EE",
            duration: 0.35,
            ease: "power3.out",
        });
    };

    const handleHacksEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            x: -5,
            y: -6,
            rotation: 0,
            scale: 1,
            boxShadow: "8px 8px 0px #F7F4EE",
            duration: 0.3,
            ease: "back.out(2)",
            overwrite: "auto", // Prevents jitter on rapid hover in/out
        });
    };

    const handleHacksLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            x: 0,
            y: 0,
            rotation: - 3, // Match your starting angle
            scale: 1.03,
            boxShadow: "8px 8px 0px #3B146B",
            duration: 0.35,
            ease: "power3.out",
            overwrite: "auto",
        });
    };

    const handleYearEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            rotation: 4,
            scale: 1.08,
            x: 8,
            color: "#F7F4EE",
            duration: 0.35,
            ease: "back.out(2)",
        });
    };

    const handleYearLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
        gsap.to(e.currentTarget, {
            rotation: 0,
            scale: 1,
            x: 0,
            color: "#FFB458",
            duration: 0.35,
            ease: "power3.out",
        });
    };

    const handleCtaEnter = (e: React.MouseEvent<HTMLElement>) => {
        const arrow = e.currentTarget.querySelector(".cta-arrow");
        const sweep = e.currentTarget.querySelector(".cta-underline-sweep");
        const direction = arrow?.getAttribute("data-direction");
        gsap.to(e.currentTarget, { y: -3, duration: 0.25, ease: "power2.out" });
        if (arrow) {
            const motion =
                direction === "right"
                    ? { x: 4, y: 0, rotation: 0 }
                    : { x: 4, y: -4, rotation: 0 };
            gsap.to(arrow, { ...motion, duration: 0.25, ease: "back.out(2)" });
        }
        if (sweep) {
            gsap.to(sweep, { scaleX: 1, duration: 0.32, ease: "power3.out" });
        }
    };

    const handleCtaLeave = (e: React.MouseEvent<HTMLElement>) => {
        const arrow = e.currentTarget.querySelector(".cta-arrow");
        const sweep = e.currentTarget.querySelector(".cta-underline-sweep");
        gsap.to(e.currentTarget, { y: 0, duration: 0.25, ease: "power2.out" });
        if (arrow) {
            gsap.to(arrow, { x: 0, y: 0, rotation: 0, duration: 0.25, ease: "power2.out" });
        }
        if (sweep) {
            gsap.to(sweep, { scaleX: 0, duration: 0.28, ease: "power3.inOut" });
        }
    };

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative min-h-screen overflow-hidden bg-primary-dark text-primary-light"
        >
            <div className="absolute inset-0 z-0 opacity-90">
                <GradientASCII
                    colors={["#3B146B", "#7C3AED", "#FFB458", "#F7F4EE"]}
                    shape="horizon"
                    characters=" .:-=+*#%@"
                    cellSize={16}
                    density={0.7}
                    glow={0.6}
                    speed={0.6}
                    clickEffect="wave"
                />
            </div>

            <div className="absolute inset-0 z-0 bg-linear-to-b from-primary-dark/40 via-primary-dark/70 to-primary-dark" />

            <div className="hero-logo opacity-0 pointer-events-none absolute inset-x-0 top-1 z-20 flex justify-center sm:top-2">
                <HeroLogoBadge />
            </div>
            <div className="hero-edition-badge opacity-0">
                <EditionBadge />
            </div>
            <StaggeredMenu />
            <HeroControls />

            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 pb-28 pt-16 sm:px-8 lg:px-12 lg:pb-32 lg:pt-20">
                <div ref={titleStageRef} className="my-auto py-8">
                    <h1 className="text-[18vw] font-black uppercase leading-[0.86] tracking-tighter sm:text-[8.5rem] lg:text-[10.5rem] xl:text-[11.5rem]">
                        <span className="block overflow-hidden pb-2">
                            <span
                                onMouseEnter={handleNmitEnter}
                                onMouseLeave={handleNmitLeave}
                                className="hero-word-nmit opacity-0 inline-block cursor-default text-primary-light"
                            >
                                NMIT
                            </span>
                        </span>

                        <span className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-3">
                            <span
                                onMouseEnter={handleHacksEnter}
                                onMouseLeave={handleHacksLeave}
                                className="hero-hacks-pill opacity-0 inline-block cursor-pointer rounded-3xl border-2 border-primary-light bg-secondary px-5 py-1 text-primary-dark shadow-[8px_8px_0px_#3B146B] sm:px-7"
                            >
                                Hacks
                            </span>
                            <span
                                onMouseEnter={handleYearEnter}
                                onMouseLeave={handleYearLeave}
                                className="hero-year opacity-0 inline-block cursor-default text-secondary"
                            >
                                '27
                            </span>
                        </span>
                    </h1>

                    <p className="hero-theme-title opacity-0 mt-6 sm:mt-8 font-mono text-lg sm:text-2xl lg:text-3xl font-black uppercase tracking-[0.18em] text-primary-light">
                        Odyssey of <span className="text-secondary">Innovation</span>
                    </p>
                </div>

                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div className="max-w-2xl space-y-2.5">
                        <p
                            className="hero-detail-line opacity-0 inline-block cursor-default font-mono text-xs font-bold uppercase tracking-[0.25em] text-secondary sm:text-sm lg:text-base"
                        >
                            [ 19th - 21st March 2027 ]
                        </p>
                        <p
                            className="hero-detail-line opacity-0 cursor-default font-mono text-base font-bold uppercase tracking-wide text-primary-light/95 sm:text-lg lg:text-xl"
                        >
                            National-Level 48-Hours Hackathon
                        </p>
                        <p
                            className="hero-detail-line opacity-0 cursor-default font-mono text-xs leading-relaxed text-primary-light/85 sm:text-sm lg:text-base"
                        >
                            Student-Organized | Dept. of CSE, Nitte Meenakshi Institute of Technology, Bengaluru
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-8 sm:gap-10">
                        <button
                            type="button"
                            onClick={handleRegisterClick}
                            onMouseEnter={handleCtaEnter}
                            onMouseLeave={handleCtaLeave}
                            className="hero-cta opacity-0 group relative inline-flex cursor-pointer items-center gap-2.5 pb-2 font-mono text-base font-black uppercase tracking-wider text-secondary sm:text-lg"
                        >
                            <span>{registerComingSoon ? "Coming soon!" : "Register now"}</span>
                            <span data-direction="top-right" className="cta-arrow inline-block text-xl leading-none"><TopRightArrowIcon /></span>
                            <span className="hero-cta-line absolute bottom-0 left-0 h-[3px] w-full bg-secondary" />
                        </button>

                        <Link
                            href="/pass"
                            onMouseEnter={handleCtaEnter}
                            onMouseLeave={handleCtaLeave}
                            className="hero-cta opacity-0 group relative inline-flex items-center gap-2 pb-2 font-mono text-base font-bold uppercase tracking-wider text-primary-light sm:text-lg"
                            title="For registered participants only"
                        >
                            <span>View pass</span>
                            <span className="rounded-full border border-secondary/60 px-2 py-0.5 text-[10px] font-bold tracking-widest text-secondary">
                                Participants
                            </span>
                            <span data-direction="top-right" className="cta-arrow inline-block text-xl leading-none"><TopRightArrowIcon /></span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSec;
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crown, Medal, Award, Layers, Trophy } from "lucide-react";
import SparkleIcon from "../svgFiles/SparkleIcon";

const PODIUM_PRIZES = [
    {
        rank: "02",
        place: "2nd Prize",
        title: "First Runner-Up",
        amount: "₹30,000",
        value: 30000,
        badge: "SILVER TIER",
        icon: Medal,
        orderClass: "order-2 md:order-1",
        cardClass:
            "bg-[#171122] border-2 border-primary-light/30 text-primary-light shadow-[6px_6px_0px_rgba(247,244,238,0.18)] hover:border-primary-light/70 hover:shadow-[8px_8px_0px_rgba(247,244,238,0.3)]",
        badgeClass: "bg-primary-light/10 text-primary-light border border-primary-light/30",
        amountClass: "text-primary-light",
        iconWrapClass: "bg-primary-light/10 border-primary-light/30 text-primary-light",
        accentBarClass: "bg-primary-light/40",
        perks: [
            "Winner Certificates & Swag Kit",
            "Sponsor Credits & Goodies",
        ],
    },
    {
        rank: "01",
        place: "1st Prize",
        title: "Grand Champion",
        amount: "₹50,000",
        value: 50000,
        badge: "GRAND WINNER",
        icon: Crown,
        featured: true,
        orderClass: "order-1 md:order-2 md:-translate-y-5",
        cardClass:
            "bg-primary border-2 border-secondary text-primary-light shadow-[8px_8px_0px_#FFB458] hover:shadow-[10px_10px_0px_#FFB458]",
        badgeClass: "bg-secondary text-primary-dark border border-primary-dark font-bold",
        amountClass: "text-secondary",
        iconWrapClass: "bg-secondary text-primary-dark border-primary-dark",
        accentBarClass: "bg-secondary",
        perks: [
            "Winner Certificates & Swag Kit",
            "Champion Trophy & Official Merch",
            "Priority Sponsor Interviews & Credits",
            "Sponsor Credits & Goodies",
        ],
    },
    {
        rank: "03",
        place: "3rd Prize",
        title: "Second Runner-Up",
        amount: "₹20,000",
        value: 20000,
        badge: "BRONZE TIER",
        icon: Award,
        orderClass: "order-3",
        cardClass:
            "bg-[#171122] border-2 border-secondary/40 text-primary-light shadow-[6px_6px_0px_rgba(255,180,88,0.22)] hover:border-secondary/80 hover:shadow-[8px_8px_0px_rgba(255,180,88,0.4)]",
        badgeClass: "bg-secondary/15 text-secondary border border-secondary/40",
        amountClass: "text-primary-light",
        iconWrapClass: "bg-secondary/15 border-secondary/40 text-secondary",
        accentBarClass: "bg-secondary/50",
        perks: [
            "Winner Certificates & Swag Kit",
            "Sponsor Credits & Goodies",
        ],
    },
];

const TRACK_NAMES = [
    "AI / ML",
    "IOT",
    "Cybersecurity",
    "Game Dev",
    "Open Innovation",
];

const PrizesSec = () => {
    const sectionRef = useRef<HTMLElement>(null);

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
                ".prizes-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                .fromTo(
                    ".prize-card",
                    { autoAlpha: 0, y: 40 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        stagger: { each: 0.1, from: "center" },
                        duration: 0.6,
                        clearProps: "transform",
                    },
                    "-=0.3"
                )
                .fromTo(
                    ".prizes-sparkle",
                    { autoAlpha: 0, scale: 0 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        duration: 0.5,
                        ease: "back.out(2)",
                        clearProps: "transform",
                    },
                    "<"
                )
                .fromTo(
                    [".prize-banner", ".prize-pill"],
                    { autoAlpha: 0, y: 30 },
                    { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform" },
                    "-=0.3"
                );

            const counters = Array.from(
                section.querySelectorAll<HTMLElement>(".prize-count")
            );

            const format = (value: number, el: HTMLElement) => {
                const num =
                    el.dataset.comma === "true"
                        ? Math.round(value).toLocaleString("en-IN")
                        : String(Math.round(value));
                return (el.dataset.prefix ?? "") + num + (el.dataset.suffix ?? "");
            };

            counters.forEach((el) => {
                el.textContent = format(0, el);
                const to = Number(el.dataset.to ?? 0);
                const state = { value: 0 };

                tl.to(
                    state,
                    {
                        value: to,
                        duration: 1.6,
                        ease: "power2.out",
                        onUpdate: () => {
                            el.textContent = format(state.value, el);
                        },
                    },
                    0
                );
            });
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
            id="prizes"
            className="relative bg-primary-dark text-primary-light border-t-2 border-primary-light/15 py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-hidden"
        >
            <SparkleIcon className="prizes-sparkle size-4 sm:size-6 text-secondary absolute top-10 right-8 sm:right-16 rotate-12 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden sm:block size-3.5 text-primary-light/70 absolute top-24 right-32 -rotate-15 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-3.5 sm:size-5 text-primary-light/60 absolute top-8 left-6 sm:left-12 -rotate-12 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden md:block size-7 text-secondary/75 absolute top-20 left-1/4 rotate-25 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden lg:block size-4 text-secondary/85 absolute top-14 left-[44%] -rotate-6 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden md:block size-5 text-primary-light/55 absolute top-32 right-1/4 rotate-18 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-3 text-secondary/70 absolute top-36 left-10 rotate-45 pointer-events-none" />

            <SparkleIcon className="prizes-sparkle size-4 sm:size-5 text-secondary/85 absolute top-[28%] left-3 sm:left-8 rotate-18 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden sm:block size-3 text-primary-light/50 absolute top-[35%] right-6 -rotate-20 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden lg:block size-6 text-primary-light/65 absolute top-[46%] left-12 -rotate-6 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-3.5 sm:size-5 text-secondary absolute top-[52%] right-4 sm:right-10 rotate-30 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden md:block size-4 text-primary-light/75 absolute top-[40%] left-[48%] -rotate-18 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden sm:block size-3.5 text-secondary/75 absolute top-[60%] right-14 rotate-12 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-4 sm:size-6 text-secondary/70 absolute top-[66%] left-5 sm:left-12 rotate-12 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden lg:block size-5 text-primary-light/60 absolute top-[72%] right-6 -rotate-12 pointer-events-none" />

            <SparkleIcon className="prizes-sparkle hidden md:block size-5 text-secondary/75 absolute bottom-24 left-10 rotate-20 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-4 text-primary-light/65 absolute bottom-20 left-1/4 -rotate-12 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden sm:block size-6 text-secondary absolute bottom-16 right-10 sm:right-20 rotate-20 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-3.5 text-secondary/80 absolute bottom-8 left-1/3 rotate-15 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden md:block size-4 text-primary-light/60 absolute bottom-10 right-1/3 -rotate-25 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle size-3.5 text-primary-light/50 absolute bottom-10 right-8 -rotate-15 pointer-events-none" />
            <SparkleIcon className="prizes-sparkle hidden sm:block size-4 text-secondary/90 absolute bottom-6 left-1/2 rotate-30 pointer-events-none" />

            <div className="relative max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
                    <div className="max-w-2xl">
                        <span className="prizes-intro inline-flex items-center gap-2 rounded-full border border-secondary/60 bg-primary px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-secondary mb-4 shadow-[3px_3px_0px_#0F0B14]">
                            <Trophy className="size-3.5" />
                            PRIZE POOL
                        </span>
                        <h2 className="prizes-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-primary-light">
                            Prizes worth{" "}
                            <span className="text-secondary">
                                <span className="prize-count" data-to="150000" data-prefix="₹" data-comma="true">
                                    ₹1,50,000
                                </span>
                            </span>
                        </h2>
                    </div>
                    <p className="prizes-intro max-w-sm font-sans text-sm sm:text-base text-primary-light/70 leading-relaxed">
                        Top teams take home ₹1,00,000 across the podium and ₹50,000 in track prizes, plus swag and sponsor perks at NMIT Hacks.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-end pt-4">
                    {PODIUM_PRIZES.map((prize) => {
                        const Icon = prize.icon;
                        const isFeatured = Boolean(prize.featured);

                        return (
                            <div
                                key={prize.rank}
                                className={`prize-card group relative rounded-3xl transition-all duration-300 hover:-translate-y-1.5 ${prize.orderClass} ${prize.cardClass} ${isFeatured ? "p-7 sm:p-8 md:py-10" : "p-6 sm:p-7"
                                    }`}
                            >
                                <div className="flex items-center justify-between gap-3 mb-6">
                                    <span
                                        className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] uppercase tracking-widest ${prize.badgeClass}`}
                                    >
                                        {prize.badge}
                                    </span>
                                    <span
                                        className={`text-2xl sm:text-3xl font-bold tracking-tighter ${isFeatured
                                            ? "text-secondary/90"
                                            : "text-primary-light/25"
                                            }`}
                                    >
                                        #{prize.rank}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3.5 mb-5">
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-primary-light/60">
                                            {prize.title}
                                        </p>
                                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-primary-light">
                                            {prize.place}
                                        </h3>
                                    </div>
                                </div>

                                <div
                                    className={`text-4xl sm:text-5xl font-bold tracking-tight leading-none ${prize.amountClass}`}
                                >
                                    <span className="prize-count" data-to={prize.value} data-prefix="₹" data-comma="true">
                                        {prize.amount}
                                    </span>
                                </div>

                                <ul className="space-y-2.5 pt-5 text-xs sm:text-sm text-primary-light/80">
                                    {prize.perks.map((perk) => (
                                        <li key={perk} className="flex items-start gap-2.5">
                                            <span
                                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isFeatured ? "bg-secondary" : "bg-primary-light/60"
                                                    }`}
                                            />
                                            <span>{perk}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                <div className="prize-banner mt-10 md:mt-14 relative rounded-3xl border-2 border-secondary bg-primary p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0px_#FFB458] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#FFB458]">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="space-y-4 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full border border-primary-dark bg-secondary px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-dark">
                                    <Layers className="size-3.5" />
                                    Track Prize
                                </span>
                            </div>

                            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary-light">
                                Dominate your chosen track.
                            </h3>

                            <p className="text-sm sm:text-base text-primary-light/75 leading-relaxed">
                                Even if you don&apos;t land on the overall podium, the standout team in each track walks away with a dedicated track prize.
                            </p>

                            <div className="flex flex-wrap gap-2 pt-1">
                                {TRACK_NAMES.map((track) => (
                                    <span
                                        key={track}
                                        className="prize-pill rounded-full border border-primary-light/20 bg-primary-dark/60 px-3 py-1 text-[11px] font-medium text-primary-light/85"
                                    >
                                        {track}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="shrink-0 rounded-2xl border-2 border-secondary bg-primary-dark/80 px-7 py-6 text-left lg:text-right shadow-[4px_4px_0px_#FFB458]">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-secondary/90 mb-1">
                                Track Winner
                            </p>
                            <div className="text-4xl sm:text-5xl font-bold tracking-tight text-secondary">
                                <span className="prize-count" data-to="10000" data-prefix="₹" data-comma="true">
                                    ₹10,000
                                </span>
                            </div>
                            <p className="mt-1.5 text-xs text-primary-light/60">
                                Awarded per track
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrizesSec;
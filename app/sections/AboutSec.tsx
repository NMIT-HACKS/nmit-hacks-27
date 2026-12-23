"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const BARS = [
    "h-[8%] bg-primary-dark/25",
    "h-[12%] bg-primary-dark/25",
    "h-[17%] bg-primary-dark/25",
    "h-[24%] bg-primary-dark/25",
    "h-[35%] bg-primary-dark/25",
    "h-[50%] bg-primary-dark",
    "h-[71%] bg-primary-dark",
    "h-full bg-primary-dark",
];

const SPRINT_STEPS = [
    { time: "DAY 1", label: "Check-in & kickoff" },
    { time: "DAY 2", label: "Mentor reviews" },
    { time: "DAY 3", label: "Submit & judging" },
];

const CARD =
    "about-card rounded-3xl border-[1.5px] border-primary-dark p-6 md:p-8 flex flex-col justify-between transition-[translate,box-shadow] duration-200 -translate-y-1 hover:translate-y-1 shadow-[6px_6px_0px_var(--color-primary-dark)] hover:shadow-none";

const AboutSec = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const section = sectionRef.current;
        if (!section) return;

        const counters = Array.from(
            section.querySelectorAll<HTMLElement>(".about-count")
        );

        const format = (value: number, el: HTMLElement) => {
            const num =
                el.dataset.comma === "true"
                    ? Math.round(value).toLocaleString("en-US")
                    : String(Math.round(value));
            return num + (el.dataset.suffix ?? "");
        };

        counters.forEach((el) => {
            el.textContent = format(0, el);
        });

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
                ".about-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8, clearProps: "transform" }
            )
                .fromTo(
                    ".about-card",
                    { autoAlpha: 0, y: 50 },
                    { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8, clearProps: "transform" },
                    "-=0.4"
                )
                .fromTo(
                    ".about-bar",
                    { scaleY: 0, transformOrigin: "bottom center" },
                    { scaleY: 1, stagger: 0.06, duration: 0.6, clearProps: "transform" },
                    "-=0.5"
                );

            tl.addLabel("counters", "-=0.3");
            counters.forEach((el) => {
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
                    "counters"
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
        <section ref={sectionRef} id="about" className="bg-primary-light py-20 md:py-28 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <h2 className="about-intro text-3xl sm:text-5xl font-bold tracking-tight text-primary-dark leading-[1.08] max-w-2xl">
                    Ten editions of the hacking community.
                </h2>
                <p className="about-intro max-w-sm text-sm sm:text-base text-primary-dark/75 leading-relaxed">
                    Bengaluru&apos;s flagship student-run national level hackathon at NMIT. 48 hours of
                    building, mentorship and zero entry fees.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className={`${CARD} md:col-span-2 bg-primary text-primary-light min-h-65`}>
                    <div>
                        <span className="text-xs tracking-widest text-secondary">
                            NATIONAL-LEVEL HACKATHON • 10TH EDITION
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold mt-2 max-w-md leading-tight">
                            Developers across India, one campus.
                        </h3>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div className="flex flex-col items-start gap-2.5 shrink-0">
                            {["National-Level", "NMIT Bengaluru", "Since 2018"].map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-flex items-center gap-2 bg-primary-dark text-primary-light rounded-full px-3.5 py-1.5 text-xs"
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <p className="text-7xl sm:text-8xl font-black text-secondary select-none leading-none tracking-tighter sm:text-right">
                            <span className="about-count" data-to="10" data-suffix="TH">10TH</span>
                        </p>
                    </div>
                </div>

                <div className={`${CARD} bg-secondary text-primary-dark min-h-65`}>
                    <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                        NATIONWIDE & SOUTH ASIA REACH
                    </span>

                    <div className="h-24 flex items-end gap-1.5 sm:gap-2 my-5">
                        {BARS.map((barClass, i) => (
                            <div key={i} className={`about-bar flex-1 rounded-md ${barClass}`} />
                        ))}
                    </div>

                    <div>
                        <p className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
                            <span className="about-count" data-to="9000" data-suffix="+" data-comma="true">9,000+</span>
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-primary-dark/80 mt-2">
                            Applications from India&apos;s top universities
                        </p>
                    </div>
                </div>

                <div className={`${CARD} md:row-span-2 bg-primary-dark text-primary-light min-h-105`}>
                    <div>
                        <span className="text-xs tracking-wider font-bold text-secondary">
                            48H SPRINT
                        </span>
                        <h3 className="text-2xl font-bold mt-4 leading-snug">
                            Non-stop building, zero fluff.
                        </h3>
                        <p className="text-sm text-primary-light/75 mt-3 leading-relaxed">
                            48 uninterrupted hours in March 2027 to take your idea from repo init to final live demo.
                        </p>
                    </div>

                    <ul className="mt-8">
                        {SPRINT_STEPS.map((step) => (
                            <li
                                key={step.time}
                                className="flex items-center justify-between gap-4 border-t border-primary-light/15 py-3 text-sm"
                            >
                                <span className="text-xs font-bold text-secondary">{step.time}</span>
                                <span className="text-primary-light/85">{step.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={`${CARD} bg-white text-primary-dark min-h-55`}>
                    <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                        MENTORSHIP
                        <p className="text-5xl font-black">
                            <span className="about-count" data-to="25" data-suffix="+">25+</span>
                        </p>
                    </span>
                    <div>
                        <p className="text-xs sm:text-sm font-medium text-primary-dark/80 mt-2">
                            Industry&apos;s top mentors, for guidance and reviews.
                        </p>
                    </div>
                </div>

                <div className={`${CARD} bg-secondary text-primary-dark min-h-55`}>
                    <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                        ZERO ENTRY FEE
                        <p className="text-5xl font-black">&#8377;0</p>
                    </span>
                    <div>
                        <p className="text-xs sm:text-sm font-medium text-primary-dark/80 mt-2">
                            Yes, We are not kidding. Meals, Wi-Fi, Swags and much more are on us.
                        </p>
                    </div>
                </div>

                <div className={`${CARD} bg-white text-primary-dark min-h-55`}>
                    <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                        OPEN ENDED TRACKS
                        <p className="text-5xl font-black">
                            <span className="about-count" data-to="5">5</span>
                        </p>
                    </span>
                    <div>
                        <p className="text-xs sm:text-sm font-medium text-primary-dark/80 mt-2">
                            Five broad domains-bring your own problem statement and stack.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSec;
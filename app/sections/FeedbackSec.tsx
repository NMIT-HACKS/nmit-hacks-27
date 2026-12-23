"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import QuoteIcon from "../svgFiles/QuoteIcon";
import SparkleIcon from "../svgFiles/SparkleIcon";

const STATS = [
    { value: 2500, suffix: "+", comma: true, label: "alumni hackers" },
    { value: 500, suffix: "+", comma: false, label: "shipped projects" },
    { value: 9000, suffix: "+", comma: true, label: "total applications" },
];

const FEEDBACKS = [
    {
        quote: "Came in as a first-timer intimidated by hackathons. The Mentors broke down our architecture at and helped us ship a working MVP.",
        card: "bg-white text-primary-dark shadow-[5px_5px_0px_#0F0B14] lg:rotate-2",
        quoteColor: "text-primary",
        ruleColor: "bg-primary-dark",
    },
    {
        quote: "Zero fluff, fast Wi-Fi, great food, and a jury that actually reads your code. Easily my favorite hackathon.",
        card: "bg-primary-dark text-primary-light shadow-[5px_5px_0px_#3B146B] lg:-rotate-2 lg:translate-y-6",
        quoteColor: "text-secondary",
        ruleColor: "bg-secondary",
    },
    {
        quote: "Traveled to Bengaluru with a rough idea and left with a deployed project, solid dev connections, and a clear roadmap to scale it.",
        card: "bg-primary text-primary-light shadow-[5px_5px_0px_#0F0B14] lg:rotate-1 lg:translate-x-4",
        quoteColor: "text-secondary",
        ruleColor: "bg-secondary",
    },
    {
        quote: "One of the best-run national hackathons on campus. Smooth logistics, sharp mentor feedback, and genuine energy across all 48 hours.",
        card: "bg-white text-primary-dark shadow-[5px_5px_0px_#0F0B14] lg:-rotate-2 lg:translate-y-4",
        quoteColor: "text-primary",
        ruleColor: "bg-primary-dark",
    },
];

const FeedbackSec = () => {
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
                ".feedback-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                .fromTo(
                    ".feedback-stat",
                    { autoAlpha: 0, y: 16 },
                    { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".feedback-card",
                    { autoAlpha: 0, y: 40, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        stagger: 0.1,
                        duration: 0.6,
                        clearProps: "transform",
                    },
                    "-=0.4"
                )
                .fromTo(
                    ".feedback-sparkle",
                    { autoAlpha: 0, scale: 0 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        duration: 0.5,
                        ease: "back.out(2)",
                        clearProps: "transform",
                    },
                    "<"
                );

            const counters = Array.from(
                section.querySelectorAll<HTMLElement>(".feedback-count")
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
                const to = Number(el.dataset.to ?? 0);
                const state = { value: 0 };

                gsap.to(state, {
                    value: to,
                    duration: 1.6,
                    ease: "power2.out",
                    onUpdate: () => {
                        el.textContent = format(state.value, el);
                    },
                    scrollTrigger: {
                        trigger: section,
                        start: "top 85%",
                        once: true,
                    },
                });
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
            id="community"
            className="relative bg-secondary text-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-hidden"
        >
            {/* decorative sparkles */}
            <SparkleIcon className="feedback-sparkle size-5 text-primary absolute top-9 left-10 rotate-12 pointer-events-none" />
            <SparkleIcon className="feedback-sparkle hidden sm:block size-3 text-primary-dark/70 absolute top-20 left-1/3 -rotate-6 pointer-events-none" />
            <SparkleIcon className="feedback-sparkle size-4 text-primary-dark absolute top-11 right-12 rotate-30 pointer-events-none" />

            <SparkleIcon className="feedback-sparkle hidden lg:block size-4 text-primary/80 absolute top-[46%] left-7 -rotate-12 pointer-events-none" />
            <SparkleIcon className="feedback-sparkle hidden lg:block size-5 text-primary-dark/80 absolute top-[54%] right-8 rotate-6 pointer-events-none" />

            <SparkleIcon className="feedback-sparkle size-4 text-primary-dark absolute bottom-10 left-14 rotate-45 pointer-events-none" />
            <SparkleIcon className="feedback-sparkle hidden sm:block size-3 text-primary/75 absolute bottom-14 right-1/3 -rotate-12 pointer-events-none" />
            <SparkleIcon className="feedback-sparkle size-5 text-primary absolute bottom-9 right-10 -rotate-6 pointer-events-none" />

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                <div className="lg:col-span-5">
                    <h2 className="feedback-intro text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.03]">
                        What do
                        <br />
                        hackers say?
                    </h2>

                    <p className="feedback-intro mt-5 text-sm sm:text-base text-primary-dark/80 leading-relaxed max-w-sm">
                        Join thousands of student developers, designers, and makers sharing late-night breakthroughs, repos, and wins across NMIT Hacks.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-6 sm:gap-8">
                        {STATS.map((stat) => (
                            <div key={stat.label} className="feedback-stat">
                                <p className="text-2xl sm:text-3xl font-bold tracking-tight leading-none">
                                    <span
                                        className="feedback-count"
                                        data-to={stat.value}
                                        data-suffix={stat.suffix}
                                        data-comma={stat.comma}
                                    >
                                        {stat.comma ? stat.value.toLocaleString("en-US") : stat.value}
                                        {stat.suffix}
                                    </span>
                                </p>
                                <p className="text-xs text-primary-dark/75 mt-1.5">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="feedback-intro mt-8">
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#3B146B] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#3B146B]"
                        >
                            <span>Join the community</span>
                            <span>↗</span>
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-7 relative">
                    <SparkleIcon className="feedback-sparkle hidden sm:block size-4 text-primary-dark absolute -top-4 -left-3" />
                    <SparkleIcon className="feedback-sparkle hidden sm:block size-5 text-primary-dark absolute top-4 -right-2" />
                    <SparkleIcon className="feedback-sparkle hidden sm:block size-4 text-primary absolute -bottom-5 left-6" />
                    <SparkleIcon className="feedback-sparkle hidden sm:block size-4 text-primary-dark absolute -bottom-4 right-4" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                        {FEEDBACKS.map((item, i) => (
                            <div
                                key={i}
                                className={`feedback-card flex flex-col rounded-2xl border-2 border-primary-dark p-6 sm:p-7 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${item.card}`}
                            >
                                <span className={`select-none ${item.quoteColor}`}>
                                    <QuoteIcon className="size-8 sm:size-10" />
                                </span>

                                <p className="mt-2 text-sm sm:text-base leading-relaxed font-medium">
                                    {item.quote}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeedbackSec;
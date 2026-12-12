"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowLeftIcon from "../svgFiles/ArrowLeftIcon";
import ArrowRightIcon from "../svgFiles/ArrowRightIcon";

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
    {
        id: "01",
        question: "What is a Hackathon?",
        answer:
            "A hackathon is a meet and code event where coding/tech enthusiasts come together to create new digital solutions for an existing or possible problem!",
    },
    {
        id: "02",
        question: "Is this an online event?",
        answer:
            "With online gangs thriving today, we hope to spread your physical connections and hence, our hackathon will be conducted in the Nitte University Bangalore campus, your social hub!",
    },
    {
        id: "03",
        question: "Who can participate?",
        answer:
            "Registration is open to undergraduates. Code, collab and create! The main goal is to socialize while tackling social issues!",
    },
    {
        id: "04",
        question: "How can I get involved?",
        answer:
            "Register your team through HackCulture to submit your project idea and secure your spot. Follow us on our social media handles to stay up to date.",
    },
    {
        id: "05",
        question: "What is the limit on the team size?",
        answer:
            "A team can have a maximum of 4 participants. We also accept individual registrations from the Tony Starks out there.",
    },
    {
        id: "06",
        question: "Is there a registration fee?",
        answer:
            "Just like an open-wifi, our hub of new connections costs only ₹FREE! Join in and code away with our worry-free hospitality!",
    },
    {
        id: "07",
        question: "Is there free WiFi?",
        answer:
            "We believe that strong connections help bring out global change. So, yes! WiFi is on us!",
    },
    {
        id: "08",
        question: "Do I have to give a project demo?",
        answer:
            "Yes. Teams have to demonstrate the working of their project before the jury. After all, reviews are a fundamental part of any project!",
    },
    {
        id: "09",
        question: "What is the evaluation criteria?",
        answer:
            "An independent jury will score the participants based on the relevance, feasibility, implementation, presentation, and creativity of their project.",
    },
    {
        id: "10",
        question: "Can I submit a pre-existing project?",
        answer:
            "No. That would be grounds for disqualification. Conception of new ideas is the aim of this collab so follow the spirit!",
    },
    {
        id: "11",
        question: "How would you ensure that the projects haven't been repeated?",
        answer:
            'GitHub repositories of your team\'s project will have to be set to "public" (before, during and after the hackathon) so your idea could maybe become the spark needed to ignite a newer idea, all in real-time, with every update!',
    },
    {
        id: "12",
        question: "Will food be provided during the hackathon?",
        answer:
            "Yes, food will be provided during hackathon hours to keep your energy flowing and ideas growing!",
    },
    {
        id: "13",
        question: "Will accommodation be arranged for participants?",
        answer:
            "Yes, accommodation will be provided so you can stay connected, collaborate without limits and co-create change throughout the event.",
    },
];

const FAQSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);
    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const hasMounted = useRef(false);

    const current = FAQ_ITEMS[active];
    const total = FAQ_ITEMS.length;

    const go = (dir: number) => {
        setActive((prev) => (prev + dir + total) % total);
    };

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        gsap.registerPlugin(ScrollTrigger);

        const trigger = {
            trigger: section,
            start: "top 85%",
            once: true,
        };

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: trigger,
            });

            tl.fromTo(
                ".faq-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                .fromTo(
                    ".faq-item",
                    { autoAlpha: 0, x: -30 },
                    { autoAlpha: 1, x: 0, stagger: 0.06, duration: 0.5, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".faq-panel",
                    { autoAlpha: 0, y: 40 },
                    { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform" },
                    "<0.1"
                )
                .fromTo(
                    ".faq-progress",
                    { autoAlpha: 0, scaleX: 0 },
                    {
                        autoAlpha: 1,
                        scaleX: 1,
                        stagger: 0.03,
                        duration: 0.4,
                        transformOrigin: "left center",
                        clearProps: "transform",
                    },
                    "-=0.3"
                );
        }, section);

        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (!panelRef.current) return;

        if (hasMounted.current) {
            gsap.fromTo(
                panelRef.current,
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
            );
        }

        panelRef.current.scrollTop = 0;

        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }

        const activeBtn = itemRefs.current[active];
        const listEl = listRef.current;
        if (activeBtn && listEl) {
            const btnTop = activeBtn.offsetTop;
            const btnBottom = btnTop + activeBtn.offsetHeight;
            const viewTop = listEl.scrollTop;
            const viewBottom = viewTop + listEl.clientHeight;

            if (btnTop < viewTop) {
                listEl.scrollTo({ top: btnTop, behavior: "smooth" });
            } else if (btnBottom > viewBottom) {
                listEl.scrollTo({
                    top: btnBottom - listEl.clientHeight,
                    behavior: "smooth",
                });
            }
        }
    }, [active]);

    return (
        <section
            ref={sectionRef}
            id="faq"
            aria-labelledby="faq-heading"
            className="relative bg-primary-light text-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14"
        >
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 border-b-2 border-primary-dark pb-8">
                    <div>
                        <span className="faq-intro inline-flex rounded-full border-2 border-primary-dark bg-secondary px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_var(--color-primary-dark)]">
                            No Jargon
                        </span>
                        <h2
                            id="faq-heading"
                            className="faq-intro text-5xl sm:text-7xl font-black tracking-tighter leading-[0.9]"
                        >
                            FAQs
                        </h2>
                    </div>
                    <p className="faq-intro max-w-sm font-mono text-xs sm:text-sm leading-relaxed text-primary-dark/80">
                        Consider this the README.md for your 48-hour sprint. Pick a question to read the answer.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    <div
                        ref={listRef}
                        data-lenis-prevent
                        className="relative lg:col-span-5 flex flex-col gap-3 max-h-[340px] lg:max-h-[520px] overflow-y-auto overscroll-contain p-1.5 pr-2.5 [scrollbar-width:thin] [scrollbar-color:var(--color-primary-dark)_transparent]"
                    >
                        {FAQ_ITEMS.map((item, i) => {
                            const isActive = i === active;
                            return (
                                <button
                                    key={item.id}
                                    ref={(el) => {
                                        itemRefs.current[i] = el;
                                    }}
                                    type="button"
                                    onClick={() => setActive(i)}
                                    aria-pressed={isActive}
                                    className={`faq-item group flex items-center gap-3.5 rounded-2xl border-2 border-primary-dark px-4 py-3.5 text-left transition-all duration-150 cursor-pointer ${isActive
                                        ? "bg-secondary text-primary-dark shadow-[4px_4px_0px_var(--color-primary-dark)] -translate-x-0.5 -translate-y-0.5"
                                        : "bg-white text-primary-dark shadow-[3px_3px_0px_var(--color-primary-dark)] hover:bg-secondary/25"
                                        }`}
                                >
                                    <span
                                        className={`inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-primary-dark font-mono text-xs font-bold transition-colors ${isActive
                                            ? "bg-primary-dark text-secondary"
                                            : "bg-primary text-secondary"
                                            }`}
                                    >
                                        {item.id}
                                    </span>
                                    <span className="text-sm sm:text-base font-bold leading-snug">
                                        {item.question}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="faq-panel lg:col-span-7 lg:sticky lg:top-24">
                        <div className="flex flex-col justify-between h-[440px] sm:h-[460px] lg:h-[520px] rounded-3xl border-2 border-primary-dark bg-primary text-primary-light p-6 sm:p-10 shadow-[8px_8px_0px_var(--color-primary-dark)] overflow-hidden">
                            <div
                                ref={panelRef}
                                data-lenis-prevent
                                className="flex-1 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin] [scrollbar-color:var(--color-secondary)_transparent]"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <span className="font-mono text-6xl sm:text-8xl font-black leading-none text-secondary select-none">
                                        {current.id}
                                    </span>
                                    <span className="rounded-full border-2 border-primary-dark bg-secondary px-3 py-1 font-mono text-xs font-bold text-primary-dark shadow-[2px_2px_0px_var(--color-primary-dark)]">
                                        QUERY #{current.id}
                                    </span>
                                </div>
                                <h3 className="mt-6 text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight text-primary-light">
                                    {current.question}
                                </h3>
                                <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-primary-light/90">
                                    {current.answer}
                                </p>
                            </div>

                            <div className="mt-6 pt-6 border-t border-primary-light/20 shrink-0">
                                <div className="flex gap-1.5 mb-6">
                                    {FAQ_ITEMS.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setActive(i)}
                                            aria-label={`Go to question ${i + 1}`}
                                            className={`faq-progress h-2.5 flex-1 rounded-sm border border-primary-dark transition-colors duration-200 cursor-pointer ${i <= active
                                                ? "bg-secondary"
                                                : "bg-primary-light/15 hover:bg-primary-light/30"
                                                }`}
                                        />
                                    ))}
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs font-bold tracking-wider text-primary-light/80">
                                        {`${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
                                    </span>
                                    <div className="flex gap-3">
                                        <button
                                            type="button"
                                            onClick={() => go(-1)}
                                            aria-label="Previous question"
                                            className="h-11 w-11 rounded-full border-2 border-primary-dark bg-primary-light text-primary-dark font-bold shadow-[3px_3px_0px_var(--color-primary-dark)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_var(--color-primary-dark)] transition-all cursor-pointer flex justify-center items-center"
                                        >
                                            <ArrowLeftIcon />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => go(1)}
                                            aria-label="Next question"
                                            className="h-11 w-11 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark font-bold shadow-[3px_3px_0px_var(--color-primary-dark)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_var(--color-primary-dark)] transition-all cursor-pointer flex justify-center items-center"
                                        >
                                            <ArrowRightIcon />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSec;
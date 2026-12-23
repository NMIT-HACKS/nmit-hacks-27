"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stack from "../components/Stack";

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
    {
        id: "01",
        question: "What is NMIT Hacks?",
        answer:
            "NMIT Hacks is a 24-to-48-hour hackathon where you turn your ideas into working prototypes. It's all about creativity, teamwork, and solving real-world problems. Bring your ideas and build something awesome!",
    },
    {
        id: "02",
        question: "Is NMIT Hacks an online or offline event?",
        answer:
            "NMIT Hacks is completely offline at the NMIT campus. Bring your laptops, connect with mentors, and enjoy the full in-person experience!",
    },
    {
        id: "03",
        question: "Who can participate?",
        answer:
            "Any college or university student is welcome, whether this is your first hackathon or your tenth. All you need is an idea, team spirit, and the excitement to build!",
    },
    {
        id: "04",
        question: "How can I be a part of NMIT Hacks?",
        answer:
            "Head over to our registration link, fill in your details, and you're set. Keep an eye on our website and socials for updates!",
    },
    {
        id: "05",
        question: "Can I participate individually, or do I need a team?",
        answer:
            "Both are welcome! You can go solo or form a team of up to 4 members total.",
    },
    {
        id: "06",
        question: "Is there any registration fee to participate in NMIT Hacks?",
        answer:
            "Not at all. Participation is completely free! Food, refreshments, and event facilities will also be provided.",
    },
    {
        id: "07",
        question: "Do I need to be good at coding to participate?",
        answer:
            "Not necessarily! Designing, researching, problem-solving, and presenting are just as valuable, so beginners and non-coders are completely welcome.",
    },
    {
        id: "08",
        question: "Can I start working on my project before the hackathon?",
        answer:
            "You can brainstorm ideas and do research beforehand, but actual building and coding start only when the hacking period officially begins.",
    },
    {
        id: "09",
        question: "What should I bring to the hackathon?",
        answer:
            "Bring your laptop, charger, valid college ID, and personal essentials to stay comfortable. We'll share any extra instructions before the event!",
    },
    {
        id: "10",
        question: "Will food and sleeping arrangements be provided?",
        answer:
            "Yes! Food, refreshments, and designated resting areas will be provided throughout the event so you can recharge and keep building.",
    },
    {
        id: "11",
        question: "Who owns the project we build during the hackathon?",
        answer:
            "You and your team retain full ownership of everything you build. Just submit your project details and repository link for evaluation as per the guidelines.",
    },
];

const FlipCard = ({ item }: { item: FAQItem }) => {
    const [flipped, setFlipped] = useState(false);

    const toggle = () => setFlipped((prev) => !prev);

    const face =
        "absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-primary-dark p-6 sm:p-8 shadow-[8px_8px_0px_var(--color-primary-dark)] transition-all duration-150 ease-out group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-[4px_4px_0px_var(--color-primary-dark)] group-active:translate-x-2 group-active:translate-y-2 group-active:shadow-none [backface-visibility:hidden]";

    return (
        <div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`${item.question}. Click to flip.`}
            onClick={toggle}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle();
                }
            }}
            className="group relative h-full w-full cursor-pointer select-none outline-none [perspective:1200px]"
        >
            <div
                className="relative h-[calc(100%-10px)] w-[calc(100%-10px)] transition-transform duration-500 ease-out [transform-style:preserve-3d]"
                style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}
            >
                {/* Front: question */}
                <div className={`${face} bg-primary text-primary-light`}>
                    <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full border-2 border-primary-dark bg-secondary px-3 py-0.5 font-mono text-xs font-bold text-primary-dark">
                            {item.id}
                        </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                        {item.question}
                    </h3>

                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-secondary">
                        Click to flip
                    </span>
                </div>

                {/* Back: answer */}
                <div
                    className={`${face} bg-secondary text-primary-dark`}
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full border-2 border-primary-dark bg-primary-dark px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-secondary">
                            Answer
                        </span>
                        <span className="font-mono text-xs font-bold">{item.id}</span>
                    </div>

                    <div className="overflow-y-auto border-l-4 border-primary-dark pl-4">
                        <p className="font-sans text-sm sm:text-base leading-relaxed">
                            {item.answer}
                        </p>
                    </div>

                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-70">
                        Click to flip back
                    </span>
                </div>
            </div>
        </div>
    );
};

const FAQSec = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: { trigger: section, start: "top 85%", once: true },
            });

            tl.fromTo(
                ".faq-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            ).fromTo(
                ".faq-stack",
                { autoAlpha: 0, y: 40 },
                { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform" },
                "-=0.3"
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
            id="faq"
            aria-labelledby="faq-heading"
            className="relative bg-primary-light text-primary-dark py-16 md:py-24 px-5 sm:px-8 lg:px-14"
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Left: header */}
                <div className="text-center lg:text-left">
                    <span className="faq-intro inline-flex rounded-full border-2 border-primary-dark bg-secondary px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-5 shadow-[2px_2px_0px_var(--color-primary-dark)]">
                        No Jargon
                    </span>
                    <h2
                        id="faq-heading"
                        className="faq-intro text-6xl sm:text-7xl font-black tracking-tighter leading-[0.9]"
                    >
                        FAQs
                    </h2>
                    <p className="faq-intro mt-5 mx-auto lg:mx-0 max-w-md font-mono text-xs sm:text-sm leading-relaxed text-primary-dark/80">
                        Quick answers before the countdown starts. Flip a card to find out more.
                    </p>

                    <div className="faq-intro mt-8 flex flex-wrap justify-center lg:justify-start gap-2.5">
                        <span className="rounded-full border-2 border-primary-dark bg-white px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_var(--color-primary-dark)]">
                            Click to Flip
                        </span>
                        <span className="rounded-full border-2 border-primary-dark bg-white px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_var(--color-primary-dark)]">
                            Drag to Skip
                        </span>
                    </div>
                </div>

                {/* Right: stack */}
                <div className="faq-stack relative mx-auto w-full max-w-sm h-[340px] sm:h-[380px]">
                    <Stack
                        visible={4}
                        spread={0.6}
                        depth={0.5}
                        radius={24}
                        shadow={false}
                        cards={FAQ_ITEMS.map((item) => (
                            <FlipCard key={item.id} item={item} />
                        ))}
                    />
                </div>
            </div>
        </section>
    );
};

export default FAQSec;
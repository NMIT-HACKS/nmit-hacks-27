"use client";

import { useState } from "react";
import DownArrowIcon from "../svgFiles/DownArrowIcon";
import CloseIcon from "../svgFiles/CloseIcon";
import PlusIcon from "../svgFiles/PlusIcon";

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
        answer: "A team can have a maximum of 4 participants. We also accept individual registrations from the Tony Starks out there.",
    },
    {
        id: "06",
        question: "Is there a registration fee?",
        answer: "Just like an open-wifi, our hub of new connections costs only ₹FREE! Join in and code away with our worry-free hospitality!",
    },
    {
        id: "07",
        question: "Is there free WiFi?",
        answer: "We believe that strong connections help bring out global change. So, yes! WiFi is on us!",
    },
    {
        id: "08",
        question: "Do I have to give a project demo?",
        answer: "Yes. Teams have to demonstrate the working of their project before the jury. After all, reviews are a fundamental part of any project!",
    },
    {
        id: "09",
        question: "What is the evaluation criteria?",
        answer: "An independent jury will score the participants based on the relevance, feasibility, implementation, presentation, and creativity of their project.",
    },
    {
        id: "10",
        question: "Can I submit a pre-existing project?",
        answer: "No. That would be grounds for disqualification. Conception of new ideas is the aim of this collab so follow the spirit!",
    },
    {
        id: "11",
        question: "How would you ensure that the projects haven't been repeated?",
        answer: "GitHub repositories of your team's project will have to be set to \"public\" (before, during and after the hackathon) so your idea could maybe become the spark needed to ignite a newer idea, all in real-time, with every update!",
    },
    {
        id: "12",
        question: "Will food be provided during the hackathon?",
        answer: "Yes, food will be provided during hackathon hours to keep your energy flowing and ideas growing!",
    },
    {
        id: "13",
        question: "Will accommodation be arranged for participants?",
        answer: "Yes, accommodation will be provided so you can stay connected, collaborate without limits and co-create change throughout the event.",
    },
];

const INITIAL_VISIBLE_COUNT = 6;

const FAQSec = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [showAll, setShowAll] = useState(false);

    const primaryItems = FAQ_ITEMS.slice(0, INITIAL_VISIBLE_COUNT);
    const extraItems = FAQ_ITEMS.slice(INITIAL_VISIBLE_COUNT);
    const hasExtraItems = extraItems.length > 0;

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    const handleToggleShowAll = () => {
        setShowAll((prev) => {
            const next = !prev;
            if (!next && openIndex !== null && openIndex >= INITIAL_VISIBLE_COUNT) {
                setOpenIndex(null);
            }
            return next;
        });
    };

    const renderFaqItem = (item: FAQItem, index: number, isFocusable = true) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
            <div
                key={item.id}
                className={`rounded-2xl border-2 border-primary-dark transition-all duration-150 ${isOpen
                    ? "bg-white shadow-[6px_6px_0px_0px_#0F0B14]"
                    : "bg-primary-light hover:bg-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#0F0B14]"
                    }`}
            >
                <button
                    id={buttonId}
                    type="button"
                    tabIndex={isFocusable ? 0 : -1}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="w-full flex items-start gap-4 sm:gap-5 p-5 sm:p-6 text-left cursor-pointer"
                >
                    <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-primary-dark text-lg font-bold leading-none transition-colors duration-150 ${isOpen
                            ? "bg-primary-dark text-secondary"
                            : "bg-secondary text-primary-dark"
                            }`}
                    >
                        {isOpen ? <CloseIcon /> : <PlusIcon />}
                    </span>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                                {`${item.id}`}
                            </span>
                        </div>
                        <span className="mt-0.5 block text-base sm:text-lg font-bold leading-snug text-primary-dark">
                            {item.question}
                        </span>
                    </div>
                </button>

                <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-6 pl-[4.25rem] sm:pl-[4.75rem]">
                            <div className="border-t-2 border-dashed border-primary-dark/20 pt-3.5 text-sm sm:text-[15px] leading-relaxed text-primary-dark/80">
                                {item.answer}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className="relative bg-primary-light text-primary-dark border-t-2 border-primary-dark py-20 sm:py-28 px-5 sm:px-8 lg:px-14 overflow-x-clip"
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                    <div className="flex flex-wrap items-center gap-3 relative">
                        <span className="absolute top-1 -left-10 -rotate-8 rounded-full border-2 border-primary-dark bg-primary text-primary-light px-3 py-0.5 text-[11px] font-bold tracking-wider uppercase shadow-[2px_2px_0px_0px_#0F0B14]">
                            NO JARGON
                        </span>
                    </div>

                    <h2
                        id="faq-heading"
                        className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.05] text-primary-dark"
                    >
                        Frequently asked{" "}
                        <span className="relative inline-block">
                            <span className="relative z-10">Questions</span>
                            <span
                                aria-hidden="true"
                                className="absolute left-0 bottom-0 h-2 w-full bg-secondary -rotate-2 z-0 border rounded-full border-primary-dark"
                            />
                        </span>
                    </h2>

                    <p className="mt-5 text-sm sm:text-base text-primary-dark/75 leading-relaxed max-w-sm">
                        Consider this the README.md for your 48-hour sprint. Common questions compiled in one place so you can spend less time guessing and more time building things.
                    </p>
                </div>

                <div className="lg:col-span-7">
                    <div className="space-y-3.5">
                        {primaryItems.map((item, index) => renderFaqItem(item, index))}
                    </div>

                    {hasExtraItems && (
                        <>
                            <div
                                id="faq-more-panel"
                                aria-hidden={!showAll}
                                className={`-mx-2 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showAll
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <div className="px-2 pt-3.5 pb-2 space-y-3.5">
                                        {extraItems.map((item, idx) =>
                                            renderFaqItem(item, INITIAL_VISIBLE_COUNT + idx, showAll)
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between gap-4">
                                <button
                                    type="button"
                                    aria-expanded={showAll}
                                    aria-controls="faq-more-panel"
                                    onClick={handleToggleShowAll}
                                    className="group inline-flex items-center gap-3 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-5 py-2.5 text-sm font-bold tracking-wide shadow-[4px_4px_0px_0px_#0F0B14] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#0F0B14] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none cursor-pointer"
                                >
                                    <span>{showAll ? "shrink" : "more question?"}</span>
                                    <span
                                        aria-hidden="true"
                                        className={`inline-flex h-6 w-6 size-4 items-center justify-center rounded-full border border-primary-dark bg-primary-dark text-secondary text-xs transition-transform duration-300 ease-out ${showAll ? "rotate-180" : "rotate-0"
                                            }`}
                                    >
                                        <DownArrowIcon />
                                    </span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FAQSec;
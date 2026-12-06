"use client";

import { useEffect, useRef, useState } from "react";

const editions = [
    {
        year: "2025",
        title: "NMIT Hacks — Edition 2025",
        theme: "INNOVATE. BUILD. INSPIRE.",
        description:
            "A journey of creativity, collaboration and innovation. Bringing together passionate minds to turn ideas into reality.",
    },
    {
        year: "2024",
        title: "NMIT Hacks — Edition 2024",
        theme: "THINK BEYOND LIMITS.",
        description:
            "An exciting edition filled with problem-solving, teamwork and innovative ideas.",
    },
    {
        year: "2023",
        title: "NMIT Hacks — Edition 2023",
        theme: "WHERE IDEAS COME ALIVE.",
        description:
            "A celebration of technology, creativity and the spirit of building something meaningful.",
    },
];

const PastTimelineSec = () => {
    const [visibleItems, setVisibleItems] = useState<number[]>([]);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(
                            (entry.target as HTMLElement).dataset.index
                        );

                        setVisibleItems((prev) =>
                            prev.includes(index) ? prev : [...prev, index]
                        );
                    }
                });
            },
            { threshold: 0.2 }
        );

        itemRefs.current.forEach((item) => {
            if (item) observer.observe(item);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#0F0B14] px-6 py-24 text-[#F7F4EE] md:px-16">

            {/* Heading */}
            <div className="mx-auto mb-20 max-w-3xl text-center">
                <p className="mb-4 text-sm font-semibold tracking-[0.4em] text-[#FFB458]">
                    OUR LEGACY
                </p>

                <h2 className="text-4xl font-bold md:text-6xl">
                    THE JOURNEY
                    <span className="text-[#FFB458]"> SO FAR.</span>
                </h2>

                <p className="mt-5 text-gray-400">
                    Every edition has a story. Explore the milestones that
                    shaped our journey.
                </p>
            </div>

            {/* Timeline */}
            <div className="relative mx-auto max-w-5xl">

                {/* Vertical line */}
                <div className="absolute left-4 top-0 h-full w-[2px] bg-[#3B146B] md:left-1/2 md:-translate-x-1/2" />

                {editions.map((edition, index) => (
                    <div
                        key={edition.year}
                        ref={(el) => {
                            itemRefs.current[index] = el;
                        }}
                        data-index={index}
                        className={`relative mb-20 flex flex-col gap-8 pl-12 transition-all duration-700 md:w-1/2 md:pl-0 ${
                            index % 2 === 0
                                ? "md:mr-auto md:flex-row-reverse md:pr-16"
                                : "md:ml-auto md:pl-16"
                        } ${
                            visibleItems.includes(index)
                                ? "translate-y-0 opacity-100"
                                : "translate-y-12 opacity-0"
                        }`}
                    >
                        {/* Timeline dot */}
                        <div className="absolute left-[9px] top-6 z-10 h-5 w-5 rounded-full border-4 border-[#FFB458] bg-[#0F0B14] md:-right-[10px] md:left-auto md:translate-x-1/2"
                            style={
                                index % 2 !== 0
                                    ? { left: "-10px", right: "auto" }
                                    : {}
                            }
                        />

                        {/* Edition card */}
                        <div className="w-full overflow-hidden rounded-2xl border border-[#3B146B] bg-[#171020] transition duration-300 hover:-translate-y-2 hover:border-[#FFB458]">

                            {/* Image placeholder */}
                            <div className="flex h-52 items-center justify-center bg-gradient-to-br from-[#3B146B] to-[#0F0B14]">
                                <div className="text-center">
                                    <p className="text-5xl font-black text-[#FFB458]">
                                        {edition.year}
                                    </p>
                                    <p className="mt-2 text-xs tracking-[0.3em] text-gray-300">
                                        EDITION IMAGE
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-7">
                                <p className="mb-3 text-sm font-bold tracking-widest text-[#FFB458]">
                                    {edition.theme}
                                </p>

                                <h3 className="mb-4 text-2xl font-bold">
                                    {edition.title}
                                </h3>

                                <p className="leading-7 text-gray-400">
                                    {edition.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <p className="mt-10 text-center text-sm tracking-widest text-[#FFB458]">
                AND THE JOURNEY CONTINUES...
            </p>
        </section>
    );
};

export default PastTimelineSec;
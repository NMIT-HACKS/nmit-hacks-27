"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CurvedStepArrow from "../svgFiles/CurvedStepArrow";
import SparkleIcon from "../svgFiles/SparkleIcon";
import SponsorChart from "../svgFiles/SponsorChart";
import DownloadIcon from "../svgFiles/DownloadIcon";
import SponsorFormModal from "../components/SponsorFormModal";

const SLABS = [
    {
        num: "01",
        name: "Silver",
        price: "₹25,000",
        logoSize: "S",
        tag: "ESSENTIAL",
        card: "bg-white text-primary-dark shadow-[4px_4px_0px_#0F0B14] lg:-rotate-1",
        badge: "bg-primary-light text-primary-dark border-primary-dark",
        numColor: "text-primary-dark",
        divider: "border-primary-dark/15",
        footer: "bg-primary-light border-2 border-primary-dark text-primary-dark",
        perks: [
            "Logo on brochure, site & banner (S)",
            "Social media broadcast",
            "Promotional table at the event",
            "Branding on associated channels",
            "Option to judge in person",
        ],
    },
    {
        num: "02",
        name: "Gold",
        price: "₹35,000",
        logoSize: "M",
        tag: "POPULAR",
        card: "bg-primary-light text-primary-dark shadow-[5px_5px_0px_#0F0B14] lg:rotate-1",
        badge: "bg-secondary text-primary-dark border-primary-dark",
        numColor: "text-primary",
        divider: "border-primary-dark/15",
        footer: "bg-secondary border-2 border-primary-dark text-primary-dark",
        perks: [
            "Everything in Silver + Logo (M)",
            "Sponsor shout-out during event",
            "Send mentors to the event",
            "Conduct a workshop or session",
        ],
    },
    {
        num: "03",
        name: "Platinum",
        price: "₹50,000",
        logoSize: "L",
        tag: "RECRUITER",
        card: "bg-secondary text-primary-dark shadow-[6px_6px_0px_#0F0B14] lg:-rotate-1",
        badge: "bg-primary-dark text-secondary border-primary-dark",
        numColor: "text-primary-dark",
        divider: "border-primary-dark/20",
        footer: "bg-primary-dark text-primary-light",
        perks: [
            "Everything in Gold + Logo (L)",
            "Distribute swags & exclusive standee",
            "Send recruiters & offer internships",
            "Distribute company brochures",
        ],
    },
    {
        num: "04",
        name: "Diamond",
        price: "₹75,000",
        logoSize: "XL",
        tag: "TITLE CO-HOST",
        card: "bg-primary text-primary-light shadow-[8px_8px_0px_#0F0B14] lg:rotate-1",
        badge: "bg-secondary text-primary-dark border-primary-dark",
        numColor: "text-secondary",
        divider: "border-primary-light/20",
        footer: "bg-primary-dark/60 border border-primary-light/20 text-primary-light",
        perks: [
            "Everything in Platinum + Logo (XL)",
            "NMIT Hacks Powered By [YOU]",
            "Conduct one-on-one interviews",
            "Priority campus hiring & keynote",
        ],
    },
];

const PreSponsorshipSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [isSponsorModalOpen, setIsSponsorModalOpen] = useState(false);

    useEffect(() => {
        const handleOpenModal = () => setIsSponsorModalOpen(true);
        window.addEventListener("open-sponsor-modal", handleOpenModal);
        return () => window.removeEventListener("open-sponsor-modal", handleOpenModal);
    }, []);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const slabs = Array.from(
                section.querySelectorAll<HTMLElement>(".sponsor-slab")
            );
            const arrows = Array.from(
                section.querySelectorAll<HTMLElement>(".sponsor-arrow")
            );

            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    once: true,
                },
            });

            tl.fromTo(
                ".sponsor-intro, .sponsor-cta",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            );

            slabs.forEach((slab, i) => {
                tl.fromTo(
                    slab,
                    { autoAlpha: 0, y: 40 },
                    { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform" },
                    i === 0 ? "-=0.3" : "-=0.1"
                );

                const arrow = arrows[i];
                if (arrow && window.getComputedStyle(arrow).display !== "none") {
                    tl.fromTo(
                        arrow,
                        { autoAlpha: 0, scale: 0.5 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 0.4,
                            ease: "back.out(2)",
                            clearProps: "transform",
                        },
                        "-=0.1"
                    );
                }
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
            id="sponsor-slabs"
            className="relative bg-primary-light text-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-x-clip"
        >
            <div className="max-w-7xl mx-auto relative">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div className="relative max-w-2xl">
                        <span className="sponsor-intro inline-block rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                            PARTNER WITH US
                        </span>
                        <h2 className="sponsor-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Back the developers
                            <br />
                            shaping what's next.
                        </h2>
                        <p className="sponsor-intro mt-4 font-sans text-sm sm:text-base text-primary-dark/75 max-w-lg leading-relaxed">
                            Put your APIs, tools, and brand in front of 9,000+ applicants and 3.5L+ social reach during our 48-hour 10th Edition sprint at NMIT Bengaluru.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <a
                            href="/assets/brochure.pdf"
                            download="NMIT-Hacks-27-Brochure.pdf"
                            className="sponsor-cta w-fit inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#0F0B14] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#0F0B14] active:translate-x-1 active:translate-y-1 active:shadow-none"
                        >
                            <span>Download Brochure</span>
                            <span><DownloadIcon /></span>
                        </a>

                        <button
                            type="button"
                            onClick={() => setIsSponsorModalOpen(true)}
                            className="sponsor-cta w-fit inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#FFB458] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFB458] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
                        >
                            <span>Become a Sponsor</span>
                            <span>↗</span>
                        </button>
                    </div>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
                    <CurvedStepArrow className="sponsor-arrow hidden xl:block w-14 h-8 text-primary-dark absolute -top-6 left-[23%] z-10 pointer-events-none" />
                    <CurvedStepArrow className="sponsor-arrow hidden xl:block w-14 h-8 text-primary-dark absolute -top-6 left-[48%] z-10 pointer-events-none" />
                    <CurvedStepArrow className="sponsor-arrow hidden xl:block w-14 h-8 text-primary-dark absolute -top-6 left-[73%] z-10 pointer-events-none" />
                    {SLABS.map((slab) => (
                        <div
                            key={slab.name}
                            className={`sponsor-slab relative rounded-3xl border-2 border-primary-dark p-6 flex flex-col justify-between transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${slab.card}`}
                        >
                            <div>
                                <div className="flex items-start justify-between gap-2">
                                    <span className={`text-5xl font-black leading-none tracking-tight ${slab.numColor}`}>
                                        {slab.num}
                                    </span>
                                    <span className={`rounded-full border-2 px-3 py-1 text-xs font-bold ${slab.badge}`}>
                                        {slab.price}
                                    </span>
                                </div>

                                <div className="mt-5 flex items-center justify-between gap-2">
                                    <h3 className="text-2xl font-bold leading-none">{slab.name}</h3>
                                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-75">
                                        {slab.tag}
                                    </span>
                                </div>

                                <ul className={`mt-5 pt-4 border-t-2 border-dashed space-y-2.5 ${slab.divider}`}>
                                    {slab.perks.map((perk) => (
                                        <li key={perk} className="flex items-start gap-2 font-sans text-xs sm:text-[13px] leading-snug">
                                            <SparkleIcon className="size-3 shrink-0 mt-0.5 text-current opacity-80" />
                                            <span>{perk}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {slab.name === "Diamond" ? (
                                <div className={`mt-6 rounded-xl p-3 ${slab.footer}`}>
                                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">
                                        <span>Max Visibility</span>
                                    </div>
                                    <SponsorChart />
                                </div>
                            ) : ""}
                        </div>
                    ))}
                </div>
            </div>

            <SponsorFormModal
                isOpen={isSponsorModalOpen}
                onClose={() => setIsSponsorModalOpen(false)}
            />
        </section>
    );
};

export default PreSponsorshipSec;
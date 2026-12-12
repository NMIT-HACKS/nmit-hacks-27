"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlackboardLogo from "../svgFiles/sponsorLogos/BlackboardLogo";
import DevfolioLogo from "../svgFiles/sponsorLogos/DevfolioLogo";
import ElevenlabLogo from "../svgFiles/sponsorLogos/ElevenlabLogo";
import FeatherlessLogo from "../svgFiles/sponsorLogos/FeatherlessLogo";
import GeminiLogo from "../svgFiles/sponsorLogos/GeminiLogo";
import GithubLogo from "../svgFiles/sponsorLogos/GithubLogo";
import HackcultureLogo from "../svgFiles/sponsorLogos/HackcultureLogo";
import LogitechLogo from "../svgFiles/sponsorLogos/LogitechLogo";
import MLHLogo from "../svgFiles/sponsorLogos/MLHLogo";
import MonogdbLogo from "../svgFiles/sponsorLogos/MonogdbLogo";
import N8nLogo from "../svgFiles/sponsorLogos/N8nLogo";
import OscodeLogo from "../svgFiles/sponsorLogos/OscodeLogo";
import RenderLogo from "../svgFiles/sponsorLogos/RenderLogo";
import SnowflakeLogo from "../svgFiles/sponsorLogos/SnowflakeLogo";
import SolanaLogo from "../svgFiles/sponsorLogos/SolanaLogo";
import ThedevarmyLogo from "../svgFiles/sponsorLogos/ThedevarmyLogo";
import VultrLogo from "../svgFiles/sponsorLogos/VultrLogo";

const DIAMOND_SPONSOR = {
    name: "ABC1",
    short: "LOGO",
    note: "Co-hosting the 10th Edition and powering GPU & cloud credits for every finalist team.",
    href: "#contact",
};

const PLATINUM_SPONSORS = [
    { name: "ABC2", short: "LOGO", role: "AI Data & Retrieval Partner", href: "#contact" },
    { name: "ABC3", short: "LOGO", role: "Web3 & DevTools Partner", href: "#contact" },
];

const GOLD_SPONSORS = [
    { name: "ABC4", short: "LOGO", role: "Realtime Backend", href: "#contact" },
    { name: "ABC5", short: "LOGO", role: "CI/CD & Hosting", href: "#contact" },
    { name: "ABC6", short: "LOGO", role: "Security & Auth", href: "#contact" },
];

const SILVER_SPONSORS = [
    { name: "ABC7", short: "LOGO", href: "#contact" },
    { name: "ABC8", short: "LOGO", href: "#contact" },
    { name: "ABC9", short: "LOGO", href: "#contact" },
    { name: "ABC10", short: "LOGO", href: "#contact" },
];

const PAST_SPONSORS = [
    { name: "GitHub", Logo: GithubLogo },
    { name: "", Logo: MLHLogo },
    { name: "", Logo: DevfolioLogo },
    { name: "Solana", Logo: SolanaLogo },
    { name: "MongoDB", Logo: MonogdbLogo },
    { name: "Gemini", Logo: GeminiLogo },
    { name: "Snowflake", Logo: SnowflakeLogo },
    { name: "Render", Logo: RenderLogo },
    { name: "Vultr", Logo: VultrLogo },
    { name: "Logitech", Logo: LogitechLogo },
    { name: "ElevenLabs", Logo: ElevenlabLogo },
    { name: "n8n", Logo: N8nLogo },
    { name: "Featherless", Logo: FeatherlessLogo },
    { name: "", Logo: HackcultureLogo },
    { name: "", Logo: BlackboardLogo },
    { name: "OSCode", Logo: OscodeLogo },
    { name: "TheDevArmy", Logo: ThedevarmyLogo },
    { name: "Yellow Hills AI", Logo: "" },
    { name: "Give My Certificate", Logo: "" },
    { name: "HulChul.in", Logo: "" },
    { name: ".xyz", Logo: "" },
    { name: "appwrite", Logo: "" },
];

const SponsorsSec = () => {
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
                ".sponsor-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                .fromTo(
                    ".sponsor-label",
                    { autoAlpha: 0, x: -16 },
                    { autoAlpha: 1, x: 0, stagger: 0.08, duration: 0.5, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".sponsor-diamond",
                    { autoAlpha: 0, y: 40, scale: 0.98 },
                    { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".sponsor-card",
                    { autoAlpha: 0, y: 30 },
                    { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.6, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".sponsor-past",
                    { autoAlpha: 0, scale: 0.85 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        stagger: 0.03,
                        duration: 0.4,
                        ease: "back.out(2)",
                        clearProps: "transform",
                    },
                    "-=0.2"
                );
        }, section);

        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="sponsors"
            className="bg-primary-light text-primary-dark border-t-2 border-primary-dark pt-20 md:pt-28"
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-14">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="sponsor-intro inline-block rounded-full border-2 border-primary-dark bg-secondary px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                            OUR SPONSORS
                        </span>
                        <h2 className="sponsor-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Powered by teams
                            <br />
                            backing the build.
                        </h2>
                    </div>
                    <p className="sponsor-intro max-w-sm font-sans text-sm sm:text-base text-primary-dark/75 leading-relaxed">
                        Industry leaders and developer platforms fueling NMIT Hacks 10th Edition with mentorship, APIs, and prizes.
                    </p>
                </div>

                <div className="mb-12">
                    <div className="sponsor-label flex items-center gap-3 mb-4">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            {"DIAMOND SPONSOR"}
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                    </div>

                    <a
                        href={DIAMOND_SPONSOR.href}
                        className="sponsor-diamond group block rounded-3xl border-2 border-primary-dark bg-primary text-primary-light p-7 sm:p-10 shadow-[8px_8px_0px_#0F0B14] transition-all duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#0F0B14]"
                    >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                            <div className="flex items-start sm:items-center gap-5">
                                <span className="inline-flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-primary-dark bg-secondary text-primary-dark text-2xl sm:text-3xl font-black shadow-[4px_4px_0px_#0F0B14]">
                                    {DIAMOND_SPONSOR.short}
                                </span>
                                <div>
                                    <span className="inline-block rounded-full bg-primary-dark text-secondary px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest border border-secondary/40">
                                        PRESENTING PARTNER
                                    </span>
                                    <h3 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight leading-none">
                                        {DIAMOND_SPONSOR.name}
                                    </h3>
                                    <p className="mt-2 font-sans text-sm sm:text-base text-primary-light/80 max-w-xl">
                                        {DIAMOND_SPONSOR.note}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3 shrink-0">
                                <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-5 py-2.5 text-xs font-bold shadow-[3px_3px_0px_#0F0B14] group-hover:translate-x-0.5 transition-transform">
                                    Partner Spotlight ↗
                                </span>
                            </div>
                        </div>
                    </a>
                </div>

                <div className="mb-12">
                    <div className="sponsor-label flex items-center gap-3 mb-4">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            {"PLATINUM SPONSORS"}
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {PLATINUM_SPONSORS.map((sponsor) => (
                            <a
                                key={sponsor.name}
                                href={sponsor.href}
                                className="sponsor-card group rounded-3xl border-2 border-primary-dark bg-secondary text-primary-dark p-6 sm:p-8 min-h-44 flex flex-col justify-between shadow-[6px_6px_0px_#0F0B14] transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0F0B14]"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-primary-dark bg-primary-dark text-secondary text-base font-black">
                                        {sponsor.short}
                                    </span>
                                    <span className="rounded-full border border-primary-dark bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                                        PLATINUM
                                    </span>
                                </div>

                                <div className="mt-6 flex items-end justify-between gap-4">
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
                                            {sponsor.name}
                                        </h3>
                                        <p className="mt-2 font-sans text-xs sm:text-sm text-primary-dark/80 font-medium">
                                            {sponsor.role}
                                        </p>
                                    </div>
                                    <span className="text-lg font-bold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                                        ↗
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mb-12">
                    <div className="sponsor-label flex items-center gap-3 mb-4">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            {"GOLD SPONSORS"}
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {GOLD_SPONSORS.map((sponsor) => (
                            <a
                                key={sponsor.name}
                                href={sponsor.href}
                                className="sponsor-card group rounded-2xl border-2 border-primary-dark bg-white text-primary-dark p-5 sm:p-6 flex flex-col justify-between min-h-34 shadow-[4px_4px_0px_#0F0B14] transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#0F0B14]"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-primary-dark bg-primary text-secondary text-xs font-bold">
                                        {sponsor.short}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-dark/60">
                                        GOLD
                                    </span>
                                </div>

                                <div className="mt-5 flex items-end justify-between gap-2">
                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-none">
                                            {sponsor.name}
                                        </h3>
                                        <p className="mt-1.5 font-sans text-xs text-primary-dark/70">
                                            {sponsor.role}
                                        </p>
                                    </div>
                                    <span className="text-sm font-bold text-primary group-hover:translate-x-0.5 transition-transform">
                                        ↗
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="pb-20">
                    <div className="sponsor-label flex items-center gap-3 mb-4">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                            {"SILVER SPONSORS"}
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {SILVER_SPONSORS.map((sponsor) => (
                            <a
                                key={sponsor.name}
                                href={sponsor.href}
                                className="sponsor-card group rounded-xl border-2 border-primary-dark bg-primary-light px-4 py-3.5 flex items-center justify-between gap-3 transition-all duration-150 hover:bg-white hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#0F0B14]"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-primary-dark bg-primary-dark/10 text-[10px] font-bold">
                                        {sponsor.short}
                                    </span>
                                    <span className="text-sm font-bold truncate">{sponsor.name}</span>
                                </div>
                                <span className="text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                                    ↗
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-primary-dark text-primary-light border-t-2 border-primary-dark py-16 sm:py-20 px-5 sm:px-8 lg:px-14">
                <div className="max-w-5xl mx-auto">
                    <p className="sponsor-intro text-center text-xs uppercase tracking-[0.22em] text-primary-light/50 mb-10">
                        Our Past Sponsors & Community Partners
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                        {PAST_SPONSORS.map(({ name, Logo }, idx) => {
                            const trimmedName = name?.trim();
                            const hasLogo = typeof Logo === "function";

                            if (!trimmedName && !hasLogo) return null;

                            return (
                                <div
                                    key={trimmedName || `past-sponsor-${idx}`}
                                    className="sponsor-past inline-flex items-center gap-3 rounded-xl bg-primary-light text-primary-dark px-4 py-2.5 grayscale opacity-75 hover:opacity-100 transition-opacity duration-200 select-none"
                                >
                                    {hasLogo && (
                                        <span className="inline-flex items-center justify-center shrink-0 [&_svg]:h-6 [&_svg]:w-auto [&_svg]:max-w-24">
                                            <Logo />
                                        </span>
                                    )}
                                    {trimmedName && (
                                        <span className="text-xs sm:text-sm font-bold tracking-tight">
                                            {trimmedName}
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SponsorsSec;
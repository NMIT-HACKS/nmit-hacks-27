"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SparkleIcon from "../svgFiles/SparkleIcon";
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
import CodeCraftersLogo from "../svgFiles/sponsorLogos/CodeCraftersLogo";
import XyzLogo from "../svgFiles/sponsorLogos/XyzLogo";
import YellowAiLogo from "../svgFiles/sponsorLogos/YellowAiLogo";
import GiveMyCertificateLogo from "../svgFiles/sponsorLogos/GiveMyCertificateLogo";
import TopRightArrowIcon from "../svgFiles/TopRightArrowIcon";
import AppwriteLogo from "../svgFiles/sponsorLogos/AppwriteLogo";

type SponsorItem = {
    name: string;
    Logo?: React.ComponentType | "";
    href: string;
};

const PLATINUM_SPONSORS: SponsorItem[] = [
    { name: "GitHub", Logo: GithubLogo, href: "https://github.com" },
    { name: "Hackculture", Logo: HackcultureLogo, href: "https://hackculture.io" },
    { name: "Logitech", Logo: LogitechLogo, href: "https://www.logitech.com" },
];

const IN_KIND_SPONSORS: SponsorItem[] = [
    { name: "CodeCrafters", Logo: CodeCraftersLogo, href: "https://codecrafters.io" },
    { name: ".xyz", Logo: XyzLogo, href: "https://gen.xyz" },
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
    { name: "Yellow Hills AI", Logo: YellowAiLogo },
    { name: "Give My Certificate", Logo: GiveMyCertificateLogo },
    { name: "HulChul.in", Logo: "" },
    { name: ".xyz", Logo: XyzLogo },
    { name: "appwrite", Logo: AppwriteLogo },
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

        const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
            cancelAnimationFrame(rafId);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="sponsors"
            className="relative bg-primary-light text-primary-dark border-t-2 border-primary-dark pt-20 md:pt-28 overflow-x-clip"
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-14 relative">
                <SparkleIcon className="hidden sm:block size-5 text-primary/40 absolute -top-6 right-12 rotate-12 pointer-events-none" />
                <SparkleIcon className="hidden md:block size-4 text-secondary absolute top-16 right-1/3 -rotate-12 pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="sponsor-intro inline-block -rotate-2 rounded-full border-2 border-primary-dark bg-secondary px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                            OUR SPONSORS
                        </span>
                        <h2 className="sponsor-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Backed by teams
                            <br />
                            <span className="text-primary">powering the build.</span>
                        </h2>
                    </div>
                    <p className="sponsor-intro max-w-sm font-sans text-sm sm:text-base text-primary-dark/75 leading-relaxed">
                        Industry leaders and developer platforms fueling NMIT Hacks 10th Edition with mentorship, APIs, and prizes.
                    </p>
                </div>

                {/* Platinum Sponsors */}
                <div className="mb-14">
                    <div className="sponsor-label flex items-center gap-3 mb-6">
                        <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary-dark bg-primary px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-secondary shadow-[2px_2px_0px_#0F0B14]">
                            <SparkleIcon className="size-3.5 text-secondary" />
                            PLATINUM PARTNERS
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                        <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-widest text-primary-dark/45">
                            {`0${PLATINUM_SPONSORS.length} FEATURED`}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {PLATINUM_SPONSORS.map(({ name, Logo, href }, idx) => {
                            const hasLogo = typeof Logo === "function";
                            return (
                                <div key={name} className="sponsor-card">
                                    <a
                                        href={href}
                                        target="_blank"
                                        className="group relative flex h-full flex-col justify-between rounded-3xl border-2 border-primary-dark bg-secondary text-primary-dark p-6 shadow-[8px_8px_0px_#0F0B14] transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#3B146B]"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="font-mono text-xs font-black tracking-widest text-primary-dark/60">
                                                {`0${idx + 1}`}
                                            </span>
                                            <span className="rounded-full border-2 border-primary-dark bg-primary text-secondary px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                                                PLATINUM
                                            </span>
                                        </div>

                                        {/* Proud centered logo stage */}
                                        <div className="my-6 flex h-28 sm:h-32 w-full items-center justify-center rounded-2xl border-2 border-primary-dark bg-primary-light px-6 shadow-[4px_4px_0px_#0F0B14] transition-transform duration-200 group-hover:scale-[1.02]">
                                            <div className="flex items-center justify-center text-primary-dark [&_svg]:h-12 sm:[&_svg]:h-14 [&_svg]:w-auto [&_svg]:max-w-44">
                                                {hasLogo ? (
                                                    <Logo />
                                                ) : (
                                                    <span className="text-sm font-black tracking-widest">
                                                        LOGO
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 border-t-2 border-primary-dark/15 pt-4">
                                            <h3 className="text-2xl font-black tracking-tight leading-none">
                                                {name}
                                            </h3>
                                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary-dark bg-primary-light text-sm font-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-primary group-hover:text-secondary">
                                                <TopRightArrowIcon />
                                            </span>
                                        </div>
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* In-Kind Sponsors */}
                <div className="pb-20">
                    <div className="sponsor-label flex items-center gap-3 mb-6">
                        <span className="inline-flex items-center gap-2 rounded-full border-2 border-primary-dark bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary shadow-[2px_2px_0px_#0F0B14]">
                            IN-KIND PARTNERS
                        </span>
                        <span className="h-0.5 flex-1 bg-primary-dark/15" />
                        <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-widest text-primary-dark/45">
                            {`0${IN_KIND_SPONSORS.length} SUPPORTING`}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {IN_KIND_SPONSORS.map(({ name, Logo, href }) => {
                            const hasLogo = typeof Logo === "function";
                            return (
                                <div key={name} className="sponsor-card">
                                    <a
                                        href={href}
                                        target="_blank"
                                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border-2 border-primary-dark bg-white text-primary-dark p-5 sm:p-6 shadow-[6px_6px_0px_#0F0B14] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#FFB458]"
                                    >
                                        <div className="flex items-center gap-5 min-w-0">
                                            <div className="flex h-20 w-28 sm:w-32 shrink-0 items-center justify-center rounded-xl border-2 border-primary-dark bg-primary-light px-4 shadow-[3px_3px_0px_#0F0B14] transition-transform duration-200 group-hover:scale-[1.03]">
                                                <div className="flex items-center justify-center text-primary-dark [&_svg]:h-9 sm:[&_svg]:h-10 [&_svg]:w-auto [&_svg]:max-w-24">
                                                    {hasLogo ? (
                                                        <Logo />
                                                    ) : (
                                                        <span className="text-xs font-black tracking-widest">
                                                            LOGO
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="min-w-0">
                                                <span className="inline-block rounded-full border border-primary-dark/25 bg-primary-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                                    IN-KIND
                                                </span>
                                                <h3 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight leading-none truncate">
                                                    {name}
                                                </h3>
                                            </div>
                                        </div>

                                        <span className="inline-flex h-10 w-10 shrink-0 self-end sm:self-center items-center justify-center rounded-full border-2 border-primary-dark bg-primary-light text-sm font-black transition-colors duration-200 group-hover:bg-secondary">
                                            <TopRightArrowIcon />
                                        </span>
                                    </a>
                                </div>
                            );
                        })}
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
                                    className="sponsor-past inline-flex items-center gap-3 rounded-xl bg-primary-light text-primary-dark px-4 py-2.5 opacity-75 hover:opacity-100 transition-opacity duration-200 select-none"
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
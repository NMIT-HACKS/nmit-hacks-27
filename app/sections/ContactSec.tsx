"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiscordIcon, GithubIcon, InstagramIcon, LinkedinIcon, MailIcon, XIcon } from "../svgFiles/SocialIcons";
import SparkleIcon from "../svgFiles/SparkleIcon";
import TopRightArrowIcon from "../svgFiles/TopRightArrowIcon";

const SOCIALS = [
    // { name: "GitHub", handle: "@nmit-hacks", href: "https://github.com/nmit-hacks-demo", Icon: GithubIcon },
    { name: "LinkedIn", handle: "nmit-hacks", href: "https://www.linkedin.com/in/nmit-hacks/", Icon: LinkedinIcon },
    { name: "Instagram", handle: "@nmit-hacks", href: "https://www.instagram.com/nmit_hacks", Icon: InstagramIcon },
    { name: "Email", handle: "hackathon@nmit.ac.in", href: "mailto:hackathon@nmit.ac.in", Icon: MailIcon },
    { name: "X / Twitter", handle: "@NMIT_Hacks", href: "https://x.com/NMIT_Hacks", Icon: XIcon },
];

const ContactSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollTimerRef = useRef<number | null>(null);
    const hackCultureTimerRef = useRef<number | null>(null);
    const [hackCultureComingSoon, setHackCultureComingSoon] = useState(false);

    useEffect(() => {
        return () => {
            if (scrollTimerRef.current !== null) {
                window.clearTimeout(scrollTimerRef.current);
            }
            if (hackCultureTimerRef.current !== null) {
                window.clearTimeout(hackCultureTimerRef.current);
            }
        };
    }, []);

    const handleHackCultureClick = () => {
        setHackCultureComingSoon(true);
        if (hackCultureTimerRef.current !== null) {
            window.clearTimeout(hackCultureTimerRef.current);
        }
        hackCultureTimerRef.current = window.setTimeout(() => {
            setHackCultureComingSoon(false);
        }, 2500);
    };

    const handleSponsorClick = () => {
        const target = document.getElementById("sponsor-slabs");
        target?.scrollIntoView({ behavior: "smooth", block: "start" });

        if (scrollTimerRef.current !== null) {
            window.clearTimeout(scrollTimerRef.current);
        }
        scrollTimerRef.current = window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent("open-sponsor-modal"));
        }, 1300);
    };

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
                ".contact-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                .fromTo(
                    ".contact-cta",
                    { autoAlpha: 0, y: 24 },
                    { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.6, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".contact-float",
                    { autoAlpha: 0, y: 20, scale: 0.92 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        stagger: 0.12,
                        duration: 0.6,
                        clearProps: "transform",
                    },
                    "-=0.3"
                )
                .fromTo(
                    ".contact-social-label",
                    { autoAlpha: 0, y: 12 },
                    { autoAlpha: 1, y: 0, duration: 0.5, clearProps: "transform" },
                    "-=0.2"
                )
                .fromTo(
                    ".contact-social",
                    { autoAlpha: 0, y: 30 },
                    { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    ".contact-sparkle",
                    { autoAlpha: 0 },
                    { autoAlpha: 1, stagger: { each: 0.03, from: "random" }, duration: 0.6 },
                    "<"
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
            id="contact"
            className="relative bg-primary-dark text-primary-light pt-24 md:pt-32 px-5 sm:px-8 overflow-hidden"
        >
            <SparkleIcon className="contact-sparkle size-6 text-secondary absolute top-8 left-8 rotate-6 pointer-events-none" />
            <SparkleIcon className="contact-sparkle size-3 text-primary-light/70 absolute top-24 left-1/4 -rotate-12 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden md:block size-3.5 text-secondary/75 absolute top-10 left-1/2 -translate-x-1/2 rotate-12 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden sm:block size-5 text-secondary/80 absolute top-14 right-1/4 rotate-30 pointer-events-none" />
            <SparkleIcon className="contact-sparkle size-4 text-primary-light/65 absolute top-9 right-9 -rotate-6 pointer-events-none" />

            <SparkleIcon className="contact-sparkle hidden lg:block size-4 text-primary-dark absolute top-1/2 -translate-y-1/2 left-7 -rotate-6 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden lg:block size-6 text-secondary absolute top-1/2 -translate-y-1/2 right-7 rotate-12 pointer-events-none" />

            <SparkleIcon className="contact-sparkle size-5 text-secondary absolute bottom-9 left-10 rotate-45 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden sm:block size-3 text-primary-light/70 absolute bottom-16 left-1/3 -rotate-12 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden md:block size-3.5 text-secondary/75 absolute bottom-10 left-1/2 -translate-x-1/2 rotate-6 pointer-events-none" />
            <SparkleIcon className="contact-sparkle hidden sm:block size-3 text-primary-light/65 absolute bottom-18 right-1/3 rotate-12 pointer-events-none" />
            <SparkleIcon className="contact-sparkle size-5 text-secondary absolute bottom-9 right-10 -rotate-6 pointer-events-none" />

            <div className="max-w-5xl mx-auto">
                <div className="relative py-4">
                    <SparkleIcon className="contact-sparkle hidden md:block size-4 text-secondary absolute -top-4 left-16" />
                    <SparkleIcon className="contact-sparkle hidden md:block size-3 text-primary-light/70 absolute top-8 right-28" />
                    <SparkleIcon className="contact-sparkle hidden md:block size-4 text-primary absolute bottom-6 left-10" />
                    <SparkleIcon className="contact-sparkle hidden md:block size-3.5 text-primary-light/70 absolute bottom-2 right-12" />

                    <div className="contact-float hidden lg:flex items-center gap-3 rounded-2xl border-2 border-primary bg-primary-light text-primary-dark px-4 py-2.5 -rotate-3 absolute bottom-0 left-0 shadow-[4px_4px_0px_#FFB458]">
                        <div className="text-left">
                            <p className="text-xs font-bold leading-tight">Got your team?</p>
                            <p className="font-sans text-[11px] text-primary-dark/70">Prove yourself!</p>
                        </div>
                    </div>

                    <div className="contact-float hidden lg:block rounded-2xl border border-primary-light/20 bg-primary-light/5 px-4 py-2.5 rotate-3 absolute bottom-2 right-0 text-left">
                        <p className="text-xs text-secondary tracking-widest">★★★★★</p>
                        <p className="font-sans text-[11px] text-primary-light/75 mt-0.5">
                            &ldquo;best dev crowd in Bengaluru&rdquo;
                        </p>
                    </div>

                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="contact-intro text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
                            Join in!
                            <br />
                            Connect with hackers
                            <br />
                            Nationwide.
                        </h2>

                        <p className="contact-intro mt-5 font-sans text-sm sm:text-base text-primary-light/75 max-w-lg mx-auto leading-relaxed">
                            Hop into our developer network to find teammates, learn from mentors, share your builds, and stay plugged in all year round.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                            <a
                                href="https://discord.com/invite/W6yG2uAcG9"
                                target="_blank"
                                rel="noreferrer"
                                className="contact-cta inline-flex items-center gap-3 rounded-xl border-2 border-secondary bg-secondary text-primary-dark px-5 py-3 text-left shadow-[4px_4px_0px_#3B146B] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#3B146B]"
                            >
                                <DiscordIcon className="size-6 shrink-0" />
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold opacity-80">
                                        Join the Server
                                    </p>
                                    <p className="text-sm font-bold leading-tight">Discord Community</p>
                                </div>
                            </a>

                            <button
                                type="button"
                                onClick={handleHackCultureClick}
                                className="contact-cta inline-flex items-center gap-3 rounded-xl border-2 border-primary-light bg-primary-light text-primary-dark px-5 py-3 text-left shadow-[4px_4px_0px_#FFB458] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFB458] cursor-pointer"
                            >
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary-dark text-secondary text-xs font-bold">
                                    ↗
                                </span>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold opacity-75">
                                        {hackCultureComingSoon ? "Stay Tuned" : "Register & Team Up"}
                                    </p>
                                    <p className="text-sm font-bold leading-tight">
                                        {hackCultureComingSoon ? "Coming Soon!" : "HackCulture Portal"}
                                    </p>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={handleSponsorClick}
                                className="contact-cta inline-flex items-center gap-3 rounded-xl border-2 border-secondary bg-primary text-primary-light px-5 py-3 text-left shadow-[4px_4px_0px_#FFB458] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFB458] cursor-pointer"
                            >
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-secondary text-primary-dark">
                                    <SparkleIcon className="size-3.5" />
                                </span>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold text-secondary">
                                        Partner With Us
                                    </p>
                                    <p className="text-sm font-bold leading-tight">Become a Sponsor</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-14 max-w-6xl mx-auto border-t border-primary-light/15 pt-8">
                    <p className="contact-social-label text-center text-xs uppercase tracking-[0.2em] text-primary-light/55 mb-5">
                        Connect across our channels
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                        {SOCIALS.map(({ name, handle, href, Icon }) => (
                            <a
                                key={name}
                                href={href}
                                target={href.startsWith("mailto:") ? undefined : "_blank"}
                                rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                                className="contact-social group flex w-full sm:w-52 items-center justify-between gap-3 rounded-xl border border-primary-light/20 bg-primary-light/5 px-3.5 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary hover:bg-primary hover:shadow-[4px_4px_0px_#FFB458]"
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary-light/20 bg-primary-dark text-secondary">
                                        <Icon className="size-4" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold leading-tight">{name}</p>
                                        <p className="font-sans text-[11px] text-primary-light/65 truncate">
                                            {handle}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-xs text-primary-light/50 group-hover:text-secondary transition-colors">
                                    <TopRightArrowIcon />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSec;
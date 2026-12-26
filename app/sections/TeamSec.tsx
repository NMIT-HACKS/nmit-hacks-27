"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InstagramIcon, LinkedinIcon } from "../svgFiles/SocialIcons";
import SparkleIcon from "../svgFiles/SparkleIcon";
import ThemeImage from "../components/ThemeImage";

const TEAM_DOMAINS = [
    "Tech Team",
    "Social Media Team",
    "Design Team",
    "Operations Team",
    "Sponsorship Team",
    "Content&Platform Team",
] as const;

type TeamDomain = (typeof TEAM_DOMAINS)[number];

const TEAM_MEMBERS: Record<
    TeamDomain,
    Array<{ name: string; title: string; image: string, instagram: string, linkedin: string }>
> = {
    "Social Media Team": [
        { name: "Priyanka", title: "Social Media Co-Lead", image: "/assets/team/socialmedia/priyanka.webp", instagram: "https://www.instagram.com/_.priya.nka._1", linkedin: "https://www.linkedin.com/in/priyanka-kumari-6ba37b328/" },
        { name: "Jiah Ralph", title: "Social Media Co-Lead", image: "/assets/team/socialmedia/jiah.webp", instagram: "https://www.instagram.com/jiahralph", linkedin: "https://www.linkedin.com/in/jiah-ralph-506a83336/" },
        { name: "Ananya Vishlavat", title: "Social Media Core", image: "/assets/team/socialmedia/ananya.webp", instagram: "https://www.instagram.com/_ananyavishlavat_", linkedin: "https://www.linkedin.com/in/ananya-teja-vishlavat-9a1906378/" },
        { name: "Shreyansh Singh", title: "Social Media Mentor", image: "/assets/team/socialmedia/shreyansh.webp", instagram: "https://www.instagram.com/shreyansh_0505", linkedin: "https://www.linkedin.com/in/shreyansh-singh-424b0833a/" },
        { name: "Anshika", title: "Social Media Mentor", image: "/assets/team/socialmedia/anshika.webp", instagram: "https://www.instagram.com/_anshika.singh_7/", linkedin: "https://www.linkedin.com/in/anshika-singh-781875281/" },
        { name: "Kolli Sathvi", title: "Social Media Mentor", image: "/assets/team/socialmedia/sathvi.webp", instagram: "https://www.instagram.com/sathvi_30", linkedin: "https://www.linkedin.com/in/kolli-sathvi-9ba007352/" },
    ],
    "Design Team": [
        { name: "Nishita Shenoy", title: "Design Lead", image: "/assets/team/design/nishita.webp", instagram: "https://www.instagram.com/_nishita.shenoy_", linkedin: "https://www.linkedin.com/in/nishita-shenoy-a73ab4335/" },
        { name: "Spoorthi T", title: "Design Core", image: "/assets/team/design/spoorthi.webp", instagram: "https://www.instagram.com/spoorthi.t2", linkedin: "https://www.linkedin.com/in/spoorthi-t-100914357/" },
        { name: "Kopal Vajpayee", title: "Design Mentor", image: "/assets/team/design/kopal.webp", instagram: "https://www.instagram.com/kopalllllllll", linkedin: "https://www.linkedin.com/in/kopal-vajpayee/" },
        { name: "Rashmika Ramesh", title: "Design Mentor", image: "/assets/team/design/rashmika.webp", instagram: "https://www.instagram.com/rashmika__157", linkedin: "https://www.linkedin.com/in/rashmika157" },
        { name: "Kusheen Dhar", title: "Design Mentor", image: "/assets/team/design/kusheen.webp", instagram: "https://www.instagram.com/kush_____n/", linkedin: "https://www.linkedin.com/in/kusheen-dhar-129ab22b6/" },
    ],
    "Tech Team": [
        { name: "Aditya Sahu", title: "Tech Lead", image: "/assets/team/tech/aditya.webp", instagram: "https://www.instagram.com/_yourstrulyadi_", linkedin: "https://www.linkedin.com/in/aditya-sahu-487a0a332" },
        { name: "Abhay surya", title: "Tech Mentor", image: "/assets/team/tech/abhay.webp", instagram: "https://www.instagram.com/abhay_surya25/", linkedin: "https://www.linkedin.com/in/abhay-surya-04b846338/" },
        { name: "Gurucharan", title: "Tech Mentor", image: "/assets/team/tech/gurucharan.webp", instagram: "https://www.instagram.com/guru.ch05/", linkedin: "https://www.linkedin.com/in/gurucharan-maripala/" },
    ],
    "Operations Team": [
        { name: "M Lalith Kumar", title: "Operations Co-Lead", image: "/assets/team/operation/lalith.webp", instagram: "https://www.instagram.com/lalith____143/", linkedin: "https://www.linkedin.com/in/lalithkumarm143/" },
        { name: "Amrutha H", title: "Operations Co-Lead", image: "/assets/team/operation/amrutha.webp", instagram: "https://www.instagram.com/amrutha_rao____", linkedin: "https://www.linkedin.com/in/amrutha-h-01705a330" },
        { name: "Anurag Singh", title: "Operations Core", image: "/assets/team/operation/anurag.webp", instagram: "https://www.instagram.com/abnoumrbaegr", linkedin: "https://www.linkedin.com/in/anurag-singh2111" },
        { name: "T Pavan Teja", title: "Operations Mentor", image: "/assets/team/operation/pavan.webp", instagram: "https://www.instagram.com/pavanteja443", linkedin: "https://www.linkedin.com/in/itspavant" },
        { name: "Roma Narayan", title: "Operations Mentor", image: "/assets/team/operation/roma.webp", instagram: "https://www.instagram.com/_roma.12_/", linkedin: "https://www.linkedin.com/in/roma-n12/" },
        { name: "Bhavy Shukla", title: "Operations Mentor", image: "/assets/team/operation/bhavy.webp", instagram: "https://www.instagram.com/bhavy__shukla", linkedin: "https://www.linkedin.com/in/bhavy-shukla-478b83345" },
    ],
    "Sponsorship Team": [
        { name: "Komal", title: "Sponsorship Lead", image: "/assets/team/sponsorship/komal.webp", instagram: "https://www.instagram.com/komal__7307_", linkedin: "https://www.linkedin.com/in/komal-7307-" },
        { name: "Aryan M Manay", title: "Sponsorship Co-Lead", image: "/assets/team/sponsorship/aryan.webp", instagram: "https://www.instagram.com/lwky_ary.n", linkedin: "#" },
        { name: "Neelanshu Ranjan", title: "Sponsorship Mentor", image: "/assets/team/sponsorship/neelanshu.webp", instagram: "https://www.instagram.com/neelanshu.ranjan", linkedin: "https://www.linkedin.com/in/neelanshu-ranjan/" },
    ],
    "Content&Platform Team": [
        { name: "Rajesh Kannan R", title: "Content&Platform Co-Lead", image: "/assets/team/content-platform/rajesh.webp", instagram: "https://www.instagram.com/rajeshkannan164", linkedin: "https://www.linkedin.com/in/rajesh-kannan-0258b0384" },
        { name: "Shubha Priyam", title: "Content&Platform Co-Lead", image: "/assets/team/content-platform/shubha.webp", instagram: "https://www.instagram.com/shubha_1510_", linkedin: "https://www.linkedin.com/in/shubha-priyam-61b964363/" },
        { name: "Divyajyothi J", title: "Content&Platform Core", image: "/assets/team/content-platform/divyajyothi.webp", instagram: "https://www.instagram.com/divyajyothi_djms", linkedin: "https://www.linkedin.com/in/divyajyothi-j-137542379/" },
        { name: "Kanishka Khaitan", title: "Content&Platform Mentor", image: "/assets/team/content-platform/kanishka.webp", instagram: "https://www.instagram.com/__kanishka__khaitan/", linkedin: "https://www.linkedin.com/in/kanishka-khaitan/" },
        { name: "Inaya Firdous", title: "Content&Platform Mentor", image: "/assets/team/content-platform/inaya.webp", instagram: "https://www.instagram.com/inayafir", linkedin: "https://www.linkedin.com/in/inayafirdous/" },
        { name: "Prakhyath Kudva", title: "Content&Platform Mentor", image: "/assets/team/content-platform/prakhyath.webp", instagram: "https://www.instagram.com/prakhyath.kudva", linkedin: "https://www.linkedin.com/in/prakhyath-kudva-bb009b274/" },
        { name: "Anu", title: "Content&Platform Mentor", image: "/assets/team/content-platform/anu.webp", instagram: "#", linkedin: "#" },
    ],
};

const TeamSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsGridRef = useRef<HTMLDivElement>(null);
    const hasAnimatedRef = useRef(false);
    const isSwitchingRef = useRef(false);
    const [selectedTeam, setSelectedTeam] = useState<TeamDomain>("Tech Team");
    const members = TEAM_MEMBERS[selectedTeam].slice(0, 10);

    useEffect(() => {
        const urls = Object.values(TEAM_MEMBERS)
            .flat()
            .map((m) => m.image)
            .filter(Boolean);

        const preload = () => {
            urls.forEach((src) => {
                const img = new window.Image();
                img.decoding = "async";
                img.src = src;
            });
        };

        if (typeof window !== "undefined" && "requestIdleCallback" in window) {
            const id = window.requestIdleCallback(preload, { timeout: 2000 });
            return () => window.cancelIdleCallback(id);
        }
        const timer = setTimeout(preload, 400);
        return () => clearTimeout(timer);
    }, []);

    useLayoutEffect(() => {
        if (!sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    once: true,
                },
            });

            tl.fromTo(
                ".team-intro",
                { autoAlpha: 0, y: 24 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.7, clearProps: "transform" }
            ).fromTo(
                ".team-tab-btn",
                { autoAlpha: 0, y: 14 },
                { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.45, clearProps: "transform" },
                "-=0.4"
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (!cardsGridRef.current) return;
        const cards = cardsGridRef.current.querySelectorAll<HTMLElement>(".team-card");
        if (cards.length === 0) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                cards,
                {
                    autoAlpha: 0,
                    y: hasAnimatedRef.current ? 20 : 28,
                    scale: hasAnimatedRef.current ? 0.94 : 0.97,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    stagger: 0.07,
                    duration: 0.55,
                    ease: "power3.out",
                    clearProps: "transform",
                    overwrite: "auto",
                    onComplete: () => {
                        isSwitchingRef.current = false;
                    },
                }
            );
        }, cardsGridRef);

        hasAnimatedRef.current = true;
        return () => ctx.revert();
    }, [selectedTeam]);

    const handleTeamChange = (team: TeamDomain) => {
        if (team === selectedTeam || isSwitchingRef.current) return;

        const cards = cardsGridRef.current?.querySelectorAll<HTMLElement>(".team-card");

        if (cards && cards.length > 0) {
            isSwitchingRef.current = true;
            gsap.to(cards, {
                autoAlpha: 0,
                y: -14,
                scale: 0.95,
                stagger: 0.04,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => setSelectedTeam(team),
            });
        } else {
            setSelectedTeam(team);
        }
    };

    return (
        <section
            ref={sectionRef}
            id="team"
            className="relative bg-primary text-primary-light py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-x-clip"
        >
            <SparkleIcon className="size-4 sm:size-6 text-secondary absolute top-10 left-6 sm:top-12 sm:left-12 rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3.5 text-primary-light/70 absolute top-24 left-28 -rotate-18 pointer-events-none" />
            <SparkleIcon className="size-3.5 sm:size-5 text-primary-light/75 absolute top-14 right-8 sm:top-16 sm:right-16 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-7 text-secondary/75 absolute top-28 right-1/4 rotate-25 pointer-events-none" />
            <SparkleIcon className="hidden lg:block size-4 text-primary-light/60 absolute top-10 left-1/3 rotate-45 pointer-events-none" />

            <SparkleIcon className="size-4 sm:size-5 text-secondary/85 absolute top-[34%] left-4 sm:left-10 rotate-20 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary-light/65 absolute top-[38%] right-8 -rotate-20 pointer-events-none" />
            <SparkleIcon className="hidden lg:block size-6 text-primary-light/60 absolute top-[55%] left-14 -rotate-6 pointer-events-none" />
            <SparkleIcon className="size-3.5 sm:size-5 text-secondary absolute top-[58%] right-5 sm:right-12 rotate-30 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-4 text-primary-light/55 absolute top-[72%] left-8 rotate-15 pointer-events-none" />

            <SparkleIcon className="size-4 sm:size-5 text-primary-light/70 absolute bottom-14 left-8 sm:left-16 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3.5 text-secondary/80 absolute bottom-8 left-1/3 rotate-18 pointer-events-none" />
            <SparkleIcon className="hidden md:block size-4 text-primary-light/60 absolute bottom-10 right-1/3 -rotate-25 pointer-events-none" />
            <SparkleIcon className="size-4 sm:size-6 text-secondary absolute bottom-10 right-8 sm:bottom-12 sm:right-12 rotate-15 pointer-events-none" />

            <div className="max-w-6xl mx-auto">
                <div className="relative text-center max-w-2xl mx-auto mb-10">
                    <SparkleIcon className="hidden sm:block size-4 text-secondary/80 absolute -top-3 right-12 rotate-12 pointer-events-none" />
                    <SparkleIcon className="hidden sm:block size-3.5 text-primary-light/65 absolute bottom-2 left-10 -rotate-15 pointer-events-none" />
                    <span className="team-intro inline-block -rotate-2 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                        THE CREW BEHIND IT
                    </span>
                    <h2 className="team-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                        Meet the Team
                    </h2>
                    <p className="team-intro mt-3 font-sans text-sm sm:text-base text-primary-light/85 leading-relaxed">
                        The student organizers running tracks, ops, design, and logistics for NMIT Hacks 10th Edition.
                    </p>
                </div>

                <div className="mb-12 flex flex-wrap justify-center gap-2.5">
                    {TEAM_DOMAINS.map((team) => {
                        const isSelected = selectedTeam === team;
                        return (
                            <button
                                key={team}
                                type="button"
                                onClick={() => handleTeamChange(team)}
                                className={`team-tab-btn rounded-full border-2 border-primary-dark px-4 py-2 text-xs font-bold uppercase tracking-wider transition-[background-color,color,box-shadow] duration-300 ease-out cursor-pointer ${isSelected
                                    ? "bg-secondary text-primary-dark shadow-[3px_3px_0px_#0F0B14] -translate-y-0.5"
                                    : "bg-primary-dark text-primary-light hover:bg-white hover:text-primary-dark hover:-translate-y-0.5"
                                    }`}
                            >
                                {team}
                            </button>
                        );
                    })}
                </div>

                <div ref={cardsGridRef} className="flex flex-wrap justify-center gap-6">
                    {members.map((member) => (
                        <div
                            key={member.name}
                            className="team-card group w-full sm:w-64 h-100 shrink-0"
                        >
                            <div className="relative h-full w-full overflow-hidden rounded-3xl border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[6px_6px_0px_#0F0B14] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:shadow-[10px_10px_0px_#FFB458]">
                                <div className="absolute inset-0 overflow-hidden">
                                    {member.image ? (
                                        <ThemeImage
                                            key={member.image}
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 256px"
                                            className="object-cover duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="relative h-full w-full flex flex-col items-center justify-center gap-2 select-none">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-light/40">
                                                PHOTO
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="absolute inset-0 bg-linear-to-b from-primary-dark/10 via-primary-dark/10 to-primary-dark/95" />

                                <div className="absolute top-5 left-5 z-10 h-1 w-12 rounded-full bg-secondary" />

                                <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-1.5 px-4 text-center">
                                    <h3 className="text-lg font-black uppercase tracking-tight text-primary-light leading-none">
                                        {member.name}
                                    </h3>
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary leading-none">
                                        {member.title}
                                    </p>
                                </div>

                                <div className="absolute top-10 left-6 z-20 flex flex-col gap-2.5 -translate-y-3 opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                    <a
                                        href={`${member.linkedin}`}
                                        target="_blank"
                                        aria-label={`${member.name} LinkedIn`}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-primary-light bg-primary-dark text-primary-light shadow-[2px_2px_0px_#FFB458] transition-colors duration-300 hover:bg-secondary hover:text-primary-dark"
                                    >
                                        <LinkedinIcon className="size-4" />
                                    </a>
                                    <a
                                        href={`${member.instagram}`}
                                        target="_blank"
                                        aria-label={`${member.name} Instagram`}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-primary-light bg-primary-dark text-primary-light shadow-[2px_2px_0px_#FFB458] transition-colors duration-300 hover:bg-secondary hover:text-primary-dark"
                                    >
                                        <InstagramIcon className="size-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSec;
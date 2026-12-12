"use client";

import Image from "next/image";
import { useState } from "react";
import { InstagramIcon, LinkedinIcon } from "../svgFiles/SocialIcons";
import SparkleIcon from "../svgFiles/SparkleIcon";

const TEAM_DOMAINS = [
    "Tech Team",
    "Operations Team",
    "Sponsorship Team",
    "Design Team",
    "Social Media Team",
    "Content&Platform Team",
] as const;

type TeamDomain = (typeof TEAM_DOMAINS)[number];

const TEAM_MEMBERS: Record<
    TeamDomain,
    Array<{ name: string; title: string; image: string, instagram: string, linkedin: string }>
> = {
    "Tech Team": [
        { name: "Aditya Sahu", title: "Tech Lead", image: "", instagram: "https://www.instagram.com/_yourstrulyadi_", linkedin: "https://www.linkedin.com/in/aditya-sahu-487a0a332" },
    ],
    "Operations Team": [
        { name: "Amrutha H", title: "Operations Co-Lead", image: "/assets/team/operation/amrutha.webp", instagram: "https://www.instagram.com/amrutha_rao____", linkedin: "https://www.linkedin.com/in/amrutha-h-01705a330" },
        { name: "Anurag Singh", title: "Operations Core", image: "/assets/team/operation/anurag.webp", instagram: "https://www.instagram.com/abnoumrbaegr", linkedin: "https://www.linkedin.com/in/anurag-singh2111" },
        { name: "Bhavy Shukla", title: "Operations Mentor", image: "/assets/team/operation/bhavy.webp", instagram: "https://www.instagram.com/bhavy__shukla", linkedin: "https://www.linkedin.com/in/bhavy-shukla-478b83345" },
    ],
    "Sponsorship Team": [
        { name: "Komal", title: "Sponsorship Lead", image: "/assets/team/sponsorship/komal.webp", instagram: "https://www.instagram.com/komal__7307_", linkedin: "https://www.linkedin.com/in/komal-7307-" },
    ],
    "Design Team": [
        { name: "Rashmika Ramesh", title: "Design Mentor", image: "/assets/team/design/rashmika.webp", instagram: "https://www.instagram.com/rashmika__157", linkedin: "https://www.linkedin.com/in/rashmika157" },
    ],
    "Social Media Team": [
        { name: "Demo1", title: "Social Lead", image: "", instagram: "", linkedin: "" },
        { name: "Demo2", title: "Social Mentor", image: "", instagram: "", linkedin: "" },
    ],
    "Content&Platform Team": [
        { name: "Rajesh Kannan R", title: "Content&Platform Co-Lead", image: "/assets/team/content-platform/rajesh.webp", instagram: "https://www.instagram.com/rajeshkannan164", linkedin: "https://www.linkedin.com/in/rajesh-kannan-0258b0384" },
    ],
};

const TeamSec = () => {
    const [selectedTeam, setSelectedTeam] = useState<TeamDomain>("Tech Team");
    const members = TEAM_MEMBERS[selectedTeam].slice(0, 5);

    return (
        <section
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
                    <span className="inline-block -rotate-2 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                        THE CREW BEHIND IT
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                        Meet the Team
                    </h2>
                    <p className="mt-3 font-sans text-sm sm:text-base text-primary-light/85 leading-relaxed">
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
                                onClick={() => setSelectedTeam(team)}
                                className={`rounded-full border-2 border-primary-dark px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${isSelected
                                    ? "bg-secondary text-primary-dark shadow-[3px_3px_0px_#0F0B14]"
                                    : "bg-primary-dark text-primary-light hover:bg-white hover:text-primary-dark"
                                    }`}
                            >
                                {team}
                            </button>
                        );
                    })}
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                    {members.map((member) => (
                        <div
                            key={member.name}
                            className="group relative w-full sm:w-64 h-[400px] shrink-0 overflow-hidden rounded-3xl border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[6px_6px_0px_#0F0B14] transition-all duration-300 hover:-translate-y-2 hover:shadow-[10px_10px_0px_#FFB458]"
                        >
                            <div className="absolute inset-0 overflow-hidden">
                                {member.image ? (
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, 256px"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="relative h-full w-full flex flex-col items-center justify-center gap-2 select-none">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-light/40">
                                            PHOTO
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="absolute inset-0 bg-linear-to-b from-primary-dark/10 via-primary-dark/30 to-primary-dark/90" />

                            <div className="absolute top-5 left-5 z-10 h-1 w-12 rounded-full bg-secondary" />

                            <div className="pointer-events-none absolute left-5 top-12 z-10 -translate-x-2 opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
                                <div className="flex flex-col items-end gap-2 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                                    <h3 className="text-lg font-black uppercase tracking-tight text-primary-light leading-none">
                                        {member.name}
                                    </h3>
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary leading-none">
                                        {member.title}
                                    </p>
                                </div>
                            </div>

                            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2.5 translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
                                <a
                                    href={`${member.linkedin}`}
                                    target="_blank"
                                    aria-label={`${member.name} LinkedIn`}
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-primary-light bg-primary-dark text-primary-light shadow-[2px_2px_0px_#FFB458] transition-colors hover:bg-secondary hover:text-primary-dark"
                                >
                                    <LinkedinIcon className="size-4" />
                                </a>
                                <a
                                    href={`${member.instagram}`}
                                    target="_blank"
                                    aria-label={`${member.name} Instagram`}
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-primary-light bg-primary-dark text-primary-light shadow-[2px_2px_0px_#FFB458] transition-colors hover:bg-secondary hover:text-primary-dark"
                                >
                                    <InstagramIcon className="size-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSec;
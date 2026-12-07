"use client";

import Image from "next/image";
import { useState } from "react";

const teamDomains = [
    "Tech Team",
    "Operations Team",
    "Sponsorship Team",
    "Design Team",
    "Social Media Team",
    "Content Team",
] as const;

type TeamDomain = (typeof teamDomains)[number];

type TeamMember = {
    name: string;
    role: string;
    image?: string;
};

const teamMembersByDomain: Record<TeamDomain, TeamMember[]> = {
    "Tech Team": [],
    "Operations Team": [
        { name: "T Pavan Teja", role: "Operations Co-Lead" },
        { name: "Roma Narayan", role: "Operations Co-Lead" },
        { name: "Bhavy Shukla", role: "Operations Core" },
        { name: "Rishabh Jeppu", role: "Operations Mentor" },
        { name: "Kavya Y P", role: "Operations Mentor" },
    ],
    "Sponsorship Team": [],
    "Design Team": [],
    "Social Media Team": [],
    "Content Team": [],
};

const getInitials = (name: string) =>
    name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const TeamSec = () => {
    const [selectedTeam, setSelectedTeam] = useState<TeamDomain>("Operations Team");
    const members = teamMembersByDomain[selectedTeam];

    return (
        <section
            id="team"
            aria-labelledby="team-heading"
            className="relative overflow-hidden bg-primary-dark px-5 py-20 text-primary-light sm:px-8 sm:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex -rotate-2 items-center rounded-md border border-primary-light/30 bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary-light shadow-[3px_3px_0_#FFB458]">
                        The people behind it
                    </span>
                    <span className="rounded-md border border-primary-light/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em]">
                        NMIT Hackathon team
                    </span>
                </div>

                <div className="mb-10 flex flex-col gap-6 text-center">
                    <h2
                        id="team-heading"
                        className="text-4xl font-black leading-[0.98] tracking-[-0.06em] text-secondary sm:text-6xl"
                    >
                        Meet the team
                    </h2>
                    <p className="mx-auto max-w-2xl text-sm font-medium leading-6 text-primary-light/75 sm:text-base">
                        Choose a team to meet the people behind the hackathon.
                    </p>
                </div>

                <nav
                    aria-label="Team domains"
                    className="mb-12 flex flex-wrap justify-center gap-3"
                >
                    {teamDomains.map((team) => {
                        const isSelected = selectedTeam === team;

                        return (
                            <button
                                key={team}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSelectedTeam(team)}
                                className={`rounded-full border px-5 py-3 text-center text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                                    isSelected
                                        ? "border-secondary bg-primary text-primary-light shadow-[0_8px_20px_#FFB45833]"
                                        : "border-primary-light/20 bg-primary-dark/70 text-primary-light/70 hover:border-secondary/70 hover:text-primary-light"
                                }`}
                            >
                                {team}
                            </button>
                        );
                    })}
                </nav>

                <div
                    aria-live="polite"
                    className="flex min-h-80 flex-wrap items-stretch justify-center gap-5"
                >
                    {members.length > 0 ? (
                        members.map((member) => (
                            <article
                                key={member.name}
                                className="group relative flex-[1_1_15rem] overflow-hidden rounded-2xl border border-primary-light/15 bg-primary-dark shadow-[0_12px_30px_#00000040] sm:max-w-[18rem]"
                            >
                                <div className="relative aspect-[3/4]">
                                    {member.image ? (
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 18rem"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-primary/40 text-6xl font-black tracking-tight text-primary-light/50">
                                            {getInitials(member.name)}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/10 to-transparent" />
                                    <div className="absolute inset-x-0 bottom-0 p-5">
                                        <span
                                            aria-hidden="true"
                                            className="mb-4 block h-1 w-12 rounded-full bg-secondary"
                                        />
                                        <h3 className="text-xl font-black uppercase leading-tight tracking-tight text-primary-light sm:text-2xl">
                                            {member.name}
                                        </h3>
                                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                                            {member.role}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="flex min-h-64 w-full max-w-xl flex-col items-center justify-center rounded-2xl border border-primary-light/15 bg-primary-light/5 px-6 text-center">
                            <h3 className="text-xl font-bold text-primary-light">{selectedTeam}</h3>
                            <p className="mt-3 text-sm leading-6 text-primary-light/65">
                                Team member profiles will appear here once they are added.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TeamSec;

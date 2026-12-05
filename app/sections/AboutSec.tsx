import TickIcon from "../svgFiles/TickIcon";

const BARS = [
    "h-[8%] bg-primary-dark/25",
    "h-[12%] bg-primary-dark/25",
    "h-[17%] bg-primary-dark/25",
    "h-[24%] bg-primary-dark/25",
    "h-[35%] bg-primary-dark/25",
    "h-[50%] bg-primary-dark",
    "h-[71%] bg-primary-dark",
    "h-full bg-primary-dark",
];

const CARD = "rounded-3xl border-[1.5px] border-primary-dark p-6 md:p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_var(--color-primary-dark)]";

const AboutSec = () => {
    return (
        <section id="about" className="bg-primary-light py-20 md:py-28 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary-dark leading-[1.08] max-w-2xl">
                    Ten editions of the hacking community.
                </h2>
                <p className="max-w-sm font-sans text-sm sm:text-base text-primary-dark/75 leading-relaxed">
                    Bengaluru&apos;s flagship student-run hackathon at NMIT-48 hours of
                    building, mentorship, and zero entry fees.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className={`${CARD} md:col-span-2 bg-primary text-primary-light flex flex-col justify-between min-h-65`}>
                    <div>
                        <span className="text-xs tracking-widest text-secondary">
                            NATIONAL-LEVEL HACKATHON • 10TH EDITION
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold mt-2 max-w-md leading-tight">
                            Developers across India, One campus.
                        </h3>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div className="flex flex-col items-start gap-2.5 shrink-0">
                                <span className="inline-flex items-center gap-2 bg-primary-dark text-primary-light rounded-full px-3.5 py-1.5 text-xs">
                                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                                    National-Level
                                </span>
                                <span className="inline-flex items-center gap-2 bg-primary-dark text-primary-light rounded-full px-3.5 py-1.5 text-xs">
                                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                                    NMIT Bengaluru
                                </span>
                                <span className="inline-flex items-center gap-2 bg-primary-dark text-primary-light rounded-full px-3.5 py-1.5 text-xs">
                                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                                    Since 2018
                                </span>
                        </div>

                        <p className="text-7xl sm:text-8xl font-black text-secondary select-none leading-none tracking-tighter sm:text-right">
                            10TH
                        </p>
                    </div>
                </div>

                <div className={`${CARD} bg-secondary text-primary-dark flex flex-col justify-between min-h-65`}>
                    <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                        NATIONWIDE & SOUTH ASIA REACH
                    </span>

                    <div className="h-24 flex items-end gap-1.5 sm:gap-2 my-5">
                        {BARS.map((barClass, i) => (
                            <div key={i} className={`flex-1 rounded-md ${barClass}`} />
                        ))}
                    </div>

                    <div>
                        <p className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
                            9,000+
                        </p>
                        <p className="font-sans text-xs sm:text-sm font-medium text-primary-dark/80 mt-2">
                            Applications from India&apos;s top universities
                        </p>
                    </div>
                </div>

                <div className={`${CARD} md:row-span-2 bg-primary-dark text-primary-light flex flex-col justify-between min-h-105`}>
                    <div>
                        <span className="text-xs tracking-wider font-bold text-secondary">
                            48H SPRINT
                        </span>

                        <h3 className="text-2xl font-bold mt-4 leading-snug">
                            Non-stop building, zero fluff.
                        </h3>

                        <p className="font-sans text-sm text-primary-light/75 mt-3 leading-relaxed">
                            48 uninterrupted hours in April 2027 to take your idea from repo init to final live demo.
                        </p>
                    </div>

                    <div className="mt-8 rounded-2xl border border-primary-light/20 bg-primary/25 overflow-hidden text-xs">
                        <div className="flex items-center justify-between px-3.5 py-2 border-b border-primary-light/15 bg-primary-dark/60">
                            <div className="flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                                <span className="h-2.5 w-2.5 rounded-full bg-primary-light/40" />
                                <span className="h-2.5 w-2.5 rounded-full bg-primary-light/20" />
                            </div>
                            <span className="text-[11px] text-primary-light/60">sprint.log</span>
                        </div>

                        <div className="p-3.5 space-y-2.5">
                            <p className="text-primary-light/80">
                                <span className="text-secondary font-bold"></span> Check-in & Inauguration
                            </p>
                            <p className="text-primary-light/80">
                                <span className="text-secondary font-bold"></span> 48-Hour Hacking Begins
                            </p>
                            <p className="text-primary-light/80">
                                <span className="text-secondary font-bold"></span> 2x Mentor Reviews & MLH Sessions
                            </p>
                            <p className="text-primary-light/80">
                                <span className="text-secondary font-bold"></span> Project Submission & Judging
                            </p>
                            <div className="rounded-lg bg-secondary text-primary-dark font-bold px-2.5 py-1.5 flex items-center justify-between">
                                <span> Top 10 Finalist</span>
                                <span><TickIcon /></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`${CARD} bg-white text-primary-dark flex flex-col justify-between min-h-62.5`}>
                    <h3 className="text-xl font-bold leading-snug">
                        25+ industry mentors on floor.
                    </h3>

                    <div className="my-5 flex flex-col gap-2.5">
                        <p className="bg-primary-light border border-primary-dark/20 rounded-2xl rounded-bl-sm px-3 py-2 font-sans text-xs w-fit max-w-[90%]">
                            Stuck on architecture?
                        </p>
                        <p className="bg-primary text-primary-light rounded-2xl rounded-br-sm px-3 py-2 font-sans text-xs ml-auto w-fit max-w-[90%]">
                            Code & Pitch Review
                        </p>
                        <p className="bg-primary-light border border-primary-dark/20 rounded-2xl rounded-bl-sm px-3 py-2 font-sans text-xs w-fit max-w-[90%]">
                            In-person experts & live judging
                        </p>
                    </div>
                </div>

                <div className={`${CARD} bg-secondary text-primary-dark flex flex-col justify-between min-h-62.5`}>
                    <div>
                        <span className="text-xs tracking-wider font-bold text-primary-dark/75">
                            ZERO ENTRY FEE
                        </span>
                        <div className="flex items-center gap-2.5">
                            <span className="text-4xl font-black shrink-0 leading-none">
                                &#8377;0
                            </span>
                            <span className="border-l-[1.5px] border-primary-dark/30 pl-2.5 text-xs sm:text-sm font-semibold leading-snug">
                                Yes, we are not kidding...
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-primary-dark/20">
                        <ul className="space-y-1.5 text-xs font-semibold">
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-dark shrink-0" />
                                <span>4-time Meals</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-dark shrink-0" />
                                <span>Midnight fuel</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-dark shrink-0" />
                                <span>High-speed campus Wi-Fi</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-dark shrink-0" />
                                <span>Accomodation is on us</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-dark shrink-0" />
                                <span>Exclusive swags</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={`${CARD} bg-white text-primary-dark flex flex-col justify-between min-h-62.5`}>
                    <h3 className="text-lg font-bold leading-snug">
                        Open-ended tracks.
                    </h3>

                    <div className="mt-5 text-xs font-semibold">
                        <div className="py-2.5 flex items-center justify-between gap-2 border-t border-primary-dark/15" >
                            <span className="truncate">AI/ML</span>
                            <span className="text-primary-dark/40">01</span>
                        </div>
                        <div className="py-2.5 flex items-center justify-between gap-2 border-t border-primary-dark/15" >
                            <span className="truncate">Blockchain/Web3</span>
                            <span className="text-primary-dark/40">02</span>
                        </div>
                        <div className="py-2.5 flex items-center justify-between gap-2 border-t border-primary-dark/15" >
                            <span className="truncate">Cybersecurity</span>
                            <span className="text-primary-dark/40">03</span>
                        </div>
                        <div className="py-2.5 flex items-center justify-between gap-2 border-t border-primary-dark/15" >
                            <span className="truncate">Game Dev</span>
                            <span className="text-primary-dark/40">04</span>
                        </div>
                        <div className="py-2.5 flex items-center justify-between gap-2 border-t border-primary-dark/15" >
                            <span className="truncate">Open Innovation</span>
                            <span className="text-primary-dark/40">05</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSec;

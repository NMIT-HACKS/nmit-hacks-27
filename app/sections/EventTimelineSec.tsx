"use client";

import { useState } from "react";

const days = [
    {
        day: "DAY 01",
        title: "INVITE & INNOVATE",
        date: "Day One",
        events: [
            ["11:30 AM", "Check-in", "Get settled and meet fellow hackers."],
            ["01:00 PM", "Inauguration", "The hackathon officially begins."],
            ["04:00 PM", "Hacking Begins", "Time to turn your ideas into reality."],
            ["06:00 PM", "Snacks", "Take a quick break and recharge."],
            ["07:00–09:00 PM", "Mentoring Session 1", "Get guidance from industry experts."],
            ["08:00–09:00 PM", "Dinner", "Dinner and networking."],
            ["12:00 AM", "Midnight Surprise 1", "A little surprise to keep the energy going!"],
        ],
    },
    {
        day: "DAY 02",
        title: "BUILD & BEND",
        date: "Day Two",
        events: [
            ["08:00 AM", "Breakfast", "Start your day with fresh energy."],
            ["01:30 PM", "Lunch", "Take a break and refuel."],
            ["05:00 PM", "Snacks", "A quick recharge."],
            ["06:00–07:00 PM", "MLH Seminar", "Explore Gemini & Copilot."],
            ["07:00–09:00 PM", "Mentoring Session 2", "Get feedback and refine your ideas."],
            ["08:00–09:00 PM", "Dinner", "Dinner time."],
            ["Post Dinner", "Tech Together MLH", "Connect, collaborate and learn."],
            ["12:00 AM", "Midnight Surprise 2", "Another surprise awaits!"],
        ],
    },
    {
        day: "DAY 03",
        title: "FROM CODE TO GLORY",
        date: "Day Three",
        events: [
            ["08:00 AM", "Breakfast", "Get ready for the final stretch."],
            ["10:00 AM", "Submission Deadline", "Submit your final projects."],
            ["10:00–12:00 PM", "Judging Round 1", "Projects evaluated by the judges."],
            ["12:00 PM", "Lunch", "Take a break."],
            ["01:30 PM", "Top 10 Announcement", "Discover the finalist teams."],
            ["02:00 PM", "Finalist Demo", "Showcase your innovation."],
            ["04:00 PM", "Winners Announcement", "Celebrate the winning teams!"],
            ["04:45 PM", "Closing Ceremony", "An unforgettable journey comes to an end."],
            ["05:00 PM", "Check-out", "Until next time!"],
        ],
    },
];

const EventTimelineSec = () => {
    const [activeDay, setActiveDay] = useState(0);

    const currentDay = days[activeDay];

    return (
        <section className="relative overflow-hidden bg-[#0F0B14] px-5 py-24 text-[#F7F4EE] md:px-16">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#3B146B]/30 blur-[130px]" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#FFB458]/10 blur-[130px]" />

            <div className="relative mx-auto max-w-6xl">

                {/* Heading */}
                <div className="mb-16 text-center">

                    <span className="mb-5 inline-block rounded-full border border-[#FFB458]/40 px-5 py-2 text-xs font-semibold tracking-[0.3em] text-[#FFB458]">
                        THE COUNTDOWN
                    </span>

                    <h2 className="text-5xl font-black tracking-tight md:text-7xl">
                        THREE DAYS.
                        <br />
                        <span className="text-[#FFB458]">
                            ONE JOURNEY.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-base text-[#F7F4EE]/60 md:text-lg">
                        48 hours of innovation, collaboration and
                        unforgettable experiences. Here's what's
                        waiting for you.
                    </p>
                </div>

                {/* Day Selector */}
                <div className="mb-14 flex flex-wrap justify-center gap-3">

                    {days.map((day, index) => (
                        <button
                            key={day.day}
                            onClick={() => setActiveDay(index)}
                            className={`rounded-full border px-7 py-3 text-sm font-bold transition-all duration-300 ${
                                activeDay === index
                                    ? "border-[#FFB458] bg-[#FFB458] text-[#0F0B14] shadow-[0_0_25px_rgba(255,180,88,0.25)]"
                                    : "border-white/20 bg-white/5 text-white/60 hover:border-[#FFB458] hover:text-[#FFB458]"
                            }`}
                        >
                            {day.day}
                        </button>
                    ))}

                </div>

                {/* Active Day Heading */}
                <div className="mb-12 flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-8 md:flex-row">

                    <div>
                        <p className="mb-2 text-sm font-semibold tracking-[0.3em] text-[#FFB458]">
                            {currentDay.date}
                        </p>

                        <h3 className="text-3xl font-black md:text-4xl">
                            {currentDay.title}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center">
                        <span className="text-3xl font-black text-[#FFB458]">
                            0{activeDay + 1}
                        </span>
                        <p className="text-xs tracking-widest text-white/50">
                            OF 03 DAYS
                        </p>
                    </div>

                </div>

                {/* Timeline */}
                <div className="relative mx-auto max-w-4xl">

                    {/* Vertical Line */}
                    <div className="absolute bottom-5 left-[7px] top-5 w-px bg-gradient-to-b from-[#FFB458] via-[#3B146B] to-transparent md:left-[110px]" />

                    <div className="space-y-7">

                        {currentDay.events.map((event, index) => (

                            <div
                                key={event[1]}
                                className="group relative grid grid-cols-[16px_1fr] gap-5 md:grid-cols-[90px_20px_1fr] md:gap-7"
                            >

                                {/* Time */}
                                <div className="hidden pt-5 text-right text-sm font-bold text-[#FFB458] md:block">
                                    {event[0]}
                                </div>

                                {/* Timeline Dot */}
                                <div className="relative z-10 mt-6 flex justify-center">
                                    <div className="h-4 w-4 rounded-full border-[3px] border-[#FFB458] bg-[#0F0B14] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#FFB458] group-hover:shadow-[0_0_20px_#FFB458]" />
                                </div>

                                {/* Event Card */}
                                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFB458]/50 hover:bg-[#3B146B]/30 md:p-6">

                                    <span className="mb-2 inline-block text-xs font-bold tracking-wider text-[#FFB458] md:hidden">
                                        {event[0]}
                                    </span>

                                    <h4 className="text-lg font-bold transition-colors group-hover:text-[#FFB458] md:text-xl">
                                        {event[1]}
                                    </h4>

                                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                                        {event[2]}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>

                {/* Bottom Text */}
                <div className="mt-20 text-center">
                    <p className="text-sm tracking-widest text-white/40">
                        THREE DAYS OF BUILDING. A LIFETIME OF MEMORIES.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default EventTimelineSec;
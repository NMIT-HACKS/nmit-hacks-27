"use client";

import { useEffect, useState } from "react";
import SparkleIcon from "../svgFiles/SparkleIcon";

const TARGET_DATE = new Date("2027-04-01T00:00:00+05:30").getTime();
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const DigitTile = ({ char }: { char: string }) => (
    <span className="relative inline-flex items-center justify-center w-12 h-16 sm:w-16 sm:h-22 md:w-20 md:h-28 rounded-2xl border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[4px_4px_0px_#3B146B] overflow-hidden select-none">
        <span className="absolute inset-x-0 top-1/2 h-px bg-primary-light/15 z-10 pointer-events-none" />
        <span className="inline-block h-[1em] w-[1ch] overflow-hidden text-4xl sm:text-5xl md:text-6xl font-black tabular-nums leading-none">
            <span
                className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateY(-${Number(char) * 10}%)` }}
            >
                {DIGITS.map((d) => (
                    <span key={d} className="h-[1em] leading-none text-center">
                        {d}
                    </span>
                ))}
            </span>
        </span>
    </span>
);

const Colon = () => (
    <span className="hidden sm:inline-flex flex-col gap-2.5 pb-6 px-0.5 md:px-1.5">
        <span className="h-2 w-2 rounded-full bg-primary-dark" />
        <span className="h-2 w-2 rounded-full bg-primary-dark" />
    </span>
);

const CountdownSec = () => {
    const [remaining, setRemaining] = useState<number | null>(null);

    useEffect(() => {
        const update = () => {
            const diff = TARGET_DATE - Date.now();
            setRemaining(diff > 0 ? diff : 0);
        };

        const initTimer = setTimeout(update, 0);
        const interval = setInterval(update, 1000);

        return () => {
            clearTimeout(initTimer);
            clearInterval(interval);
        };
    }, []);

    if (remaining !== null && remaining <= 0) {
        return null;
    }

    const totalSeconds = remaining ? Math.floor(remaining / 1000) : 0;
    const days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");

    const groups = [
        { label: "Days", value: days },
        { label: "Hours", value: hours },
        { label: "Minutes", value: minutes },
        { label: "Seconds", value: seconds },
    ];

    return (
        <section id="countdown" className="relative w-full bg-secondary text-primary-dark py-16 md:py-24 px-5 sm:px-8 lg:px-14 overflow-x-clip">
            <SparkleIcon className="size-5 text-primary absolute top-9 left-10 rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary-dark/70 absolute top-20 left-1/3 -rotate-6 pointer-events-none" />
            <SparkleIcon className="size-4 text-primary-dark absolute top-11 right-12 rotate-30 pointer-events-none" />

            <SparkleIcon className="hidden lg:block size-4 text-primary/80 absolute top-[46%] left-7 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden lg:block size-5 text-primary-dark/80 absolute top-[54%] right-8 rotate-6 pointer-events-none" />

            <SparkleIcon className="size-4 text-primary-dark absolute bottom-10 left-14 rotate-45 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary/75 absolute bottom-14 right-1/3 -rotate-12 pointer-events-none" />
            <SparkleIcon className="size-5 text-primary absolute bottom-9 right-10 -rotate-6 pointer-events-none" />

            <div className="max-w-6xl mx-auto rounded-3xl border-2 border-primary-dark bg-primary-light p-6 sm:p-10 md:p-14 shadow-[8px_8px_0px_#0F0B14] text-center">
                <span className="inline-block -rotate-1 rounded-full border-2 border-primary-dark bg-secondary px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_#0F0B14]">
                    APRIL 1, 2027 • NMIT BENGALURU
                </span>

                <p className="mt-4 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-primary-dark/75">
                    Hackathon begins in
                </p>

                <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-y-6 gap-x-4 sm:gap-3 md:gap-4">
                    {groups.map((group, idx) => (
                        <div key={group.label} className="contents sm:flex sm:items-center sm:gap-3 md:gap-4">
                            <div className="flex flex-col items-center">
                                <div className="flex items-center gap-1.5 sm:gap-2">
                                    {group.value.split("").map((char, charIdx) => (
                                        <DigitTile key={charIdx} char={char} />
                                    ))}
                                </div>
                                <span className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-dark/75">
                                    {group.label}
                                </span>
                            </div>

                            {idx < groups.length - 1 && <Colon />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CountdownSec;
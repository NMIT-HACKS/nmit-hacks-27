const tracks = [
    {
        number: "01",
        name: "Ai/ML",
        description: "Make machines smarter. Turn data, models, and bold ideas into something people can use.",
        tag: "Teach it something new",
        style: "bg-primary text-primary-light",
        mark: "✳",
    },
    {
        number: "02",
        name: "Blockchain/Web3",
        description: "Build what comes next with decentralized apps, digital ownership, and trustless tools.",
        tag: "Build beyond the usual",
        style: "bg-secondary text-primary-dark",
        mark: "⛓",
    },
    {
        number: "03",
        name: "Cybersecurity",
        description: "Think like a defender. Create the tools and systems that make our digital world safer.",
        tag: "Make the internet safer",
        style: "bg-primary-light text-primary-dark",
        mark: "⌑",
    },
    {
        number: "04",
        name: "Game dev",
        description: "Dream up a world, design the rules, and make something people can't stop playing.",
        tag: "Play is the point",
        style: "bg-primary text-primary-light",
        mark: "✦",
    },
    {
        number: "05",
        name: "open innovation",
        description: "No box to think inside. Pick a problem you care about and build your own kind of solution.",
        tag: "Your idea. Your rules.",
        style: "bg-primary-light text-primary-dark",
        mark: "↗",
    },
];

const TracksSec = () => {
    return (
        <section
            id="tracks"
            aria-labelledby="tracks-heading"
            className="relative overflow-hidden bg-primary-dark px-5 py-20 text-primary-light sm:px-8 sm:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex -rotate-2 items-center rounded-md border border-primary-light/30 bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary-light shadow-[3px_3px_0_#FFB458]">
                        The idea playground
                    </span>
                    <span className="rounded-md border border-primary-dark bg-secondary px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary-dark">
                        05 tracks · 01 big weekend
                    </span>
                </div>

                <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <h2
                        id="tracks-heading"
                        className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl"
                    >
                        Pick a Track.
                        <br />
                        <span className="bg-secondary px-2 text-primary-dark">Make a dent.</span>
                    </h2>
                    <p className="max-w-md text-sm font-medium leading-6 text-primary-light/75 sm:text-base">
                        Big idea, tiny prototype, or a team-ready solution — there&apos;s room to build it your way.
                        Find your lane and get making.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-5">
                    {tracks.map((track) => (
                        <article
                            key={track.number}
                            tabIndex={0}
                            className={`group relative flex h-72 w-full max-w-md flex-[1_1_18rem] flex-col overflow-hidden rounded-xl border-2 border-primary-light/20 p-6 shadow-[5px_5px_0_#3B146B] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${track.style}`}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-10 text-[10rem] font-black leading-none opacity-[0.1] transition-transform duration-300 group-hover:rotate-12 group-focus:rotate-12"
                            >
                                {track.number}
                            </span>

                            <div className="relative flex items-start justify-between">
                                <span className="rounded border border-current/40 px-2 py-1 text-xs font-bold">
                                    TRACK {track.number}
                                </span>
                                <span aria-hidden="true" className="text-4xl font-black leading-none">
                                    {track.mark}
                                </span>
                            </div>

                            <div className="relative flex flex-1 flex-col items-center justify-center text-center transition-all duration-300 group-hover:justify-end group-hover:text-left group-focus:justify-end group-focus:text-left max-md:justify-end max-md:text-left">
                                <h3 className="max-w-lg text-3xl font-black leading-[0.95] tracking-[-0.05em] transition-all duration-300 group-hover:mb-auto group-hover:self-start group-focus:mb-auto group-focus:self-start sm:text-4xl">
                                    {track.name}
                                </h3>
                                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus:mt-4 group-focus:grid-rows-[1fr] group-focus:opacity-100 max-md:mt-4 max-md:grid-rows-[1fr] max-md:opacity-100">
                                    <div className="overflow-hidden">
                                        <p className="max-w-lg text-sm font-medium leading-6 opacity-85">
                                            {track.description}
                                        </p>
                                        <span className="mt-4 inline-flex -rotate-1 rounded-md border border-primary-dark/30 bg-primary-dark px-3 py-1.5 text-xs font-bold text-primary-light shadow-[2px_2px_0_#FFB458]">
                                            {track.tag}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-10 flex items-center justify-center gap-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-primary-light/75 sm:text-sm">
                    <span aria-hidden="true" className="text-xl">✳</span>
                    <p>One team. Any background. Just build something meaningful.</p>
                    <span aria-hidden="true" className="text-xl">✳</span>
                </div>
            </div>
        </section>
    );
};

export default TracksSec;

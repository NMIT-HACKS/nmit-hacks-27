const podium = [
    {
        place: "1st place",
        title: "Grand champion",
        detail: "For the team with the most outstanding project overall.",
        number: "01",
        style: "bg-primary text-primary-light",
    },
    {
        place: "2nd place",
        title: "Runner-up",
        detail: "Recognizing a brilliant idea brought to life with craft.",
        number: "02",
        style: "bg-primary-light text-primary-dark",
    },
    {
        place: "3rd place",
        title: "Third place",
        detail: "Celebrating a standout build and the team behind it.",
        number: "03",
        style: "bg-secondary text-primary-dark",
    },
];

const trackPrizes = [
    { name: "Ai/ML", style: "bg-primary-light text-primary-dark" },
    { name: "Blockchain/Web3", style: "bg-primary text-primary-light" },
    { name: "Cybersecurity", style: "bg-secondary text-primary-dark" },
    { name: "Game dev", style: "bg-primary-light text-primary-dark" },
    { name: "open innovation", style: "bg-primary text-primary-light" },
];

const PrizesSec = () => {
    return (
        <section
            id="prizes"
            aria-labelledby="prizes-heading"
            className="relative overflow-hidden bg-primary-dark px-5 py-20 text-primary-light sm:px-8 sm:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex rotate-2 items-center rounded-md border border-primary-light/30 bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary-light shadow-[3px_3px_0_#FFB458]">
                        Built to be celebrated
                    </span>
                    <span className="rounded-md border border-primary-light/30 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em]">
                        The prize board
                    </span>
                </div>

                <div className="mb-12 grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end">
                    <h2
                        id="prizes-heading"
                        className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl"
                    >
                        Build bold.
                        <br />
                        <span className="bg-secondary px-2 text-primary-dark">Earn your bragging rights.</span>
                    </h2>
                    <p className="max-w-md text-sm font-medium leading-6 text-primary-light/75 sm:text-base">
                        Standout teams can take home an overall podium place —  and every track has its own award to
                        chase.
                    </p>
                </div>

                <div className="mb-16">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-3 w-3 rotate-45 bg-secondary" aria-hidden="true" />
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em]">Overall winners</h3>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {podium.map((award) => (
                            <article
                                key={award.number}
                                className={`group relative flex min-h-64 flex-col overflow-hidden rounded-xl border-2 border-primary-light/20 p-6 shadow-[5px_5px_0_#3B146B] transition-transform duration-200 hover:-translate-y-1 ${award.style}`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute -right-2 -top-8 text-[9rem] font-black leading-none opacity-15 text-secondary transition-transform duration-300 group-hover:rotate-12"
                                >
                                    {award.number}
                                </span>
                                <span className="relative w-fit rounded border border-current/40 px-2 py-1 text-xs font-bold uppercase tracking-[0.12em]">
                                    {award.place}
                                </span>
                                <div className="relative mt-auto pt-12">
                                    <h4 className="text-3xl font-black leading-none tracking-[-0.05em] sm:text-4xl">
                                        {award.title}
                                    </h4>
                                    <p className="mt-3 max-w-sm text-sm font-medium leading-6 opacity-80">
                                        {award.detail}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="h-3 w-3 rotate-45 bg-secondary" aria-hidden="true" />
                            <h3 className="text-sm font-bold uppercase tracking-[0.16em]">Track prizes</h3>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-[0.12em] text-primary-light/60">
                            One award for every track
                        </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {trackPrizes.map((track, index) => (
                            <article
                                key={track.name}
                                className={`flex min-h-44 flex-col justify-between rounded-xl border-2 border-primary-dark/30 p-5 shadow-[4px_4px_0_#FFB458] ${track.style}`}
                            >
                                <span className="text-xs font-bold uppercase tracking-[0.14em]">
                                    Track {String(index + 1).padStart(2, "0")} award
                                </span>
                                <div>
                                    <h4 className="text-xl font-black leading-tight tracking-[-0.04em]">{track.name}</h4>
                                    <p className="mt-2 text-xs font-medium leading-5">
                                        Best project in the {track.name} track
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};


export default PrizesSec;

const podium = [
    {
        place: "1st place",
        title: "Grand champion",
        detail: "For the team with the most outstanding project overall.",
        number: "01",
        amount: "₹50,000",
        height: "sm:h-80",
        order: "sm:order-2",
        style: "bg-primary text-primary-light",
    },
    {
        place: "2nd place",
        title: "Runner-up",
        detail: "Recognizing a brilliant idea brought to life with craft.",
        number: "02",
        amount: "₹30,000",
        height: "sm:h-64",
        order: "sm:order-1",
        style: "bg-primary-light text-primary-dark",
    },
    {
        place: "3rd place",
        title: "Third place",
        detail: "Celebrating a standout build and the team behind it.",
        number: "03",
        amount: "₹20,000",
        height: "sm:h-56",
        order: "sm:order-3",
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
                    <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:items-end sm:gap-4">
                        {podium.map((award) => (
                            <article
                                key={award.number}
                                className={`group flex w-full max-w-sm flex-col items-center sm:max-w-none sm:flex-1 ${award.order}`}
                            >
                                <span
                                    className={`z-10 mb-[-1.5rem] inline-flex h-16 w-16 items-center justify-center rounded-full border-4 border-primary-light/40 text-3xl font-black shadow-[0_0_24px_#FFB45855] transition-transform duration-200 group-hover:-translate-y-1 ${award.style}`}
                                >
                                    {award.number}
                                </span>
                                <div
                                    className={`flex h-56 w-full flex-col items-center rounded-t-2xl border-2 border-primary-light/20 px-5 pb-5 pt-10 text-center shadow-[5px_5px_0_#3B146B] transition-transform duration-200 group-hover:-translate-y-1 sm:justify-start ${award.height} ${award.style}`}
                                >
                                    <span className="rounded-md border border-current/20 bg-primary-dark/10 px-4 py-1.5 text-sm font-black tracking-wide">
                                        {award.amount}
                                    </span>
                                    <div className="mt-auto sm:mt-6">
                                        <p className="text-xs font-bold uppercase tracking-[0.14em] opacity-75">
                                            {award.place}
                                        </p>
                                        <h4 className="mt-1 text-xl font-black leading-tight tracking-[-0.04em] sm:text-2xl">
                                            {award.title}
                                        </h4>
                                        <p className="mt-2 text-xs font-medium leading-5 opacity-80 sm:text-sm">
                                            {award.detail}
                                        </p>
                                    </div>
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
                    <div className="rounded-2xl border-2 border-secondary bg-primary-dark px-5 py-7 text-center shadow-[5px_5px_0_#3B146B] sm:px-8 sm:py-9">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-light/70">
                            Track prizes
                        </p>
                        <p className="mt-2 text-4xl font-black tracking-[-0.05em] text-secondary sm:text-5xl">
                            ₹10,000
                        </p>
                        <p className="mt-2 text-sm font-medium text-primary-light/75">
                            Awarded to the best project in each track
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-2">
                            {trackPrizes.map((track) => (
                                <span
                                    key={track.name}
                                    className={`rounded-full border border-primary-light/20 px-3 py-1.5 text-xs font-bold ${track.style}`}
                                >
                                    {track.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default PrizesSec;

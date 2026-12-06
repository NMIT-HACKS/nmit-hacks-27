const teamGroups = [
    {
        number: "01",
        name: "Core organizers",
        role: "Leadership & strategy",
        detail: "Keeping the hackathon ambitious, on schedule, and centered on builders.",
        style: "bg-primary text-primary-light",
    },
    {
        number: "02",
        name: "Tech team",
        role: "Build & operations",
        detail: "Running the systems, tools, and technical support behind the weekend.",
        style: "bg-secondary text-primary-dark",
    },
    {
        number: "03",
        name: "Design crew",
        role: "Experience & creative",
        detail: "Shaping the look, feel, and every detail of the on-site experience.",
        style: "bg-primary-light text-primary-dark",
    },
    {
        number: "04",
        name: "Outreach",
        role: "Community & partnerships",
        detail: "Connecting participants, mentors, sponsors, and the wider community.",
        style: "bg-primary text-primary-light",
    },
];

const TeamSec = () => {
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

                <div className="mb-12 grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end">
                    <h2
                        id="team-heading"
                        className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl"
                    >
                        Meet the
                        <br />
                        <span className="bg-secondary px-2 text-primary-dark">team.</span>
                    </h2>
                    <p className="max-w-md text-sm font-medium leading-6 text-primary-light/75 sm:text-base">
                        A crew of Builders, organizers, designers, and community people working to make the
                        hackathon happen.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {teamGroups.map((team) => (
                        <article
                            key={team.number}
                            className={`group relative flex min-h-72 flex-col overflow-hidden rounded-xl border-2 border-primary-light/20 p-6 shadow-[5px_5px_0_#3B146B] transition-transform duration-200 hover:-translate-y-1 ${team.style}`}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-8 text-[9rem] font-black leading-none opacity-15 text-secondary transition-transform duration-300 group-hover:rotate-12"
                            >
                                {team.number}
                            </span>

                            <div className="relative flex items-start justify-between">
                                <span className="rounded border border-current/40 px-2 py-1 text-xs font-bold uppercase tracking-[0.12em]">
                                    Team {team.number}
                                </span>
                            </div>

                            <div className="relative mt-auto pt-12">
                                <h3 className="text-3xl font-black leading-[0.95] tracking-[-0.05em]">
                                    {team.name}
                                </h3>
                                <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] opacity-75">
                                    {team.role}
                                </p>
                                <p className="mt-4 text-sm font-medium leading-6 opacity-80">
                                    {team.detail}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSec;

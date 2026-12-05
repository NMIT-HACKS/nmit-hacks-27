import SparkleIcon from "../svgFiles/SparkleIcon";

const STATS = [
    { value: "2,500+", label: "alumni hackers" },
    { value: "500+", label: "shipped projects" },
    { value: "9,000+", label: "total applications" },
];

const FEEDBACKS = [
    {
        name: "ABC1",
        handle: "@ABC1",
        quote: "Came in as a first-timer intimidated by hackathons. The Mentors broke down our architecture at and helped us ship a working MVP.",
        card: "bg-white text-primary-dark shadow-[5px_5px_0px_#0F0B14] lg:rotate-2",
        avatar: "bg-primary",
        handleColor: "text-primary-dark/60",
    },
    {
        name: "ABC2",
        handle: "@ABC2",
        quote: "Zero fluff, fast Wi-Fi, great food, and a jury that actually reads your code. Easily my favorite hackathon.",
        card: "bg-primary-dark text-primary-light shadow-[5px_5px_0px_#3B146B] lg:-rotate-2 lg:translate-y-6",
        avatar: "bg-secondary",
        handleColor: "text-primary-light/60",
    },
    {
        name: "ABC3",
        handle: "@ABC3",
        quote: "Traveled to Bengaluru with a rough idea and left with a deployed project, solid dev connections, and a clear roadmap to scale it.",
        card: "bg-primary text-primary-light shadow-[5px_5px_0px_#0F0B14] lg:rotate-1 lg:translate-x-4",
        avatar: "bg-secondary",
        handleColor: "text-primary-light/70",
    },
    {
        name: "ABC4",
        handle: "@ABC4",
        quote: "One of the best-run national hackathons on campus. Smooth logistics, sharp mentor feedback, and genuine energy across all 48 hours.",
        card: "bg-white text-primary-dark shadow-[5px_5px_0px_#0F0B14] lg:-rotate-2 lg:translate-y-4",
        avatar: "bg-primary-dark",
        handleColor: "text-primary-dark/60",
    },
];

const AVATAR_COLORS = ["bg-primary", "bg-primary-light", "bg-white", "bg-primary-dark"];

const FeedbackSec = () => {
    return (
        <section id="community" className="relative bg-secondary text-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14 overflow-hidden">

            {/* decorative sparkles */}
            <SparkleIcon className="size-5 text-primary absolute top-9 left-10 rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary-dark/70 absolute top-20 left-1/3 -rotate-6 pointer-events-none" />
            <SparkleIcon className="size-4 text-primary-dark absolute top-11 right-12 rotate-30 pointer-events-none" />

            <SparkleIcon className="hidden lg:block size-4 text-primary/80 absolute top-[46%] left-7 -rotate-12 pointer-events-none" />
            <SparkleIcon className="hidden lg:block size-5 text-primary-dark/80 absolute top-[54%] right-8 rotate-6 pointer-events-none" />

            <SparkleIcon className="size-4 text-primary-dark absolute bottom-10 left-14 rotate-45 pointer-events-none" />
            <SparkleIcon className="hidden sm:block size-3 text-primary/75 absolute bottom-14 right-1/3 -rotate-12 pointer-events-none" />
            <SparkleIcon className="size-5 text-primary absolute bottom-9 right-10 -rotate-6 pointer-events-none" />

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                <div className="lg:col-span-5">
                    <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.03]">
                        What do
                        <br />
                        hackers say?    
                    </h2>

                    <p className="mt-5 font-sans text-sm sm:text-base text-primary-dark/80 leading-relaxed max-w-sm">
                        Join thousands of student developers, designers, and makers sharing late-night breakthroughs, repos, and wins across NMIT Hacks.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-6 sm:gap-8">
                        {STATS.map((stat) => (
                            <div key={stat.label}>
                                <p className="text-2xl sm:text-3xl font-bold tracking-tight leading-none">
                                    {stat.value}
                                </p>
                                <p className="font-sans text-xs text-primary-dark/75 mt-1.5">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#3B146B] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#3B146B]"
                        >
                            <span>Join the community</span>
                            <span>↗</span>
                        </a>

                        <div className="flex items-center -space-x-2.5">
                            {AVATAR_COLORS.map((bg, i) => (
                                <span
                                    key={i}
                                    className={`inline-block h-9 w-9 rounded-full border-2 border-primary-dark ${bg}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-7 relative">
                    <SparkleIcon className="hidden sm:block size-4 text-primary-dark absolute -top-4 -left-3" />
                    <SparkleIcon className="hidden sm:block size-5 text-primary-dark absolute top-4 -right-2" />
                    <SparkleIcon className="hidden sm:block size-4 text-primary absolute -bottom-5 left-6" />
                    <SparkleIcon className="hidden sm:block size-4 text-primary-dark absolute -bottom-4 right-4" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                        {FEEDBACKS.map((item) => (
                            <div
                                key={item.handle}
                                className={`rounded-2xl border-2 border-primary-dark p-5 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${item.card}`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={`h-10 w-10 rounded-full border-2 border-primary-dark shrink-0 ${item.avatar}`} />
                                    <div>
                                        <p className="text-sm font-bold leading-tight">{item.name}</p>
                                        <p className={`text-xs ${item.handleColor}`}>{item.handle}</p>
                                    </div>
                                </div>

                                <p className="mt-3.5 font-sans text-xs sm:text-sm leading-relaxed">
                                    {item.quote}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeedbackSec;

import { InfiniteRibbon } from "./InfiniteRibbon";
import Star1Icon from "../svgFiles/Star1Icon";
import Star2Icon from "../svgFiles/Star2Icon";

const RibbonComp = () => {
    return (
        <div className="relative z-20 -my-12 sm:-my-14 py-12 overflow-x-clip select-none pointer-events-none">
            <div className="w-[112%] ml-[-6%]">
                <InfiniteRibbon
                    duration={34}
                    rotation={-2.5}
                    className="bg-primary! text-primary-light! dark:bg-primary! dark:text-primary-light! border-y-2 border-primary-dark py-2.5! text-xs! sm:text-sm! font-bold uppercase tracking-widest shadow-[0_4px_0_#0F0B14]"
                >
                    <span className="inline-flex items-center gap-4 whitespace-nowrap">
                        NMIT HACKS 10TH EDITION
                        <Star2Icon className="inline-block size-4 shrink-0" />
                        CELEBRATING A DECADE SINCE 2018
                        <Star2Icon className="inline-block size-4 shrink-0" />
                        9,000+ APPLICATIONS
                        <Star2Icon className="inline-block size-4 shrink-0" />
                        AT NMIT BENGALURU
                        <Star2Icon className="inline-block size-4 shrink-0" />
                    </span>
                </InfiniteRibbon>

                <InfiniteRibbon
                    duration={38}
                    reverse={true}
                    rotation={2.5}
                    className="-mt-8 sm:-mt-10 bg-secondary! text-primary-dark! dark:bg-secondary! dark:text-primary-dark! border-y-2 border-primary-dark py-2.5! text-xs! sm:text-sm! font-bold uppercase tracking-widest shadow-[0_4px_0_#0F0B14]"
                >
                    <span className="inline-flex items-center gap-4 whitespace-nowrap">
                        9 SUCCESSFUL EDITIONS
                        <Star1Icon className="size-4" />
                        65+ PROJECTS BUILT
                        <Star1Icon className="size-4" />
                        25+ INDUSTRY MENTORS
                        <Star1Icon className="size-4" />
                        48H NON-STOP SPRINT
                        <Star1Icon className="size-4" />
                    </span>
                </InfiniteRibbon>
            </div>
        </div>
    );
};

export default RibbonComp;

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Maximize2, Minimize2, QrCode } from "lucide-react";
import DownloadIcon from "../svgFiles/DownloadIcon";

const BROCHURE_URL = "/assets/brochure.pdf";
const BROCHURE_NAME = "NMIT-Hacks-27-Brochure.pdf";
const SCANNER_URL = "https://nmithacks.com/scan";

const HeroControls = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // Start hidden and non-interactive
    useLayoutEffect(() => {
        if (!panelRef.current) return;
        const buttons = panelRef.current.querySelectorAll("[data-ctrl]");
        gsap.set(panelRef.current, { pointerEvents: "none" });
        gsap.set(buttons, { autoAlpha: 0, y: 24, scale: 0.85 });
    }, []);

    // Keep the icon in sync when fullscreen is exited with Esc
    useEffect(() => {
        const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", onChange);
        return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    const setOpen = (open: boolean) => {
        if (!panelRef.current) return;
        const buttons = panelRef.current.querySelectorAll("[data-ctrl]");

        gsap.set(panelRef.current, { pointerEvents: open ? "auto" : "none" });
        gsap.to(buttons, {
            autoAlpha: open ? 1 : 0,
            y: open ? 0 : 24,
            scale: open ? 1 : 0.85,
            duration: open ? 0.5 : 0.3,
            stagger: open ? { each: 0.07, from: "end" } : 0,
            ease: open ? "back.out(1.7)" : "power3.in",
            overwrite: "auto",
        });
    };

    const toggleFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
            return;
        }
        document.getElementById("home")?.requestFullscreen().catch(() => {});
    };

    return (
        <div
            ref={rootRef}
            // Invisible hover zone, bottom-right, desktop/tablet only
            className="absolute bottom-0 right-0 z-30 hidden size-16 md:block"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={(e) => {
                if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
            }}
        >
            <div
                ref={panelRef}
                className="absolute bottom-full right-0 flex w-16 flex-col items-center gap-2 pb-2"
            >
                <a
                    data-ctrl
                    href={SCANNER_URL}
                    aria-label="Scanner"
                    className="inline-flex size-10 items-center justify-center rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[3px_3px_0px_#FFB458] transition-colors duration-150 hover:bg-secondary hover:text-primary-dark"
                >
                    <QrCode className="size-4" aria-hidden="true" />
                </a>

                <a
                    data-ctrl
                    href={BROCHURE_URL}
                    download={BROCHURE_NAME}
                    aria-label="Download brochure"
                    className="inline-flex size-10 items-center justify-center rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[3px_3px_0px_#FFB458] transition-colors duration-150 hover:bg-secondary hover:text-primary-dark"
                >
                    <span className="inline-flex size-4 [&_svg]:size-4" aria-hidden="true">
                        <DownloadIcon />
                    </span>
                </a>

                <button
                    data-ctrl
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-primary-dark bg-secondary text-primary-dark shadow-[3px_3px_0px_#0F0B14] transition-colors duration-150 hover:bg-white"
                >
                    {isFullscreen ? (
                        <Minimize2 className="size-4" aria-hidden="true" />
                    ) : (
                        <Maximize2 className="size-4" aria-hidden="true" />
                    )}
                </button>
            </div>
        </div>
    );
};

export default HeroControls;
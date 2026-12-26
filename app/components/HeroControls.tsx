"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronUp, Maximize2, Minimize2, QrCode } from "lucide-react";
import DownloadIcon from "../svgFiles/DownloadIcon";

const BROCHURE_URL = "/assets/brochure.pdf";
const BROCHURE_NAME = "NMIT-Hacks-27-Brochure.pdf";

const HeroControls = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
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

    const animatePanel = useCallback((open: boolean) => {
        if (!panelRef.current) return;
        const buttons = panelRef.current.querySelectorAll("[data-ctrl]");

        gsap.set(panelRef.current, { pointerEvents: open ? "auto" : "none" });
        gsap.to(buttons, {
            autoAlpha: open ? 1 : 0,
            y: open ? 0 : 24,
            scale: open ? 1 : 0.85,
            duration: open ? 0.45 : 0.28,
            stagger: open ? { each: 0.06, from: "end" } : 0,
            ease: open ? "back.out(1.7)" : "power3.in",
            overwrite: "auto",
        });
    }, []);

    const toggleOpen = () => {
        setIsOpen((prev) => {
            const next = !prev;
            animatePanel(next);
            return next;
        });
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (e: MouseEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) {
                setIsOpen(false);
                animatePanel(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
                animatePanel(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, animatePanel]);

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
            className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex flex-col items-center"
        >
            <div
                ref={panelRef}
                className="absolute bottom-full right-0 flex w-11 flex-col items-center gap-2.5 pb-2.5"
            >
                <a
                    data-ctrl
                    href={"/scan"}
                    aria-label="Scanner"
                    title="Scanner"
                    className="inline-flex size-10 items-center justify-center rounded-full border-2 border-primary-dark bg-primary-dark text-primary-light shadow-[3px_3px_0px_#FFB458] transition-colors duration-150 hover:bg-secondary hover:text-primary-dark"
                >
                    <QrCode className="size-4" aria-hidden="true" />
                </a>

                <a
                    data-ctrl
                    href={BROCHURE_URL}
                    download={BROCHURE_NAME}
                    aria-label="Download brochure"
                    title="Download brochure"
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
                    title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-primary-dark bg-secondary text-primary-dark shadow-[3px_3px_0px_#0F0B14] transition-colors duration-150 hover:bg-white"
                >
                    {isFullscreen ? (
                        <Minimize2 className="size-4" aria-hidden="true" />
                    ) : (
                        <Maximize2 className="size-4" aria-hidden="true" />
                    )}
                </button>
            </div>

            <button
                type="button"
                onClick={toggleOpen}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Hide quick actions" : "Show quick actions"}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-primary-dark bg-secondary text-primary-dark shadow-[4px_4px_0px_#0F0B14] transition-all duration-200 hover:bg-white active:translate-x-0.5 active:translate-y-0.5"
            >
                <ChevronUp
                    className={`size-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                />
            </button>
        </div>
    );
};

export default HeroControls;

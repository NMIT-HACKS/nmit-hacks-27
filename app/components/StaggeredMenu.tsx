"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export interface StaggeredMenuItem {
    label: string;
    ariaLabel: string;
    link: string;
}
export interface StaggeredMenuSocialItem {
    label: string;
    link: string;
}
export interface StaggeredMenuProps {
    position?: "left" | "right";
    items?: StaggeredMenuItem[];
    socialItems?: StaggeredMenuSocialItem[];
    displaySocials?: boolean;
    displayItemNumbering?: boolean;
    logoText?: string;
    isFixed?: boolean;
    closeOnClickAway?: boolean;
    onMenuOpen?: () => void;
    onMenuClose?: () => void;
}

const COLORS = {
    light: "#F7F4EE",
    dark: "#0F0B14",
    darkPanel: "#1A1420",
    secondary: "#FFB458",
    accent: "#3B146B",
};

const DEFAULT_ITEMS: StaggeredMenuItem[] = [
    { label: "Home", ariaLabel: "Go to home", link: "#home" },
    { label: "About Us", ariaLabel: "About", link: "#about" },
    { label: "Countdown", ariaLabel: "Countdown", link: "#countdown" },
    { label: "Tracks", ariaLabel: "Tracks", link: "#tracks" },
    { label: "Prizes", ariaLabel: "Prizes", link: "#prizes" },
    { label: "Sponsors", ariaLabel: "Sponsors", link: "#sponsors" },
    { label: "Event Timeline", ariaLabel: "Event Timeline", link: "#timeline" },
    { label: "Meet The Team", ariaLabel: "Teams", link: "#team" },
    { label: "FAQs", ariaLabel: "FAQs", link: "#faq" },
    { label: "Campus Map", ariaLabel: "Campus Map", link: "#map" },
    { label: "Contact Us", ariaLabel: "Contact", link: "#contact" },
];

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
    position = "right",
    items = DEFAULT_ITEMS,
    isFixed = true,
    closeOnClickAway = true,
    onMenuOpen,
    onMenuClose,
}) => {
    const [open, setOpen] = useState(false);
    const openRef = useRef(false);
    const busyRef = useRef(false);

    const panelRef = useRef<HTMLDivElement | null>(null);
    const preLayersRef = useRef<HTMLDivElement | null>(null);
    const plusHRef = useRef<HTMLSpanElement | null>(null);
    const plusVRef = useRef<HTMLSpanElement | null>(null);
    const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

    const openTlRef = useRef<gsap.core.Timeline | null>(null);
    const closeTweenRef = useRef<gsap.core.Tween | null>(null);
    const spinTweenRef = useRef<gsap.core.Timeline | null>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const panel = panelRef.current;
            const preContainer = preLayersRef.current;
            if (!panel) return;
            const layers = preContainer
                ? (Array.from(preContainer.querySelectorAll(".sm-prelayer")) as HTMLElement[])
                : [];
            const offscreen = position === "left" ? -100 : 100;
            gsap.set([panel, ...layers], { xPercent: offscreen, x: 0 });
            gsap.set(plusHRef.current, { rotate: 0, transformOrigin: "50% 50%" });
            gsap.set(plusVRef.current, { rotate: 90, transformOrigin: "50% 50%" });
        }, panelRef);
        return () => ctx.revert();
    }, [position]);

    const buildOpenTimeline = useCallback(() => {
        const panel = panelRef.current;
        const layers = preLayersRef.current
            ? (Array.from(preLayersRef.current.querySelectorAll(".sm-prelayer")) as HTMLElement[])
            : [];
        if (!panel) return null;

        openTlRef.current?.kill();
        closeTweenRef.current?.kill();

        const itemEls = Array.from(panel.querySelectorAll(".sm-item-label")) as HTMLElement[];
        const socialTitle = panel.querySelector(".sm-socials-title") as HTMLElement | null;
        const socialLinks = Array.from(panel.querySelectorAll(".sm-social-link")) as HTMLElement[];

        const offscreen = position === "left" ? -100 : 100;
        if (itemEls.length) gsap.set(itemEls, { yPercent: 130, rotate: 6 });
        if (socialTitle) gsap.set(socialTitle, { opacity: 0, y: 10 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 16, opacity: 0 });

        const tl = gsap.timeline({ paused: true });

        layers.forEach((el, i) => {
            tl.fromTo(el, { xPercent: offscreen }, { xPercent: 0, duration: 0.45, ease: "power4.out" }, i * 0.08);
        });

        const lastTime = layers.length ? (layers.length - 1) * 0.08 : 0;
        const panelStart = lastTime + (layers.length ? 0.08 : 0);

        tl.fromTo(panel, { xPercent: offscreen }, { xPercent: 0, duration: 0.6, ease: "power4.out" }, panelStart);

        if (itemEls.length) {
            tl.to(
                itemEls,
                { yPercent: 0, rotate: 0, duration: 0.8, ease: "power4.out", stagger: 0.08 },
                panelStart + 0.15
            );
        }
        if (socialTitle) tl.to(socialTitle, { opacity: 1, y: 0, duration: 0.4 }, panelStart + 0.3);
        if (socialLinks.length) {
            tl.to(socialLinks, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power3.out" }, panelStart + 0.35);
        }

        openTlRef.current = tl;
        return tl;
    }, [position]);

    const playOpen = useCallback(() => {
        if (busyRef.current) return;
        busyRef.current = true;
        const tl = buildOpenTimeline();
        if (tl) {
            tl.eventCallback("onComplete", () => (busyRef.current = false));
            tl.play(0);
        } else {
            busyRef.current = false;
        }
    }, [buildOpenTimeline]);

    const playClose = useCallback(() => {
        openTlRef.current?.kill();
        openTlRef.current = null;
        const panel = panelRef.current;
        const layers = preLayersRef.current
            ? (Array.from(preLayersRef.current.querySelectorAll(".sm-prelayer")) as HTMLElement[])
            : [];
        if (!panel) return;
        const offscreen = position === "left" ? -100 : 100;
        closeTweenRef.current?.kill();
        closeTweenRef.current = gsap.to([...layers, panel], {
            xPercent: offscreen,
            duration: 0.35,
            ease: "power3.in",
            overwrite: "auto",
            onComplete: () => {
                busyRef.current = false;
            },
        });
    }, [position]);

    const animateIcon = useCallback((opening: boolean) => {
        spinTweenRef.current?.kill();
        const h = plusHRef.current;
        const v = plusVRef.current;
        if (!h || !v) return;
        if (opening) {
            spinTweenRef.current = gsap
                .timeline({ defaults: { ease: "power4.out" } })
                .to(h, { rotate: 45, duration: 0.4 }, 0)
                .to(v, { rotate: -45, duration: 0.4 }, 0);
        } else {
            spinTweenRef.current = gsap
                .timeline({ defaults: { ease: "power3.inOut" } })
                .to(h, { rotate: 0, duration: 0.3 }, 0)
                .to(v, { rotate: 90, duration: 0.3 }, 0);
        }
    }, []);

    const toggleMenu = useCallback(() => {
        const target = !openRef.current;
        openRef.current = target;
        setOpen(target);
        animateIcon(target);
        if (target) {
            onMenuOpen?.();
            playOpen();
        } else {
            onMenuClose?.();
            playClose();
        }
    }, [playOpen, playClose, animateIcon, onMenuOpen, onMenuClose]);

    const closeMenu = useCallback(() => {
        if (!openRef.current) return;
        openRef.current = false;
        setOpen(false);
        animateIcon(false);
        onMenuClose?.();
        playClose();
    }, [playClose, animateIcon, onMenuClose]);

    React.useEffect(() => {
        if (!closeOnClickAway || !open) return;
        const handler = (e: MouseEvent) => {
            if (
                panelRef.current &&
                !panelRef.current.contains(e.target as Node) &&
                toggleBtnRef.current &&
                !toggleBtnRef.current.contains(e.target as Node)
            ) {
                closeMenu();
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [closeOnClickAway, open, closeMenu]);

    return (
        <div className={isFixed ? "fixed inset-0 z-50 pointer-events-none overflow-hidden" : "relative w-full h-full overflow-hidden"}>
            {/* Menu button only — top right (or left), nothing else */}
            <button
                ref={toggleBtnRef}
                type="button"
                onClick={toggleMenu}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className={`sm-toggle-btn opacity-0 pointer-events-auto fixed top-4 z-50 inline-flex items-center gap-2 rounded-full border-2 border-primary-dark text-primary hover:-translate-y-0.5 duration-200 px-3 py-1.5 sm:top-5 sm:px-4 sm:py-2 bg-secondary font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider ${position === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"
                    }`}
                style={{
                    boxShadow: `3px 3px 0px ${COLORS.accent}`,
                }}
            >
                <span>{open ? "Close Menu" : "Open Menu"}</span>
                <span
                    className="relative inline-flex h-[12px] w-[12px] items-center justify-center"
                    aria-hidden="true"
                >
                    <span
                        ref={plusHRef}
                        className="absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{ background: COLORS.dark }}
                    />
                    <span
                        ref={plusVRef}
                        className="absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{ background: COLORS.dark }}
                    />
                </span>
            </button>

            <div
                ref={preLayersRef}
                className={`pointer-events-none absolute top-0 bottom-0 z-40 h-full w-full max-w-md sm:max-w-lg ${position === "left" ? "left-0" : "right-0"
                    }`}
                aria-hidden="true"
            >
                <div
                    className={`sm-prelayer absolute top-0 h-full w-full ${position === "left" ? "-translate-x-full" : "translate-x-full"
                        }`}
                    style={{
                        [position === "left" ? "left" : "right"]: 0,
                        background: COLORS.secondary,
                        borderRadius:
                            position === "left" ? "0 32px 32px 0" : "32px 0 0 32px",
                    } as React.CSSProperties}
                />
                <div
                    className={`sm-prelayer absolute top-0 h-full w-full ${position === "left" ? "-translate-x-full" : "translate-x-full"
                        }`}
                    style={{
                        [position === "left" ? "left" : "right"]: 0,
                        background: COLORS.accent,
                        borderRadius:
                            position === "left" ? "0 32px 32px 0" : "32px 0 0 32px",
                    } as React.CSSProperties}
                />
            </div>

            <aside
                ref={panelRef}
                className={`absolute top-0 z-40 flex h-full w-full max-w-md flex-col overflow-y-auto p-10 pt-24 sm:max-w-lg ${position === "left" ? "left-0 -translate-x-full" : "right-0 translate-x-full"
                    } ${open ? "pointer-events-auto" : "pointer-events-none"}`}
                style={{
                    background: COLORS.darkPanel,
                    borderRadius: position === "left" ? "0 32px 32px 0" : "32px 0 0 32px",
                }}
                aria-hidden={!open}
            >
                <ul className="flex flex-col gap-1" role="list">
                    {items.map((it, idx) => (
                        <li key={it.label + idx} className="relative overflow-hidden leading-none">
                            <a
                                href={it.link}
                                aria-label={it.ariaLabel}
                                onClick={closeMenu}
                                className="group relative flex items-center justify-between gap-4 rounded-2xl border-2 border-transparent px-3 py-3 font-mono text-3xl font-black uppercase tracking-tight transition-colors duration-150 hover:border-current sm:text-4xl"
                                style={{ color: COLORS.light }}
                                onMouseEnter={(e) => {
                                    gsap.to(e.currentTarget, {
                                        backgroundColor: COLORS.secondary,
                                        color: COLORS.dark,
                                        borderColor: COLORS.light,
                                        x: position === "left" ? 6 : -6,
                                        duration: 0.2,
                                        ease: "power2.out",
                                    });
                                }}
                                onMouseLeave={(e) => {
                                    gsap.to(e.currentTarget, {
                                        backgroundColor: "rgba(0,0,0,0)",
                                        color: COLORS.light,
                                        borderColor: "rgba(0,0,0,0)",
                                        x: 0,
                                        duration: 0.2,
                                        ease: "power2.out",
                                    });
                                }}
                            >
                                <span className="sm-item-label inline-block origin-[50%_100%]">
                                    {it.label}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
};

export default StaggeredMenu;
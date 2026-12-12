"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Logo3 from "../svgFiles/Logo3";
import { InstagramIcon, LinkedinIcon, MailIcon, XIcon } from "../svgFiles/SocialIcons";

const SITE_URL = "https://www.nmithacks.com";

const SOCIALS = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/nmit-hacks/", Icon: LinkedinIcon, spread: -0.9 },
    { name: "Instagram", href: "https://www.instagram.com/nmit_hacks", Icon: InstagramIcon, spread: -0.45 },
    { name: "X / Twitter", href: "https://x.com/NMIT_Hacks", Icon: XIcon, spread: 0.45 },
    { name: "Email", href: "mailto:hackathon@nmit.ac.in", Icon: MailIcon, spread: 0.9 },
];

const HeroLogoBadge = () => {
    const rootRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (!rootRef.current) return;

        const ctx = gsap.context(() => {
            gsap.set(".badge-social", {
                xPercent: -50,
                yPercent: -50,
                opacity: 0,
                scale: 0.6,
            });

            gsap.to(".badge-dash", {
                rotation: -360,
                duration: 28,
                repeat: -1,
                ease: "none",
                transformOrigin: "50% 50%",
            });
        }, rootRef);

        return () => ctx.revert();
    }, []);

    const expand = (open: boolean) => {
        const root = rootRef.current;
        if (!root) return;

        const width = root.offsetWidth;

        root.querySelectorAll<HTMLElement>(".badge-social").forEach((el) => {
            const spread = Number(el.dataset.spread) * width;
            el.style.pointerEvents = open ? "auto" : "none";

            gsap.to(el, {
                x: open ? spread : 0,
                opacity: open ? 1 : 0,
                scale: open ? 1 : 0.6,
                duration: open ? 0.6 : 0.4,
                ease: open ? "back.out(1.6)" : "power3.inOut",
                overwrite: "auto",
            });
        });
    };

    const openSite = () => {
        window.open(SITE_URL, "_blank", "noopener,noreferrer");
    };

    return (
        <div
            ref={rootRef}
            role="link"
            tabIndex={0}
            aria-label="Open NMIT Hacks website"
            onClick={openSite}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openSite();
                }
            }}
            onMouseEnter={() => expand(true)}
            onMouseLeave={() => expand(false)}
            onFocus={() => expand(true)}
            onBlur={() => expand(false)}
            className="group pointer-events-auto relative size-20 cursor-pointer sm:size-28"
        >
            <div className="absolute left-1/2 top-0 z-0 h-full w-[260%] -translate-x-1/2" />

            <div className="pointer-events-none absolute inset-0 rounded-full bg-secondary/25 blur-2xl" />

            <div className="badge-dash pointer-events-none absolute inset-3 rounded-full border-2 border-dashed border-secondary/60" />

            <div className="pointer-events-none absolute inset-6 flex items-center justify-center rounded-full border-2 border-secondary bg-primary-dark">
                <Logo3 className="size-6 sm:size-8" />
            </div>

            {SOCIALS.map(({ name, href, Icon, spread }) => (
                <a
                    key={name}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={name}
                    data-spread={spread}
                    onClick={(e) => e.stopPropagation()}
                    onFocus={(e) => e.stopPropagation()}
                    style={{ pointerEvents: "none" }}
                    className="badge-social absolute left-1/2 top-1/2 z-20 inline-flex size-7 items-center justify-center rounded-full border-2 border-secondary bg-primary-dark text-secondary shadow-[2px_2px_0px_#3B146B] transition-colors duration-200 hover:bg-secondary hover:text-primary-dark sm:size-9"
                >
                    <Icon className="size-3.5 sm:size-4" />
                </a>
            ))}
        </div>
    );
};

export default HeroLogoBadge;
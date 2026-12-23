"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Logo1 from "../svgFiles/Logo1";

const FooterSec = () => {
    const footerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const footer = footerRef.current;
        if (!footer) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const links = gsap.utils.toArray<HTMLElement>(".footer-link");

            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: {
                    trigger: footer,
                    start: "top 90%",
                    once: true,
                },
            });

            if (links.length) {
                tl.fromTo(
                    links,
                    { autoAlpha: 0, y: 14 },
                    { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.5, clearProps: "transform" }
                );
            }

            tl.fromTo(
                ".footer-meta",
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.5, clearProps: "transform" },
                links.length ? "-=0.3" : 0
            )
                .fromTo(
                    ".footer-logo",
                    { autoAlpha: 0, yPercent: 40 },
                    { autoAlpha: 1, yPercent: 0, duration: 0.9, clearProps: "transform" },
                    "-=0.2"
                );
        }, footer);

        const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
            cancelAnimationFrame(rafId);
            ctx.revert();
        };
    }, []);

    return (
        <footer
            ref={footerRef}
            className="relative bg-primary-dark text-primary-light pt-12 sm:pt-16 pb-0 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
                <div className="footer-meta border-t border-primary-light/15 pt-6 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-primary-light/55">
                    <p>&copy; 2027 NMIT Hacks. All rights reserved.</p>
                    <p>Made with 💛 by Team NMIT Hacks</p>
                </div>
            </div>

            <div className="footer-logo w-full px-3 sm:px-6 lg:px-10 select-none pointer-events-none">
                <div className="w-full aspect-20/1 overflow-hidden [&_svg]:w-full [&_svg]:h-auto [&_svg]:block [&_svg]:fill-primary-light">
                    <Logo1 />
                </div>
            </div>
        </footer>
    );
};

export default FooterSec;
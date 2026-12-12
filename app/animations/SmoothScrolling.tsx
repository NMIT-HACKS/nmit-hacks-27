"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

const LenisAnchorHandler = () => {
    const lenis = useLenis(() => {
        ScrollTrigger.update();
    });

    useEffect(() => {
        if (!lenis) return;

        gsap.registerPlugin(ScrollTrigger);

        const handleAnchorClick = (e: MouseEvent) => {
            const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
            if (!link) return;

            const hash = link.getAttribute("href");
            if (!hash || hash === "#") return;

            const target = document.querySelector<HTMLElement>(hash);
            if (!target) return;

            e.preventDefault();
            lenis.scrollTo(target, { offset: 0, duration: 1.4 });
            history.pushState(null, "", hash);
        };

        document.addEventListener("click", handleAnchorClick);
        return () => document.removeEventListener("click", handleAnchorClick);
    }, [lenis]);

    return null;
};

export default function SmoothScrolling({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis
            root
            options={{
                duration: 1.5,
                smoothWheel: true,
            }}
        >
            <LenisAnchorHandler />
            {children}
        </ReactLenis>
    );
}
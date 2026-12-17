"use client";

import { useEffect, useRef } from "react";

const CustomCursor = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!window.matchMedia("(any-pointer: fine)").matches) return;

        document.documentElement.classList.add("custom-cursor-active");

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let ringScale = 1;
        let dotScale = 1;
        let visible = false;
        let hovered = false;
        let pressed = false;
        let raf = 0;

        const updateStyles = () => {
            if (dotRef.current) {
                dotRef.current.style.opacity = visible ? "1" : "0";
                dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
            }
            if (ringRef.current) {
                ringRef.current.style.opacity = visible ? "1" : "0";
                ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
            }
        };

        const tick = () => {
            const targetRingScale = pressed ? 0.85 : hovered ? 1.55 : 1;
            const targetDotScale = pressed ? 0.75 : 1;

            ringX += (mouseX - ringX) * 0.22;
            ringY += (mouseY - ringY) * 0.22;
            ringScale += (targetRingScale - ringScale) * 0.14;
            dotScale += (targetDotScale - dotScale) * 0.2;

            updateStyles();

            const settled =
                Math.abs(mouseX - ringX) < 0.05 &&
                Math.abs(mouseY - ringY) < 0.05 &&
                Math.abs(targetRingScale - ringScale) < 0.005 &&
                Math.abs(targetDotScale - dotScale) < 0.005;

            if (settled) {
                raf = 0;
            } else {
                raf = requestAnimationFrame(tick);
            }
        };

        const scheduleTick = () => {
            if (!raf) raf = requestAnimationFrame(tick);
        };

        const isInteractive = (target: EventTarget | null) => {
            if (!(target instanceof Element)) return false;
            return Boolean(target.closest("a, button, [role='button'], input, textarea, select"));
        };

        const onMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!visible) {
                ringX = mouseX;
                ringY = mouseY;
                visible = true;
            }
            hovered = isInteractive(e.target);
            scheduleTick();
        };

        const onLeave = () => {
            visible = false;
            updateStyles();
        };

        const onDown = () => {
            pressed = true;
            scheduleTick();
        };

        const onUp = () => {
            pressed = false;
            scheduleTick();
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.addEventListener("mouseleave", onLeave);
        window.addEventListener("mousedown", onDown);
        window.addEventListener("mouseup", onUp);

        return () => {
            cancelAnimationFrame(raf);
            document.documentElement.classList.remove("custom-cursor-active");
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeave);
            window.removeEventListener("mousedown", onDown);
            window.removeEventListener("mouseup", onUp);
        };
    }, []);

    return (
        <div
            className="hidden any-pointer-fine:block pointer-events-none"
            aria-hidden="true"
        >
            <div
                ref={ringRef}
                className="fixed top-0 left-0 z-9999 h-7 w-7 rounded-full border-[1.5px] border-white opacity-0 mix-blend-difference transition-opacity duration-150"
            />
            <div
                ref={dotRef}
                className="fixed top-0 left-0 z-9999 h-2 w-2 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-150"
            />
        </div>
    );
};

export default CustomCursor;
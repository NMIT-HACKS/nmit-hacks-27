"use client";

import { useCallback, useEffect, useRef } from "react";

const CustomScrollbar = () => {
    const trackRef = useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLDivElement>(null);
    const draggingRef = useRef(false);
    const dragStartYRef = useRef(0);
    const dragStartScrollRef = useRef(0);

    const metricsRef = useRef({ maxScroll: 0, thumbHeightPx: 0, travelPx: 0 });

    const measure = useCallback(() => {
        const track = trackRef.current;
        const thumb = thumbRef.current;
        if (!track || !thumb) return;

        const doc = document.documentElement;
        const scrollHeight = doc.scrollHeight;
        const clientHeight = doc.clientHeight;
        const maxScroll = scrollHeight - clientHeight;

        if (maxScroll <= 1) {
            track.style.opacity = "0";
            metricsRef.current = { maxScroll: 0, thumbHeightPx: 0, travelPx: 0 };
            return;
        }

        track.style.opacity = "1";
        const trackHeight = track.clientHeight;
        const ratio = clientHeight / scrollHeight;
        const thumbHeightPx = Math.max(ratio * trackHeight, trackHeight * 0.08);
        const travelPx = Math.max(trackHeight - thumbHeightPx, 0);

        thumb.style.height = `${thumbHeightPx}px`;
        metricsRef.current = { maxScroll, thumbHeightPx, travelPx };
    }, []);

    const syncThumb = useCallback(() => {
        const thumb = thumbRef.current;
        if (!thumb) return;
        const { maxScroll, travelPx } = metricsRef.current;
        if (maxScroll <= 1) return;

        const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        const y = progress * travelPx;
        thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    }, []);

    useEffect(() => {
        measure();
        syncThumb();

        const onScroll = () => syncThumb();
        const onResize = () => {
            measure();
            syncThumb();
        };
        const onMouseMove = (e: MouseEvent) => {
            if (!draggingRef.current || !trackRef.current) return;
            const doc = document.documentElement;
            const trackHeight = trackRef.current.clientHeight;
            const deltaY = e.clientY - dragStartYRef.current;
            const nextY = dragStartScrollRef.current + (deltaY / trackHeight) * doc.scrollHeight;
            window.scrollTo(0, nextY);
        };
        const onMouseUp = () => {
            draggingRef.current = false;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);

        const observer = new ResizeObserver(onResize);
        observer.observe(document.body);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
            observer.disconnect();
        };
    }, [measure, syncThumb]);

    const handleThumbMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        draggingRef.current = true;
        dragStartYRef.current = e.clientY;
        dragStartScrollRef.current = window.scrollY;
    };

    const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!trackRef.current || e.target !== trackRef.current) return;
        const rect = trackRef.current.getBoundingClientRect();
        const ratio = (e.clientY - rect.top) / rect.height;
        const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
    };

    return (
        <div
            ref={trackRef}
            onClick={handleTrackClick}
            aria-hidden="true"
            className="hidden sm:block fixed top-3 right-1.5 bottom-3 w-2 hover:w-2.5 z-50 rounded-full bg-primary-dark/15 transition-[width,opacity] duration-150 opacity-0"
        >
            <div
                ref={thumbRef}
                onMouseDown={handleThumbMouseDown}
                className="absolute inset-x-0 rounded-full bg-secondary border border-primary-dark hover:bg-primary active:bg-primary transition-colors"
            />
        </div>
    );
};

export default CustomScrollbar;
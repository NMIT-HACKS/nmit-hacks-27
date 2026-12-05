"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DownloadIcon from "../svgFiles/DownloadIcon";

const BrochureSec = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const pagesRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const draggingRef = useRef(false);
    const dragStartYRef = useRef(0);
    const dragStartScrollRef = useRef(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [thumbTop, setThumbTop] = useState(0);
    const [thumbHeight, setThumbHeight] = useState(20);
    const [canScroll, setCanScroll] = useState(false);

    const syncScrollbar = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const { scrollTop, scrollHeight, clientHeight } = el;
        if (scrollHeight <= clientHeight + 1) {
            setCanScroll(false);
            return;
        }
        setCanScroll(true);
        const ratio = clientHeight / scrollHeight;
        const nextHeight = Math.max(ratio * 100, 12);
        const maxTop = 100 - nextHeight;
        const nextTop = (scrollTop / (scrollHeight - clientHeight)) * maxTop;
        setThumbHeight(nextHeight);
        setThumbTop(nextTop);
    }, []);

    useEffect(() => {
        let cancelled = false;

        const renderPdf = async () => {
            try {
                const pdfjs = await import("pdfjs-dist");
                pdfjs.GlobalWorkerOptions.workerSrc = new URL(
                    "pdfjs-dist/build/pdf.worker.min.mjs",
                    import.meta.url
                ).toString();

                const res = await fetch("/assets/brochure.pdf");
                if (!res.ok) throw new Error("Failed to fetch brochure");

                const data = await res.arrayBuffer();
                const pdf = await pdfjs.getDocument({ data }).promise;
                if (cancelled || !pagesRef.current) return;

                const container = pagesRef.current;
                container.innerHTML = "";

                const dpr = Math.min(window.devicePixelRatio || 1, 2);

                for (let num = 1; num <= pdf.numPages; num++) {
                    if (cancelled) return;
                    const page = await pdf.getPage(num);
                    const viewport = page.getViewport({ scale: 1.5 });

                    const canvas = document.createElement("canvas");
                    const ctx = canvas.getContext("2d");
                    if (!ctx) continue;

                    canvas.width = Math.floor(viewport.width * dpr);
                    canvas.height = Math.floor(viewport.height * dpr);
                    canvas.className = "w-full h-auto block";

                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    await page.render({ canvasContext: ctx, canvas, viewport }).promise;

                    if (cancelled) return;
                    container.appendChild(canvas);
                }

                setLoading(false);
                requestAnimationFrame(syncScrollbar);
            } catch {
                if (!cancelled) {
                    setError(true);
                    setLoading(false);
                }
            }
        };

        renderPdf();
        window.addEventListener("resize", syncScrollbar);
        return () => {
            cancelled = true;
            window.removeEventListener("resize", syncScrollbar);
        };
    }, [syncScrollbar]);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            if (!draggingRef.current || !scrollRef.current || !trackRef.current) return;
            const el = scrollRef.current;
            const trackHeight = trackRef.current.clientHeight;
            const maxScroll = el.scrollHeight - el.clientHeight;
            const deltaY = e.clientY - dragStartYRef.current;
            el.scrollTop = dragStartScrollRef.current + (deltaY / trackHeight) * el.scrollHeight;
            if (el.scrollTop < 0) el.scrollTop = 0;
            if (el.scrollTop > maxScroll) el.scrollTop = maxScroll;
        };

        const onMouseUp = () => {
            draggingRef.current = false;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
        };
    }, []);

    const handleThumbMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!scrollRef.current) return;
        draggingRef.current = true;
        dragStartYRef.current = e.clientY;
        dragStartScrollRef.current = scrollRef.current.scrollTop;
    };

    const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!scrollRef.current || !trackRef.current || e.target !== trackRef.current) return;
        const rect = trackRef.current.getBoundingClientRect();
        const clickRatio = (e.clientY - rect.top) / rect.height;
        const el = scrollRef.current;
        el.scrollTop = clickRatio * (el.scrollHeight - el.clientHeight);
    };

    return (
        <section id="brochure" className="bg-primary-light text-primary-dark border-t-2 border-primary-dark py-20 md:py-28 px-5 sm:px-8 lg:px-14">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex flex-wrap items-center gap-3 relative">
                            <span className="absolute -top-6 -left-10 -rotate-8 rounded-full border-2 border-primary-dark bg-primary text-primary-light px-3 py-0.5 text-[11px] font-bold tracking-wider uppercase shadow-[2px_2px_0px_0px_#0F0B14]">
                                OFFICIAL BROCHURE
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Event &amp; Sponsor Brochure.
                        </h2>
                        <p className="mt-3 font-sans text-sm sm:text-base text-primary-dark/75 max-w-xl leading-relaxed">
                            Browse the full 10th Edition deck below—schedule, tracks, campus reach, and sponsorship perks—or download a copy.
                        </p>
                    </div>

                    <a
                        href="/assets/brochure.pdf"
                        download="NMIT-Hacks-27-Brochure.pdf"
                        className="shrink-0 w-fit inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#0F0B14] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#0F0B14] active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                        <span>Download Brochure</span>
                        <span><DownloadIcon /></span>
                    </a>
                </div>

                <div
                    data-lenis-prevent
                    className="relative flex rounded-3xl border-2 border-primary-dark bg-white h-[72vh] min-h-130 max-h-205 overflow-hidden shadow-[8px_8px_0px_#0F0B14]"
                >
                    <div
                        ref={scrollRef}
                        onScroll={syncScrollbar}
                        className="flex-1 h-full overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
                    >
                        {loading && (
                            <div className="h-full flex items-center justify-center text-sm font-bold uppercase tracking-widest text-primary-dark/60">
                                Loading brochure...
                            </div>
                        )}
                        {error && (
                            <div className="h-full flex items-center justify-center p-6 text-center text-sm text-primary-dark/75">
                                Unable to preview brochure. Use the download button above to view the PDF.
                            </div>
                        )}
                        <div ref={pagesRef} className="divide-y divide-primary-dark/15" />
                    </div>

                    {canScroll && (
                        <div
                            ref={trackRef}
                            onClick={handleTrackClick}
                            className="relative w-4 shrink-0 bg-primary-light border-l-2 border-primary-dark p-0.5 cursor-pointer select-none"
                        >
                            <div
                                onMouseDown={handleThumbMouseDown}
                                style={{
                                    top: `${thumbTop}%`,
                                    height: `${thumbHeight}%`,
                                }}
                                className="absolute left-0.5 right-0.5 rounded-full border-2 border-primary-dark bg-secondary hover:bg-primary active:bg-primary transition-colors cursor-grab active:cursor-grabbing"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default BrochureSec;

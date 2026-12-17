"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import gsap from "gsap";

interface StackProps {
    cards: ReactNode[];
    visible?: number;
    spread?: number;
    depth?: number;
    radius?: number;
    shadow?: boolean;
    threshold?: number;
    className?: string;
}

const CLICK_SLOP = 6;
const DEFAULT_EXIT = { x: 1, y: 0.25 };
const SHADOW = "0 14px 34px -10px rgba(0, 0, 0, 0.45), 0 3px 8px -2px rgba(0, 0, 0, 0.18)";

export default function Stack({
    cards,
    visible = 4,
    spread = 0.5,
    depth = 0.5,
    radius = 16,
    shadow = true,
    threshold = 90,
    className = "",
}: StackProps) {
    const count = cards.length;
    const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
    const orderRef = useRef(order);
    orderRef.current = order;

    const elements = useRef<(HTMLDivElement | null)[]>([]);
    const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
    const suppressClick = useRef(false);
    const busy = useRef(false);
    const mounted = useRef(false);

    const placeFor = (position: number) => {
        const shown = Math.min(position, visible - 1);
        return {
            rotate: shown * spread * 8,
            scale: 1 - shown * depth * 0.12,
            opacity: position < visible ? 1 : 0,
        };
    };

    const layout = (ord: number[], animate: boolean) => {
        ord.forEach((index, position) => {
            const el = elements.current[index];
            if (!el) return;
            const p = placeFor(position);
            el.style.zIndex = String(count - position);
            el.style.pointerEvents = position === 0 ? "auto" : "none";
            gsap.to(el, {
                x: 0,
                y: 0,
                rotation: p.rotate,
                scale: p.scale,
                opacity: p.opacity,
                duration: animate ? 0.5 : 0,
                ease: "power3.out",
                overwrite: "auto",
            });
        });
    };

    useLayoutEffect(() => {
        layout(order, mounted.current);
        mounted.current = true;
    }, [order]);

    const sendToBack = (dx: number, dy: number) => {
        const current = orderRef.current;
        const el = elements.current[current[0]];
        if (busy.current || count < 2 || !el) return;
        busy.current = true;

        const top = current[0];
        const next = [...current.slice(1), top];
        const length = Math.hypot(dx, dy) || 1;
        const dir = length > 0 && (dx || dy) ? { x: dx / length, y: dy / length } : DEFAULT_EXIT;

        gsap.to(el, {
            x: dir.x * 600,
            y: dir.y * 600,
            rotation: dir.x * 12,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
            overwrite: "auto",
            onComplete: () => {
                gsap.set(el, { x: 0, y: 0, rotation: 0, scale: 1 });
                setOrder(next);
                busy.current = false;
            },
        });
    };

    const handleMove = (e: PointerEvent) => {
        const d = drag.current;
        if (!d || e.pointerId !== d.id) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) < CLICK_SLOP) return;
        d.moved = true;
        const el = elements.current[orderRef.current[0]];
        if (el) gsap.set(el, { x: dx, y: dy, rotation: dx * 0.05 });
    };

    const handleUp = (e: PointerEvent) => {
        const d = drag.current;
        if (!d || e.pointerId !== d.id) return;
        drag.current = null;
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
        window.removeEventListener("pointercancel", handleUp);

        if (!d.moved) return; // plain click: let the card's onClick flip it

        suppressClick.current = true;
        setTimeout(() => {
            suppressClick.current = false;
        }, 300);

        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (Math.hypot(dx, dy) > threshold) sendToBack(dx, dy);
        else layout(orderRef.current, true);
    };

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>, index: number) => {
        if (e.button !== 0 || busy.current || index !== orderRef.current[0]) return;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
        window.addEventListener("pointermove", handleMove);
        window.addEventListener("pointerup", handleUp);
        window.addEventListener("pointercancel", handleUp);
    };

    return (
        <div
            className={`relative h-full w-full ${className}`}
            onClickCapture={(e) => {
                if (suppressClick.current) {
                    e.stopPropagation();
                    e.preventDefault();
                }
            }}
        >
            {cards.map((card, index) => (
                <div
                    key={index}
                    ref={(el) => {
                        elements.current[index] = el;
                    }}
                    className="absolute inset-0 select-none"
                    style={{
                        borderRadius: radius,
                        boxShadow: shadow ? SHADOW : "none",
                        touchAction: "pan-y",
                        transformOrigin: "90% 90%",
                    }}
                    onPointerDown={(e) => onPointerDown(e, index)}
                >
                    <div className="h-full w-full overflow-hidden" style={{ borderRadius: radius }}>
                        {card}
                    </div>
                </div>
            ))}
        </div>
    );
}
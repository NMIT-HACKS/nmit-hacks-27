"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const scheduleData = [
    {
        day: "DAY 1: INVITE INNOVATE",
        accent: "#3B146B",
        items: [
            { time: "11:30 AM", title: "Check-in" },
            { time: "1:00 PM", title: "Inauguration" },
            { time: "4:00 PM", title: "Hacking Begins" },
            { time: "6:00 PM", title: "Snacks" },
            { time: "7:00–9:00 PM", title: "Mentoring Session 1" },
            { time: "8:00–9:00 PM", title: "Dinner" },
            { time: "12:00 AM", title: "Midnight Surprise 1" },
        ],
    },
    {
        day: "DAY 2: BUILD & BEND",
        accent: "#FFB458",
        items: [
            { time: "8:00 AM", title: "Breakfast" },
            { time: "1:30 PM", title: "Lunch" },
            { time: "5:00 PM", title: "Snacks" },
            { time: "6:00–7:00 PM", title: "MLH Seminar on Gemini & Copilot" },
            { time: "7:00–9:00 PM", title: "Mentoring Session 2" },
            { time: "8:00–9:00 PM", title: "Dinner" },
            { time: "Post Dinner", title: "Tech Together MLH" },
            { time: "12:00 AM", title: "Midnight Surprise 2" },
        ],
    },
    {
        day: "DAY 3: FROM CODE TO GLORY",
        accent: "#0F0B14",
        items: [
            { time: "8:00 AM", title: "Breakfast" },
            { time: "10:00 AM", title: "Submission Deadline" },
            { time: "10:00–12:00 PM", title: "Judging Round 1" },
            { time: "12:00 PM", title: "Lunch" },
            { time: "1:30 PM", title: "Announcement of Top 10 Teams" },
            { time: "2:00 PM", title: "Finalist Demo" },
            { time: "4:00 PM", title: "Announcement of Winners" },
            { time: "4:45 PM", title: "Closing Ceremony" },
            { time: "5:00 PM", title: "Check-out" },
        ],
    },
];

const Timeline2D = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const progressPathRef = useRef<SVGPathElement>(null);
    const mobileProgressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const progressPath = progressPathRef.current;
        const path = pathRef.current;
        if (!container || !progressPath || !path) return;

        const mm = gsap.matchMedia();

        // Desktop: snake line + nodes
        mm.add("(min-width: 768px)", () => {
            const pathLength = path.getTotalLength();

            gsap.set(progressPath, {
                strokeDasharray: pathLength,
                strokeDashoffset: pathLength,
            });

            gsap.to(progressPath, {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: container,
                    start: "top 75%",
                    end: "bottom 85%",
                    scrub: 1.5,
                    invalidateOnRefresh: true,
                },
            });

            const nodes = gsap.utils.toArray<HTMLElement>(
                ".desktop-view .checkpoint-node",
                container
            );

            nodes.forEach((node) => {
                const accent = node.dataset.color || "#3B146B";
                const card = node.closest(".checkpoint-wrapper")?.querySelector(".event-card");

                gsap.fromTo(
                    node,
                    { yPercent: -50, scale: 0.8, opacity: 0.45, backgroundColor: "#F7F4EE" },
                    {
                        yPercent: -50,
                        scale: 1.25,
                        opacity: 1,
                        backgroundColor: accent,
                        duration: 0.4,
                        scrollTrigger: {
                            trigger: node,
                            start: "top 80%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );

                if (card) {
                    gsap.fromTo(
                        card,
                        { y: card.classList.contains("card-above") ? 15 : -15, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.5,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: node,
                                start: "top 80%",
                                toggleActions: "play none none reverse",
                            },
                        }
                    );
                }
            });
        });

        // Mobile: vertical line + nodes
        mm.add("(max-width: 767px)", () => {
            const mobileView = container.querySelector<HTMLElement>(".mobile-view");
            const mobileProgress = mobileProgressRef.current;

            if (mobileView && mobileProgress) {
                gsap.fromTo(
                    mobileProgress,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: mobileView,
                            start: "top 75%",
                            end: "bottom 75%",
                            scrub: 1.5,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            }

            const nodes = gsap.utils.toArray<HTMLElement>(
                ".mobile-view .checkpoint-node",
                container
            );

            nodes.forEach((node) => {
                const accent = node.dataset.color || "#3B146B";
                const card = node.closest(".checkpoint-wrapper")?.querySelector(".event-card");

                gsap.fromTo(
                    node,
                    { scale: 0.8, opacity: 0.45, backgroundColor: "#F7F4EE" },
                    {
                        scale: 1.25,
                        opacity: 1,
                        backgroundColor: accent,
                        duration: 0.4,
                        scrollTrigger: {
                            trigger: node,
                            start: "top 75%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );

                if (card) {
                    gsap.fromTo(
                        card,
                        { y: 15, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.5,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: node,
                                start: "top 75%",
                                toggleActions: "play none none reverse",
                            },
                        }
                    );
                }
            });
        });

        ScrollTrigger.refresh();

        return () => mm.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full pt-12 pb-30 bg-primary-light text-primary-dark overflow-hidden">
            <div className="max-w-350 mx-auto px-5 sm:px-8 relative">
                {/* Desktop Snake View */}
                <div className="desktop-view hidden md:block relative h-200">
                    <svg
                        className="absolute inset-0 w-full h-full pointer-events-none z-0"
                        viewBox="0 0 1200 800"
                        preserveAspectRatio="none"
                    >
                        <path
                            ref={pathRef}
                            d="M 150 100 L 1050 100 C 1250 100 1250 400 1050 400 L 150 400 C -50 400 -50 700 150 700 L 1050 700"
                            fill="none"
                            stroke="rgba(59, 20, 107, 0.15)"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                        <path
                            ref={progressPathRef}
                            d="M 150 100 L 1050 100 C 1250 100 1250 400 1050 400 L 150 400 C -50 400 -50 700 150 700 L 1050 700"
                            fill="none"
                            stroke="#3B146B"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="relative z-10 w-full h-full">
                        {scheduleData.map((day, dIdx) => {
                            const rowY = 100 + dIdx * 300;
                            const paddingClass =
                                dIdx === 1 ? "pl-[180px] pr-[320px]" : "pl-[320px] pr-[180px]";
                            const dayPillClass =
                                dIdx === 0
                                    ? "bg-primary text-secondary"
                                    : dIdx === 1
                                        ? "bg-secondary text-primary-dark"
                                        : "bg-primary-dark text-secondary";

                            return (
                                <div key={day.day} className="absolute w-full" style={{ top: `${rowY}px` }}>
                                    <div
                                        className={`absolute top-1/2 -translate-y-1/2 ${dIdx === 1 ? "right-0" : "left-0"} px-5 py-2.5 border-2 border-primary-dark rounded-full z-30 shadow-[4px_4px_0px_#0F0B14] ${dayPillClass}`}
                                    >
                                        <span className="text-xs font-bold tracking-wider">{day.day}</span>
                                    </div>

                                    <div
                                        className={`flex items-center justify-between w-full ${paddingClass} ${dIdx === 1 ? "flex-row-reverse" : "flex-row"}`}
                                    >
                                        {day.items.map((item, iIdx) => {
                                            const isAbove = iIdx % 2 !== 0;
                                            return (
                                                <div
                                                    key={`${day.day}-${item.time}-${item.title}`}
                                                    className="checkpoint-wrapper relative flex items-center justify-center"
                                                >
                                                    <div
                                                        className="checkpoint-node absolute top-1/2 w-4 h-4 rounded-full border-2 border-primary-dark bg-white z-20 cursor-pointer"
                                                        data-color={day.accent}
                                                    />
                                                    <div
                                                        className={`event-card absolute ${isAbove ? "bottom-10 card-above" : "top-10 card-below"} w-44 text-center`}
                                                    >
                                                        <div className="text-xs font-black text-primary uppercase tracking-wide mb-1">
                                                            {item.time}
                                                        </div>
                                                        <div className="text-sm font-black text-primary-dark uppercase leading-tight">
                                                            {item.title}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile Vertical View */}
                <div className="mobile-view md:hidden space-y-16 relative mt-6">
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary/15 z-0" />
                    <div
                        ref={mobileProgressRef}
                        className="absolute left-5.75 top-0 bottom-0 w-0.75 bg-primary z-0 origin-top"
                    />
                    {scheduleData.map((day) => (
                        <div key={day.day} className="space-y-8 relative">
                            <div className="sticky top-16 bg-primary-light/95 py-2 z-20 flex items-center gap-3">
                                <span
                                    className="inline-block rounded-full border-2 border-primary-dark px-3.5 py-1 text-xs font-bold tracking-wider shadow-[2px_2px_0px_#0F0B14]"
                                    style={{
                                        backgroundColor: day.accent,
                                        color: day.accent === "#FFB458" ? "#0F0B14" : "#F7F4EE",
                                    }}
                                >
                                    {day.day}
                                </span>
                            </div>
                            <div className="space-y-6 pl-12">
                                {day.items.map((item) => (
                                    <div
                                        key={`${day.day}-${item.time}-${item.title}`}
                                        className="checkpoint-wrapper relative"
                                    >
                                        <div
                                            className="absolute -left-7.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-primary-dark checkpoint-node"
                                            data-color={day.accent}
                                        />
                                        <div className="event-card">
                                            <div className="text-xs font-black text-primary uppercase tracking-wide mb-1">
                                                {item.time}
                                            </div>
                                            <div className="text-sm font-black text-primary-dark uppercase leading-tight">
                                                {item.title}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Timeline3D = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Entrance animation for the 3D stage (runs before paint)
    useLayoutEffect(() => {
        if (!containerRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const trigger = {
                trigger: containerRef.current,
                start: "top 85%",
                once: true,
            };

            gsap.fromTo(
                ".timeline3d-stage",
                { autoAlpha: 0, y: 40, scale: 0.97 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.9,
                    ease: "power4.out",
                    clearProps: "transform",
                    scrollTrigger: trigger,
                }
            );

            gsap.fromTo(
                ".timeline3d-fade",
                { autoAlpha: 0 },
                {
                    autoAlpha: 1,
                    duration: 0.8,
                    delay: 0.3,
                    scrollTrigger: trigger,
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return;

        let isDisposed = false;
        let renderer: THREE.WebGLRenderer | undefined;
        let scene: THREE.Scene | undefined;
        let camera: THREE.PerspectiveCamera | undefined;
        let clock: THREE.Clock | undefined;
        const objects: THREE.Object3D[] = [];
        let st: ScrollTrigger | undefined;
        let rafId = 0;

        const handleResize = () => {
            if (!camera || !renderer) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        const initThree = async () => {
            if (document.fonts) await document.fonts.ready;
            if (isDisposed || !canvasRef.current || !containerRef.current) return;

            const isMobile = window.innerWidth < 768;

            scene = new THREE.Scene();
            scene.background = new THREE.Color("#0F0B14");
            const fogDensity = isMobile ? 0.0035 : 0.005;
            scene.fog = new THREE.FogExp2("#0F0B14", fogDensity);

            const fov = isMobile ? 75 : 60;
            camera = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, isMobile ? 3.8 : 4.0, 0);

            renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));

            const starsGeo = new THREE.BufferGeometry();
            const starsCount = 1000;
            const starsPos = new Float32Array(starsCount * 3);
            for (let i = 0; i < starsCount; i++) {
                starsPos[i * 3] = (Math.random() - 0.5) * 1000;
                starsPos[i * 3 + 1] = (Math.random() - 0.5) * 500;
                starsPos[i * 3 + 2] = (Math.random() - 0.5) * 1000;
            }
            starsGeo.setAttribute("position", new THREE.BufferAttribute(starsPos, 3));
            const starsMat = new THREE.PointsMaterial({ color: 0xf7f4ee, size: 1.0, transparent: true, opacity: 0.5 });
            scene.add(new THREE.Points(starsGeo, starsMat));

            const curveStartZ = 50;
            const curveEndZ = -1500;
            const numCurvePoints = 40;
            const curvePoints: THREE.Vector3[] = [];
            for (let i = 0; i < numCurvePoints; i++) {
                const t = i / (numCurvePoints - 1);
                const z = curveStartZ + t * (curveEndZ - curveStartZ);
                const x = Math.sin(t * Math.PI * 4) * 25;
                curvePoints.push(new THREE.Vector3(x, 0, z));
            }
            const roadCurve = new THREE.CatmullRomCurve3(curvePoints);

            const getCurveT = (z: number) => Math.max(0, Math.min(1, (z - curveStartZ) / (curveEndZ - curveStartZ)));

            const fiberGroup = new THREE.Group();
            const numStreaks = 60;
            const streakDataList: Array<{
                mesh: THREE.Mesh<THREE.TubeGeometry, THREE.MeshBasicMaterial>;
                baseOpacity: number;
                pulseSpeed: number;
                offset: number;
                isFlaring: boolean;
                flareEndTime: number;
            }> = [];
            const streakColors = ["#FFB458", "#f59e0b", "#a855f7", "#7c3aed", "#5b21b6", "#3B146B", "#2b0f50", "#1e0a38"];

            for (let i = 0; i < numStreaks; i++) {
                const normalizedPos = (i / (numStreaks - 1)) * 2 - 1;
                const distribution = Math.sign(normalizedPos) * Math.pow(Math.abs(normalizedPos), 1.5);
                const xOffset = distribution * 6;

                const absPos = Math.abs(distribution);
                let colorIdx: number;
                if (absPos < 0.25) colorIdx = Math.floor(Math.random() * 2);
                else if (absPos < 0.6) colorIdx = 2 + Math.floor(Math.random() * 2);
                else colorIdx = 4 + Math.floor(Math.random() * 4);

                const color = new THREE.Color(streakColors[colorIdx]);
                const thickness = 0.02 + Math.random() * 0.06;

                const streakPoints: THREE.Vector3[] = [];
                for (let j = 0; j <= 200; j++) {
                    const t = j / 200;
                    const pt = roadCurve.getPointAt(t);
                    const tangent = roadCurve.getTangentAt(t).normalize();
                    const up = new THREE.Vector3(0, 1, 0);
                    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
                    pt.add(right.multiplyScalar(xOffset));
                    pt.y = 0.02 + Math.random() * 0.05;
                    streakPoints.push(pt);
                }
                const streakCurve = new THREE.CatmullRomCurve3(streakPoints);
                const streakGeo = new THREE.TubeGeometry(streakCurve, 200, thickness, 3, false);

                const streakMat = new THREE.MeshBasicMaterial({
                    color,
                    transparent: true,
                    opacity: 0.4 + Math.random() * 0.6,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                });

                const streak = new THREE.Mesh(streakGeo, streakMat);
                fiberGroup.add(streak);

                streakDataList.push({
                    mesh: streak,
                    baseOpacity: streakMat.opacity,
                    pulseSpeed: 1 + Math.random() * 2,
                    offset: Math.random() * Math.PI * 2,
                    isFlaring: false,
                    flareEndTime: 0,
                });
            }
            scene.add(fiberGroup);

            const createGlowTexture = (color: string) => {
                const c = document.createElement("canvas");
                c.width = 128;
                c.height = 128;
                const ctx = c.getContext("2d")!;
                const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
                grad.addColorStop(0, color);
                grad.addColorStop(1, "transparent");
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 128, 128);
                return new THREE.CanvasTexture(c);
            };

            let zCursor = -20;
            const zStep = 40;

            scheduleData.forEach((day) => {
                const gateCanvas = document.createElement("canvas");
                gateCanvas.width = isMobile ? 600 : 1000;
                gateCanvas.height = isMobile ? 120 : 200;
                const gctx = gateCanvas.getContext("2d")!;

                const bgGrad = gctx.createLinearGradient(0, 0, 1000, 0);
                bgGrad.addColorStop(0, "#0F0B14");
                bgGrad.addColorStop(0.5, "#3B146B");
                bgGrad.addColorStop(1, "#0F0B14");
                gctx.fillStyle = bgGrad;

                const drawSciFiRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, clip: number) => {
                    ctx.beginPath();
                    ctx.moveTo(x + clip, y);
                    ctx.lineTo(x + w - clip, y);
                    ctx.lineTo(x + w, y + clip);
                    ctx.lineTo(x + w, y + h - clip);
                    ctx.lineTo(x + w - clip, y + h);
                    ctx.lineTo(x + clip, y + h);
                    ctx.lineTo(x, y + h - clip);
                    ctx.lineTo(x, y + clip);
                    ctx.closePath();
                };

                const bannerW = isMobile ? 580 : 980;
                const bannerH = isMobile ? 100 : 180;
                const bannerX = (gateCanvas.width - bannerW) / 2;
                const bannerY = (gateCanvas.height - bannerH) / 2;

                drawSciFiRect(gctx, bannerX, bannerY, bannerW, bannerH, isMobile ? 8 : 12);
                gctx.fill();

                gctx.strokeStyle = "#FFB458";
                gctx.lineWidth = 2;
                drawSciFiRect(gctx, bannerX, bannerY, bannerW, bannerH, isMobile ? 8 : 12);
                gctx.stroke();

                const drawBracket = (ctx: CanvasRenderingContext2D, x: number, y: number, dirX: number, dirY: number, size: number) => {
                    ctx.beginPath();
                    ctx.moveTo(x + dirX * size, y);
                    ctx.lineTo(x, y);
                    ctx.lineTo(x, y + dirY * size);
                    ctx.stroke();
                };

                gctx.strokeStyle = "#FFB458";
                gctx.lineWidth = isMobile ? 2 : 3;
                const bSize = isMobile ? 10 : 16;
                drawBracket(gctx, bannerX, bannerY, 1, 1, bSize);
                drawBracket(gctx, bannerX + bannerW, bannerY, -1, 1, bSize);
                drawBracket(gctx, bannerX + bannerW, bannerY + bannerH, -1, -1, bSize);
                drawBracket(gctx, bannerX, bannerY + bannerH, 1, -1, bSize);

                gctx.fillStyle = "#F7F4EE";
                const dayFS = isMobile ? 24 : 42;
                gctx.font = `bold ${dayFS}px monospace`;
                gctx.textAlign = "center";
                gctx.textBaseline = "middle";
                gctx.shadowColor = "#FFB458";
                gctx.shadowBlur = isMobile ? 10 : 16;
                gctx.fillText(day.day.toUpperCase(), gateCanvas.width / 2, gateCanvas.height / 2);
                gctx.shadowBlur = 0;

                const gateTex = new THREE.CanvasTexture(gateCanvas);
                gateTex.minFilter = THREE.LinearFilter;
                const gateGeoW = isMobile ? 16 : 30;
                const gateGeoH = isMobile ? 3.2 : 6;
                const gateMat = new THREE.MeshBasicMaterial({ map: gateTex, transparent: true, depthWrite: false, opacity: 0 });
                const gateMesh = new THREE.Mesh(new THREE.PlaneGeometry(gateGeoW, gateGeoH), gateMat);

                const scanCanvas = document.createElement("canvas");
                scanCanvas.width = 16;
                scanCanvas.height = 256;
                const sctx = scanCanvas.getContext("2d")!;
                const sGrad = sctx.createLinearGradient(0, 0, 0, 256);
                sGrad.addColorStop(0, "rgba(255,180,88,0)");
                sGrad.addColorStop(0.5, "rgba(255,180,88,0.1)");
                sGrad.addColorStop(1, "rgba(255,180,88,0)");
                sctx.fillStyle = sGrad;
                sctx.fillRect(0, 0, 16, 256);
                const scanTex = new THREE.CanvasTexture(scanCanvas);
                scanTex.wrapS = THREE.RepeatWrapping;
                scanTex.wrapT = THREE.RepeatWrapping;
                const scanMat = new THREE.MeshBasicMaterial({ map: scanTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
                const scanMesh = new THREE.Mesh(new THREE.PlaneGeometry(gateGeoW, gateGeoH), scanMat);
                scanMesh.position.z = 0.01;
                gateMesh.add(scanMesh);

                const gT = getCurveT(zCursor);
                gateMesh.position.copy(roadCurve.getPointAt(gT));
                gateMesh.position.y = isMobile ? 4.8 : 6;
                gateMesh.scale.x = 0.01;
                scene!.add(gateMesh);
                objects.push(gateMesh);
                gateMesh.userData = { isBanner: true, zTarget: zCursor, scan: scanMesh };

                zCursor -= 30;

                const baseBorderShader = {
                    vertexShader: `
                        varying vec2 vUv;
                        void main() {
                            vUv = uv;
                            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                        }
                    `,
                    fragmentShader: `
                        uniform float time;
                        uniform vec3 color;
                        varying vec2 vUv;
                        float sdBox(vec2 p, vec2 b) {
                            vec2 d = abs(p) - b;
                            return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
                        }
                        void main() {
                            vec2 p = (vUv - 0.5) * vec2(2.2, 1.0);
                            float d = sdBox(p, vec2(1.05, 0.45));
                            float border = smoothstep(0.025, 0.00, abs(d));
                            float angle = atan(p.y, p.x);
                            float moving = fract(angle / 6.2831853 - time * 0.5);
                            float glow = smoothstep(0.0, 0.5, moving) * smoothstep(1.0, 0.98, moving);
                            float head = smoothstep(0.97, 1.0, moving);
                            float alpha = border * (glow * 0.8 + head * 1.5) * 1.5;
                            gl_FragColor = vec4(color * (1.0 + head * 0.5), alpha);
                        }
                    `,
                };

                day.items.forEach((item, iIdx) => {
                    const side = iIdx % 2 === 0 ? -1 : 1;

                    const createSignTex = (isVisited: boolean) => {
                        const c = document.createElement("canvas");
                        c.width = 440;
                        c.height = 200;
                        const ctx = c.getContext("2d")!;

                        ctx.fillStyle = "#0F0B14";
                        ctx.fillRect(10, 10, 420, 180);

                        ctx.strokeStyle = isVisited ? "#FFB458" : "#3B146B";
                        ctx.lineWidth = 3;
                        drawBracket(ctx, 10, 10, 1, 1, 10);
                        drawBracket(ctx, 430, 10, -1, 1, 10);
                        drawBracket(ctx, 430, 190, -1, -1, 10);
                        drawBracket(ctx, 10, 190, 1, -1, 10);

                        ctx.fillStyle = isVisited ? "#FFB458" : "#3B146B";
                        ctx.beginPath();
                        ctx.arc(410, 30, 5, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = "rgba(247, 244, 238, 0.12)";
                        ctx.fillRect(10, 70, 420, 1);

                        ctx.textAlign = "center";
                        ctx.fillStyle = "#FFB458";
                        ctx.font = "bold 22px monospace";
                        ctx.fillText(item.time, 220, 48);

                        ctx.fillStyle = "#F7F4EE";
                        ctx.font = "bold 36px monospace";
                        const words = item.title.split(" ");
                        let line = "";
                        const lines: string[] = [];
                        for (let n = 0; n < words.length; n++) {
                            const testLine = line + words[n] + " ";
                            if (ctx.measureText(testLine).width > 380 && n > 0) {
                                lines.push(line);
                                line = words[n] + " ";
                            } else {
                                line = testLine;
                            }
                        }
                        lines.push(line);

                        let yPos = 135 - (lines.length - 1) * 20;
                        lines.forEach((l) => {
                            ctx.fillText(l, 220, yPos);
                            yPos += 42;
                        });

                        return new THREE.CanvasTexture(c);
                    };

                    const texBase = createSignTex(false);
                    const texVisited = createSignTex(true);

                    const geo = new THREE.PlaneGeometry(8.8, 4);
                    const signGroup = new THREE.Group();

                    const matBase = new THREE.MeshBasicMaterial({ map: texBase, transparent: true, opacity: 0.55, depthWrite: false });
                    const meshBase = new THREE.Mesh(geo, matBase);
                    signGroup.add(meshBase);

                    const matVisited = new THREE.MeshBasicMaterial({ map: texVisited, transparent: true, opacity: 0, depthWrite: false });
                    const meshVisited = new THREE.Mesh(geo, matVisited);
                    meshVisited.position.z = 0.01;
                    signGroup.add(meshVisited);

                    const borderShaderMat = new THREE.ShaderMaterial({
                        uniforms: {
                            time: { value: Math.random() * 10 },
                            color: { value: new THREE.Color("#3B146B") },
                        },
                        vertexShader: baseBorderShader.vertexShader,
                        fragmentShader: baseBorderShader.fragmentShader,
                        transparent: true,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false,
                    });
                    const borderMesh = new THREE.Mesh(geo, borderShaderMat);
                    borderMesh.position.z = 0.02;
                    signGroup.add(borderMesh);

                    const tPos = getCurveT(zCursor);
                    const pt = roadCurve.getPointAt(tPos);
                    const tangent = roadCurve.getTangentAt(tPos).normalize();
                    const up = new THREE.Vector3(0, 1, 0);
                    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

                    const signPos = isMobile ? pt.clone() : pt.clone().add(right.clone().multiplyScalar(side * 14));
                    signPos.y = isMobile ? 4.2 : 3.5;
                    signGroup.position.copy(signPos);

                    const polePos = isMobile ? pt.clone() : pt.clone().add(right.clone().multiplyScalar(side * 14));
                    let poleMat: THREE.MeshBasicMaterial | null = null;
                    if (!isMobile) {
                        poleMat = new THREE.MeshBasicMaterial({ color: 0x3b146b });
                        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, signPos.y), poleMat);
                        polePos.y = signPos.y / 2;
                        pole.position.copy(polePos);
                        scene!.add(pole);
                    }

                    const groundMat = new THREE.MeshBasicMaterial({
                        map: createGlowTexture("#3B146B"),
                        transparent: true,
                        opacity: 0.4,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false,
                    });
                    const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), groundMat);
                    groundMesh.rotation.x = -Math.PI / 2;
                    groundMesh.position.copy(isMobile ? pt : polePos);
                    groundMesh.position.y = 0.05;
                    scene!.add(groundMesh);

                    const ringMat = new THREE.MeshBasicMaterial({
                        color: 0xffb458,
                        transparent: true,
                        opacity: 0,
                        side: THREE.DoubleSide,
                    });
                    const ring = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.2, 32), ringMat);
                    ring.rotation.x = -Math.PI / 2;
                    ring.position.copy(isMobile ? pt : polePos);
                    ring.position.y = 0.06;
                    scene!.add(ring);

                    signGroup.userData = {
                        isSign: true,
                        zTarget: zCursor,
                        visitedMesh: meshVisited,
                        baseMesh: meshBase,
                        borderMat: borderShaderMat,
                        poleMat,
                        ring,
                        visited: false,
                        visitTime: 0,
                    };
                    scene!.add(signGroup);
                    objects.push(signGroup);

                    zCursor -= zStep;
                });
                zCursor -= 20;
            });

            const finishZ = zCursor;

            const fCanvas = document.createElement("canvas");
            fCanvas.width = 1024;
            fCanvas.height = 512;
            const fctx = fCanvas.getContext("2d")!;
            fctx.fillStyle = "#F7F4EE";
            fctx.font = "bold 40px monospace";
            fctx.textAlign = "center";
            fctx.fillText("You've survived the grind, shipped the dream,", 512, 200);
            fctx.fillText("and earned your glory.", 512, 260);
            fctx.fillStyle = "#FFB458";
            fctx.shadowColor = "#FFB458";
            fctx.shadowBlur = 16;
            fctx.fillText("The road ends here — but your journey doesn't.", 512, 340);

            const fTex = new THREE.CanvasTexture(fCanvas);
            fTex.minFilter = THREE.LinearFilter;
            const fMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(24, 12),
                new THREE.MeshBasicMaterial({ map: fTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
            );
            fMesh.position.copy(roadCurve.getPointAt(getCurveT(finishZ - 20)));
            fMesh.position.y = 6;
            fMesh.userData = { isFinale: true, zTarget: finishZ - 20 };
            scene.add(fMesh);
            objects.push(fMesh);

            const checkCanvas = document.createElement("canvas");
            checkCanvas.width = 256;
            checkCanvas.height = 256;
            const cctx = checkCanvas.getContext("2d")!;
            cctx.fillStyle = "#F7F4EE";
            cctx.fillRect(0, 0, 128, 128);
            cctx.fillRect(128, 128, 128, 128);
            cctx.fillStyle = "#0F0B14";
            cctx.fillRect(128, 0, 128, 128);
            cctx.fillRect(0, 128, 128, 128);

            const checkTex = new THREE.CanvasTexture(checkCanvas);
            checkTex.wrapS = THREE.RepeatWrapping;
            checkTex.wrapT = THREE.RepeatWrapping;
            checkTex.repeat.set(8, 2);
            const checkMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(16, 4),
                new THREE.MeshBasicMaterial({ map: checkTex })
            );
            const checkT = getCurveT(finishZ);
            const checkPt = roadCurve.getPointAt(checkT);
            const checkTangent = roadCurve.getTangentAt(checkT);
            checkMesh.position.copy(checkPt);
            checkMesh.position.y = 0.03;
            checkMesh.rotation.x = -Math.PI / 2;
            checkMesh.rotation.z = Math.atan2(checkTangent.x, checkTangent.z);
            scene.add(checkMesh);

            let targetZ = 0;
            let currentZ = 0;

            st = ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    targetZ = self.progress * (finishZ - 40);
                },
            });

            ScrollTrigger.refresh();

            clock = new THREE.Clock();
            let lastScrollProgress = 0;

            const animate = () => {
                if (isDisposed || !renderer || !scene || !camera || !clock) return;
                const dt = clock.getDelta();
                const el = clock.getElapsedTime();

                currentZ += (targetZ - currentZ) * 5 * dt;

                const tCam = getCurveT(currentZ);
                const camPt = roadCurve.getPointAt(tCam);
                const camTangent = roadCurve.getTangentAt(tCam).normalize();

                camera.position.set(camPt.x, 4, camPt.z);
                const lookAtPt = camPt.clone().add(camTangent.multiplyScalar(10));
                lookAtPt.y = 4;
                camera.lookAt(lookAtPt);
                camera.rotation.x += Math.sin(el * 0.3) * 0.015;

                const scrollDelta = Math.abs(currentZ - lastScrollProgress);
                lastScrollProgress = currentZ;
                const pulseFactor = 1 + scrollDelta * 10;

                streakDataList.forEach((streakData) => {
                    let opacity = streakData.baseOpacity;
                    opacity += Math.sin(el * streakData.pulseSpeed * pulseFactor + streakData.offset) * 0.3;

                    if (streakData.isFlaring) {
                        if (el > streakData.flareEndTime) streakData.isFlaring = false;
                        else opacity += 0.5;
                    } else if (Math.random() < 0.002 * pulseFactor) {
                        streakData.isFlaring = true;
                        streakData.flareEndTime = el + 0.2 + Math.random() * 0.2;
                    }
                    streakData.mesh.material.opacity = Math.max(0.1, Math.min(1.0, opacity));
                });

                objects.forEach((obj) => {
                    if (obj.userData?.isBanner) {
                        obj.lookAt(camera!.position);
                        const mesh = obj as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
                        const zDiff = currentZ - obj.userData.zTarget;
                        if (zDiff > -50 && zDiff < 150) {
                            mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, 1.0, 0.05);
                            mesh.material.opacity = THREE.MathUtils.lerp(mesh.material.opacity, 1, 0.05);
                            obj.userData.scan.material.map.offset.y -= dt * 1.5;
                        } else {
                            mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, 0.01, 0.05);
                            mesh.material.opacity = THREE.MathUtils.lerp(mesh.material.opacity, 0, 0.05);
                        }
                        mesh.position.y = (isMobile ? 4.8 : 6) + Math.sin(el * 0.6) * 0.04;
                    } else if (obj.userData?.isSign) {
                        obj.lookAt(camera!.position);
                        const isReached = currentZ < obj.userData.zTarget + 60;
                        obj.userData.borderMat.uniforms.time.value += dt;

                        if (isReached) {
                            if (!obj.userData.visited) obj.userData.visited = true;
                            obj.userData.visitedMesh.material.opacity = THREE.MathUtils.lerp(obj.userData.visitedMesh.material.opacity, 1, 0.1);
                            obj.userData.baseMesh.material.opacity = THREE.MathUtils.lerp(obj.userData.baseMesh.material.opacity, 0, 0.1);
                            if (obj.userData.poleMat) obj.userData.poleMat.color.lerp(new THREE.Color("#FFB458"), 0.1);
                            obj.userData.borderMat.uniforms.color.value.lerp(new THREE.Color("#FFB458"), 0.1);
                        } else {
                            obj.userData.visitedMesh.material.opacity = THREE.MathUtils.lerp(obj.userData.visitedMesh.material.opacity, 0, 0.1);
                            obj.userData.baseMesh.material.opacity = THREE.MathUtils.lerp(obj.userData.baseMesh.material.opacity, 0.55, 0.1);
                            if (obj.userData.poleMat) obj.userData.poleMat.color.lerp(new THREE.Color("#3B146B"), 0.1);
                            obj.userData.borderMat.uniforms.color.value.lerp(new THREE.Color("#3B146B"), 0.1);
                        }

                        if (obj.userData.visited) {
                            obj.userData.visitTime += dt;
                            if (obj.userData.visitTime < 0.8) {
                                const vT = obj.userData.visitTime;
                                obj.userData.ring.scale.setScalar(1 + vT * 1.5);
                                obj.userData.ring.material.opacity = 0.6 * (1 - vT / 0.8);
                            } else {
                                obj.userData.ring.material.opacity = 0;
                            }
                        }

                        obj.visible = obj.position.z < camera!.position.z + 10;
                    } else {
                        obj.lookAt(camera!.position);
                        obj.visible = obj.position.z < camera!.position.z + 10;
                    }
                });

                renderer.render(scene, camera);
                rafId = requestAnimationFrame(animate);
            };

            animate();
            window.addEventListener("resize", handleResize);
        };

        initThree();

        return () => {
            isDisposed = true;
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", handleResize);
            if (renderer) renderer.dispose();
            if (st) st.kill();
        };
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-[800vh] bg-primary-dark mt-8">
            <div className="timeline3d-stage sticky top-0 w-full h-screen overflow-hidden border-y-2 border-primary-dark">
                <canvas ref={canvasRef} className="w-full h-full block" />
                <div className="timeline3d-fade absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-[#0F0B14] to-transparent pointer-events-none" />
                <div className="timeline3d-fade absolute top-0 left-0 w-full h-32 bg-linear-to-b from-[#0F0B14] to-transparent pointer-events-none" />
            </div>
        </div>
    );
};

const EventTimelineSec = () => {
    const [mode, setMode] = useState<"2D" | "3D">("2D");

    return (
        <section id="timeline" className="relative w-full bg-primary-light border-t-2 border-primary-dark text-primary-dark pt-10 md:pt-18 overflow-x-clip">
            <div className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 text-center mb-8">
                <span className="inline-block -rotate-2 rounded-full border-2 border-primary-dark bg-secondary px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-[2px_2px_0px_#0F0B14]">
                    3 DAYS • 48H SPRINT
                </span>

                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                    Event Timeline
                </h2>

                <p className="mt-3 font-sans text-sm sm:text-base text-primary-dark/75 max-w-md mx-auto leading-relaxed">
                    Every checkpoint from opening check-in to final demos across three days at NMIT.
                </p>

                {/* 2D / 3D Switcher */}
                <div className="mt-7 inline-flex items-center rounded-full border-2 border-primary-dark bg-white p-1 shadow-[4px_4px_0px_#0F0B14]">
                    <button
                        type="button"
                        onClick={() => setMode("2D")}
                        className={`px-7 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer ${mode === "2D"
                            ? "bg-primary text-secondary shadow-[2px_2px_0px_#0F0B14]"
                            : "text-primary-dark/70 hover:text-primary-dark"
                            }`}
                    >
                        2D
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("3D")}
                        className={`px-7 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer ${mode === "3D"
                            ? "bg-primary text-secondary shadow-[2px_2px_0px_#0F0B14]"
                            : "text-primary-dark/70 hover:text-primary-dark"
                            }`}
                    >
                        3D
                    </button>
                </div>
            </div>

            {mode === "2D" ? <Timeline2D /> : <Timeline3D />}
        </section>
    );
};

export default EventTimelineSec;
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Map,
    MapMarker,
    MarkerContent,
    MarkerLabel,
    MarkerPopup,
    MapControls,
    MapRoute,
    MapGeoJSON,
} from "@/app/components/map";

import { useEffect } from "react";
import { useMap } from "@/app/components/map";
import type { MapMouseEvent } from "maplibre-gl";

//only for dev purpose commnet afterwards-------------------
// const CopyOnClick = () => {
//     const { map, isLoaded } = useMap();

//     useEffect(() => {
//         if (!map || !isLoaded) return;

//         const handleClick = (e: MapMouseEvent) => {
//             const text = `[${e.lngLat.lng.toFixed(6)}, ${e.lngLat.lat.toFixed(6)}],`;
//             navigator.clipboard.writeText(text);
//         };

//         map.on("click", handleClick);
//         return () => {
//             map.off("click", handleClick);
//         };
//     }, [map, isLoaded]);

//     return null;
// };

const STOPS = [
    { name: "NMIT main gate", longitude: 77.590044, latitude: 13.130785 },
    { name: "Hacking halls", longitude: 77.587734, latitude: 13.128513 },
    { name: "Check In desk", longitude: 77.588165, latitude: 13.128256 },
    { name: "Canteen", longitude: 77.587859, latitude: 13.127548 },
    { name: "Auditorium", longitude: 77.587839, latitude: 13.127313 },
    { name: "Dining", longitude: 77.587175, latitude: 13.129563 },
];

const ROUTES: { name: string; color: string; coordinates: [number, number][] }[] = [
    {
        name: "Route A1", //checkin
        color: "#DC2626",
        coordinates: [
            [77.590046, 13.130780],
            [77.589797, 13.130764],
            [77.589754, 13.130743],
            [77.589551, 13.130735],
            [77.588427, 13.130743],
            [77.588335, 13.129512],
            [77.588164, 13.128254],
        ],
    },
    {
        name: "Route A2", //hacking hall
        color: "#DC2626",
        coordinates: [
            [77.588189, 13.128436],
            [77.588144, 13.128439],
        ],
    },
    {
        name: "Route B", //canteen
        color: "#16A34A",
        coordinates: [
            [77.588164, 13.128254],
            [77.588027, 13.127523],
            [77.587939, 13.127535],
        ],
    },
    {
        name: "Route C", //auditorium
        color: "#2563EB",
        coordinates: [
            [77.588027, 13.127523],
            [77.587985, 13.127299],
            [77.587901, 13.127311],
        ],
    },
    {
        name: "Route D", //dining
        color: "#0D9488",
        coordinates: [
            [77.587866, 13.128665],
            [77.587831, 13.128667],
            [77.587855, 13.129058],
            [77.586943, 13.129108],
            [77.586977, 13.129560],
            [77.587063, 13.129554],
        ],
    },
];

const CAMPUS_BOUNDARY: GeoJSON.Feature<GeoJSON.Polygon> = {
    type: "Feature",
    properties: {},
    geometry: {
        type: "Polygon",
        coordinates: [
            [
                [77.590045, 13.130780],
                [77.588433, 13.130737],
                [77.588339, 13.129518],
                [77.587951, 13.126844],
                [77.587372, 13.126916],
                [77.585949, 13.127456],
                [77.586311, 13.129181],
                [77.586802, 13.130960],
                [77.587493, 13.130795],
                [77.587563, 13.129439],
                [77.587845, 13.129436],
                [77.587855, 13.129508],
                [77.588283, 13.129488],
                [77.588396, 13.131203],
                [77.589891, 13.131115],
                [77.590045, 13.130780],
            ],
        ],
    },
};

type View = "light" | "dark" | "globe";

const VIEWS: { id: View; label: string }[] = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "globe", label: "Globe" },
];

const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=13.129033,77.587748";

const MapSec = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [view, setView] = useState<View>("light");

    // Entrance animation for header, switcher and map frame (runs before paint)
    // Entrance animation for header, switcher and map frame (runs before paint)
    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" },
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    once: true,
                },
            });

            // 1. Header text and the Google Maps button together
            tl.fromTo(
                ".map-intro",
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, clearProps: "transform" }
            )
                // 2. Map frame rises in
                .fromTo(
                    ".map-frame",
                    { autoAlpha: 0, y: 40 },
                    { autoAlpha: 1, y: 0, duration: 0.7, clearProps: "transform" },
                    "-=0.3"
                )
                // 3. View switcher buttons pop in
                .fromTo(
                    ".map-switch",
                    { autoAlpha: 0, y: -12 },
                    { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.4, clearProps: "transform" },
                    "-=0.4"
                );
        }, section);

        const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
            cancelAnimationFrame(rafId);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="map"
            className="relative min-h-screen flex flex-col bg-primary-light text-primary-dark border-t-2 border-primary-dark py-14 md:py-16 px-5 sm:px-8 lg:px-14 overflow-x-clip"
        >
            <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <span className="map-intro inline-block -rotate-2 rounded-full border-2 border-primary-dark bg-secondary px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-3 shadow-[2px_2px_0px_#0F0B14]">
                            VENUE • NMIT BENGALURU
                        </span>
                        <h2 className="map-intro text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                            Find your way around.
                        </h2>
                        <p className="map-intro mt-2 font-sans text-sm sm:text-base text-primary-dark/75 max-w-lg leading-relaxed">
                            Nitte Meenakshi Institute of Technology, Bengaluru — <br />Explore the campus through maps.
                        </p>
                    </div>

                    <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="map-intro shrink-0 w-fit inline-flex items-center gap-2.5 rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-6 py-3 text-sm font-bold shadow-[4px_4px_0px_#0F0B14] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0F0B14] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                    >
                        <span>Open Google Maps</span>
                        <span>↗</span>
                    </a>
                </div>

                <div
                    data-lenis-prevent
                    className="map-frame relative flex-1 flex flex-col rounded-3xl border-2 border-primary-dark bg-white shadow-[8px_8px_0px_#0F0B14] overflow-hidden"
                >
                    <div className="absolute top-3 left-3 z-10 flex gap-2">
                        {VIEWS.map((v) => (
                            <button
                                key={v.id}
                                type="button"
                                onClick={() => setView(v.id)}
                                className={`map-switch rounded-full border-2 border-primary-dark px-3.5 py-1 text-xs font-bold uppercase transition-all duration-150 cursor-pointer ${view === v.id
                                    ? "bg-secondary text-primary-dark shadow-[2px_2px_0px_#0F0B14]"
                                    : "bg-primary-light text-primary-dark hover:bg-white"
                                    }`}
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>

                    <Map
                        key={view}
                        className="flex-1 min-h-[65vh] w-full"
                        theme={view === "dark" ? "dark" : "light"}
                        projection={view === "globe" ? { type: "globe" } : { type: "mercator" }}
                        viewport={{
                            center: [77.587748, 13.129033],
                            zoom: view === "globe" ? 2 : 16.5,
                        }}
                    >
                        {/* only for dev purpose commnet afterwards------------------- */}
                        {/* <CopyOnClick />  */}
                        <MapGeoJSON
                            data={CAMPUS_BOUNDARY}
                            fillPaint={{ "fill-color": "#FFB458", "fill-opacity": 0.25 }}
                            linePaint={{ "line-color": "#3B146B", "line-width": 2 }}
                        />
                        {ROUTES.map((route) => (
                            <div key={route.name}>
                                <MapRoute coordinates={route.coordinates} color={route.color} width={5} opacity={1} />
                            </div>
                        ))}

                        {STOPS.map((stop) => (
                            <MapMarker
                                key={stop.name}
                                longitude={stop.longitude}
                                latitude={stop.latitude}
                            >
                                <MarkerContent>
                                    <MarkerLabel position="top">
                                        <span className="text-xs font-bold uppercase bg-primary-light border-2 border-primary-dark px-2 py-0.5 shadow-[2px_2px_0px_#0F0B14]">
                                            {stop.name}
                                        </span>
                                    </MarkerLabel>
                                </MarkerContent>
                                <MarkerPopup>
                                    <div className="text-xs font-bold uppercase">
                                        {stop.name}
                                    </div>
                                </MarkerPopup>
                            </MapMarker>
                        ))}

                        <MapControls
                            position="bottom-right"
                            showZoom
                            showCompass
                            showLocate
                            showFullscreen
                            className="[&_button]:bg-secondary! [&_button]:text-primary-dark!"
                        />
                    </Map>
                </div>
            </div>
        </section>
    );
};

export default MapSec;
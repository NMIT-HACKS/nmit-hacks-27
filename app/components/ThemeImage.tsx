"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";
import SparkleIcon from "../svgFiles/SparkleIcon";

type ThemeImageProps = ImageProps & {
    loaderClassName?: string;
};

export default function ThemeImage({
    className = "",
    loaderClassName = "",
    onLoad,
    onError,
    alt,
    ...props
}: ThemeImageProps) {
    const [loaded, setLoaded] = useState(false);

    const handleImgRef = useCallback((node: HTMLImageElement | null) => {
        if (node && node.complete && node.naturalWidth > 0) {
            setLoaded(true);
        }
    }, []);

    return (
        <>
            {!loaded && (
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-primary-dark ${loaderClassName}`}
                >
                    <div className="absolute inset-0 bg-linear-to-br from-primary/30 via-transparent to-secondary/10 animate-pulse" />
                    <div className="relative flex items-center justify-center">
                        <span className="h-9 w-9 rounded-full border-2 border-secondary/25 border-t-secondary animate-spin" />
                        <SparkleIcon className="absolute size-3.5 text-secondary" />
                    </div>
                </div>
            )}
            <Image
                ref={handleImgRef}
                alt={alt}
                loading="eager"
                decoding="async"
                onLoad={(e) => {
                    setLoaded(true);
                    onLoad?.(e);
                }}
                onError={(e) => {
                    setLoaded(true);
                    onError?.(e);
                }}
                className={`transition-[opacity,transform] duration-300 ease-out ${
                    loaded ? "opacity-100" : "opacity-0"
                } ${className}`}
                {...props}
            />
        </>
    );
}

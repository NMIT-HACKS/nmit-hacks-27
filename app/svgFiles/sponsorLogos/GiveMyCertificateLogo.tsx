import React from "react";

interface GiveMyCertificateLogoProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    primaryColor?: string; // Cyan/Turquoise arrow
    certificateColor?: string; // Light scroll
    ribbonColor?: string; // Red ribbon
}

export const GiveMyCertificateLogo: React.FC<GiveMyCertificateLogoProps> = ({
    size = "100%",
    primaryColor = "#3AD6D6",
    certificateColor = "#E9EDF0",
    ribbonColor = "#FF3333",
    className = "",
    ...props
}) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width={size}
            height={size}
            fill="none"
            className={className}
            aria-label="GiveMyCertificate logo"
            {...props}
        >
            <g>
                {/* Delta Arrow / Flight Wing Base */}
                <path
                    d="M 48.2 6.4
             C 49.1 4.7, 50.9 4.7, 51.8 6.4
             L 87.1 82.2
             C 87.8 83.7, 86.8 85.5, 85.1 85.1
             L 51.3 75.3
             C 50.5 75.0, 49.5 75.0, 48.7 75.3
             L 14.9 85.1
             C 13.2 85.5, 12.2 83.7, 12.9 82.2
             Z"
                    fill={primaryColor}
                />

                {/* Certificate Scroll */}
                <rect
                    x="43.5"
                    y="26.5"
                    width="13"
                    height="60"
                    rx="1.5"
                    fill={certificateColor}
                />

                {/* Ribbon Horizontal Bands */}
                {/* Upper Band */}
                <rect
                    x="42.5"
                    y="53.5"
                    width="15"
                    height="4"
                    rx="1"
                    fill={ribbonColor}
                />
                {/* Lower Band */}
                <rect
                    x="42.5"
                    y="58.5"
                    width="15"
                    height="4"
                    rx="1"
                    fill={ribbonColor}
                />

                {/* Ribbon Swallowtail / Hanging Tails */}
                <path
                    d="M 45.5 62.5
             H 54.5
             L 54.5 93.5
             L 50 87.5
             L 45.5 93.5
             Z"
                    fill={ribbonColor}
                />
            </g>
        </svg>
    );
};

export default GiveMyCertificateLogo;
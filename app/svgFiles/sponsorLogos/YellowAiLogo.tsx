import React from "react";

interface YellowAiLogoProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string; // Brand yellow is #F2CB67
}

export const YellowAiLogo: React.FC<YellowAiLogoProps> = ({
    size = "100%",
    color = "#F2CB67",
    className = "",
    ...props
}) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 112 94"
            width={size}
            height={size}
            fill="none"
            className={className}
            aria-label="Yellow.ai logo"
            {...props}
        >
            <g fill={color}>
                {/* Left Speech Bubble (Conversational AI motif) */}
                <path
                    d="M 10 2
             H 40
             C 44 2, 46 4, 46 8
             V 38
             L 46 49.5
             L 34.5 38
             H 10
             C 4.5 38, 0 33.5, 0 28
             V 12
             C 0 6.5, 4.5 2, 10 2
             Z"
                />

                {/* Right Slanted Column (Innovation motif / "Y" slash) */}
                <path
                    d="M 72 2
             C 74.5 2, 76.5 3, 78.5 4.5
             L 109 4.5
             C 111 5.5, 112 7.5, 111.5 9.5
             L 76 87.5
             C 75.5 89.5, 74 91.5, 72 92
             C 71 92.5, 69.5 92.5, 68 92.5
             H 35
             C 31.5 92.5, 29 90, 29.5 86.5
             L 64 8.5
             C 64.5 6, 66.5 3.5, 69 2.5
             C 70 2, 71 2, 72 2
             Z"
                />
            </g>
        </svg>
    );
};

export default YellowAiLogo;
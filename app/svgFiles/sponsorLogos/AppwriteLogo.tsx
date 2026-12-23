import React from "react";

interface AppwriteLogoProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string; // Brand pink is #FD366E
}

export const AppwriteLogo: React.FC<AppwriteLogoProps> = ({
    size = "100%",
    color = "#FD366E",
    className = "",
    ...props
}) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 84"
            width={size}
            height={size}
            fill="none"
            className={className}
            aria-label="Appwrite logo"
            {...props}
        >
            <g fill={color}>
                {/* Outer Ring & Bottom Bar */}
                <path
                    d="M 42 0
             C 61.5 0, 77.8 13.4, 82.4 31.5
             H 62.6
             C 58.6 23.5, 50.9 18, 42 18
             C 28.7 18, 18 28.7, 18 42
             C 18 55.3, 28.7 66, 42 66
             H 98
             V 84
             H 42
             C 18.8 84, 0 65.2, 0 42
             C 0 18.8, 18.8 0, 42 0
             Z"
                />

                {/* Middle Right Bar (Curved inner edge) */}
                <path
                    d="M 65.2 37.5
             H 98
             V 55.5
             H 61.4
             C 64.5 51.7, 66 47, 66 42
             C 66 40.5, 65.7 39, 65.2 37.5
             Z"
                />
            </g>
        </svg>
    );
};

export default AppwriteLogo;
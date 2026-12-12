const EditionBadge = () => {
    return (
        <div
            className="pointer-events-none absolute left-4 top-8 z-30 w-28 select-none sm:left-8 sm:top-6 sm:w-36 md:w-40 scale-125"
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 240 215"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="NMIT Hacks 10th Edition 2027 Badge"
            >
                <g transform="translate(5, 6)" fill="var(--color-primary-dark, #0F0B14)">
                    <path d="M 120 14 C 144 33, 170 39, 188 41 C 188 122, 162 168, 120 194 C 78 168, 52 122, 52 41 C 70 39, 96 33, 120 14 Z" />
                    <path d="M 14 134 L 54 134 L 54 164 L 14 164 L 26 149 Z" />
                    <path d="M 226 134 L 186 134 L 186 164 L 226 164 L 214 149 Z" />
                    <path d="M 36 127 Q 120 132 204 127 L 204 157 Q 120 162 36 157 Z" />
                </g>

                <g
                    fill="var(--color-secondary, #FFB458)"
                    stroke="var(--color-primary-dark, #0F0B14)"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                >
                    <path d="M 14 134 L 56 134 L 56 164 L 14 164 L 26 149 Z" />
                    <path d="M 226 134 L 184 134 L 184 164 L 226 164 L 214 149 Z" />
                </g>
                <path
                    d="M 14 134 L 56 134 L 56 164 L 14 164 L 26 149 Z"
                    fill="var(--color-primary-dark, #0F0B14)"
                    fillOpacity="0.2"
                />
                <path
                    d="M 226 134 L 184 134 L 184 164 L 226 164 L 214 149 Z"
                    fill="var(--color-primary-dark, #0F0B14)"
                    fillOpacity="0.2"
                />

                <path
                    d="M 120 14 C 144 33, 170 39, 188 41 C 188 122, 162 168, 120 194 C 78 168, 52 122, 52 41 C 70 39, 96 33, 120 14 Z"
                    fill="var(--color-primary-dark, #0F0B14)"
                    stroke="var(--color-primary-dark, #0F0B14)"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                />

                <path
                    d="M 120 22 C 142 39, 165 45, 180 47 C 180 119, 157 161, 120 185 C 83 161, 60 119, 60 47 C 75 45, 98 39, 120 22 Z"
                    fill="var(--color-primary-light, #F7F4EE)"
                />

                <path
                    d="M 120 29 C 140 44, 160 50, 173 52 C 173 116, 152 154, 120 176 C 88 154, 67 116, 67 52 C 80 50, 100 44, 120 29 Z"
                    fill="var(--color-primary, #3B146B)"
                    stroke="var(--color-primary-dark, #0F0B14)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />

                <polygon
                    points="120,38 122.5,43.5 128,46 122.5,48.5 120,54 117.5,48.5 112,46 117.5,43.5"
                    fill="var(--color-secondary, #FFB458)"
                />

                <text
                    x="120"
                    y="67"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono"
                    fill="var(--color-primary-light, #F7F4EE)"
                    fontSize="13.5"
                    fontWeight="800"
                    letterSpacing="1.4"
                >
                    NMIT HACKS
                </text>

                <text
                    x="120"
                    y="94"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono"
                    fill="var(--color-secondary, #FFB458)"
                    fontSize="28"
                    fontWeight="900"
                    letterSpacing="1"
                >
                    10TH
                </text>

                <text
                    x="120"
                    y="114"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono"
                    fill="var(--color-primary-light, #F7F4EE)"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="3"
                >
                    EDITION
                </text>

                <polygon points="36,157 56,164 56,156" fill="var(--color-primary-dark, #0F0B14)" />
                <polygon points="204,157 184,164 184,156" fill="var(--color-primary-dark, #0F0B14)" />

                <path
                    d="M 36 127 Q 120 132 204 127 L 204 157 Q 120 162 36 157 Z"
                    fill="var(--color-secondary, #FFB458)"
                    stroke="var(--color-primary-dark, #0F0B14)"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                />

                <path
                    d="M 41 131.5 Q 120 136 199 131.5"
                    fill="none"
                    stroke="var(--color-primary-light, #F7F4EE)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />

                <text
                    x="120"
                    y="144.5"
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="font-mono"
                    fill="var(--color-primary-dark, #0F0B14)"
                    fontSize="16"
                    fontWeight="900"
                    letterSpacing="3"
                >
                    ◆ 2027 ◆
                </text>
            </svg>
        </div>
    );
};

export default EditionBadge;
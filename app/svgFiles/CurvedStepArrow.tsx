const CurvedStepArrow = ({ className = "w-14 h-8" }: { className?: string }) => (
    <svg viewBox="0 0 80 44" fill="none" className={className}>
        <path
            d="M4 36 C24 6, 54 6, 72 28"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
        />
        <path
            d="M64 29 L73 30 L72 21"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default CurvedStepArrow;

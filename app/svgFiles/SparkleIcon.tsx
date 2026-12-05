const SparkleIcon = ({ className = "size-4" }: { className?: string }) => {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
        </svg>
    );
};

export default SparkleIcon;

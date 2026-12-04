import Logo1 from "../svgFiles/Logo1";

//hyper-links
const FOOTER_LINKS = [
    { label: "About", href: "#about" },
    { label: "Tracks", href: "#tracks" },
    { label: "Prizes", href: "#prizes" },
    { label: "Timeline", href: "#timeline" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
];

const FooterSec = () => {
    return (
        <footer className="relative bg-primary-dark text-primary-light border-t-2 border-primary-dark pt-12 sm:pt-16 pb-0 overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8">
                    <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                        {FOOTER_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-light/70 hover:text-secondary transition-colors duration-150"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="border-t border-primary-light/15 pt-6 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-primary-light/55">
                    <p>&copy; 2027 NMIT Hacks. All rights reserved.</p>
                    <p>Made with 💛 by NMIT Hacks</p>
                </div>
            </div>

            <div className="w-full px-3 sm:px-6 lg:px-10 select-none pointer-events-none">
                <div className="w-full aspect-20/1 overflow-hidden [&_svg]:w-full [&_svg]:h-auto [&_svg]:block [&_svg]:fill-primary-light">
                    <Logo1 />
                </div>
            </div>
        </footer>
    );
};

export default FooterSec;
import type { Metadata, Viewport } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "./animations/SmoothScrolling";
import CustomCursor from "./components/CustomCursor";
import CustomScrollbar from "./components/CustomScrollbar";

const spaceMono = Space_Mono({
    variable: "--font-space-mono",
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

const SITE_URL = "https://www.nmithacks.com";
const SITE_NAME = "NMIT Hacks '27";
const SITE_DESCRIPTION =
    "NMIT Hacks '27: Odyssey of Innovation is a student-organized, national-level 48-hour hackathon at Nitte Meenakshi Institute of Technology, Bengaluru, from 19th to 21st March 2027. Zero entry fee, mentorship, prizes and free accommodation.";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME}: Odyssey of Innovation | National-Level 48-Hour Hackathon, Bengaluru`,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
        "NMIT Hacks",
        "Odyssey of Innovation",
        "hackathon",
        "hackathon Bengaluru",
        "NMIT hackathon",
        "Nitte Meenakshi Institute of Technology",
        "student hackathon India",
        "48 hour hackathon",
        "coding competition Bengaluru",
        "NMIT Hacks 2027",
    ],
    authors: [{ name: "Team NMIT Hacks", url: SITE_URL }],
    creator: "Team NMIT Hacks",
    publisher: "NMIT Hacks",
    category: "technology",
    alternates: {
        canonical: "/",
    },
    icons: {
        icon: [{ url: "/logo3.svg?v=2", type: "image/svg+xml" }],
        shortcut: "/logo3.svg?v=2",
        apple: "/logo3.svg?v=2",
    },
    openGraph: {
        type: "website",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: `${SITE_NAME}: Odyssey of Innovation | National-Level 48-Hour Hackathon`,
        description: SITE_DESCRIPTION,
        locale: "en_IN",
        images: [
            {
                url: "/logo3.svg",
                width: 1200,
                height: 630,
                alt: "NMIT Hacks '27 hackathon at NMIT Bengaluru",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: `${SITE_NAME}: Odyssey of Innovation | National-Level 48-Hour Hackathon`,
        description: SITE_DESCRIPTION,
        site: "@NMIT_Hacks",
        creator: "@NMIT_Hacks",
        images: ["/logo3.svg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: "#0F0B14",
    colorScheme: "dark",
};

// Structured data so Google can show the event with dates and location
const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "NMIT Hacks '27",
    description: SITE_DESCRIPTION,
    startDate: "2027-03-19T11:30:00+05:30",
    endDate: "2027-03-21T17:00:00+05:30",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
        "@type": "Place",
        name: "Nitte Meenakshi Institute of Technology",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
        },
    },
    image: [`${SITE_URL}/og-image.png`],
    organizer: {
        "@type": "Organization",
        name: "Team NMIT Hacks",
        url: SITE_URL,
    },
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#contact`,
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${spaceMono.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col font-mono">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
                />
                <CustomCursor />
                <CustomScrollbar />
                <SmoothScrolling>{children}</SmoothScrolling>
            </body>
        </html>
    );
}
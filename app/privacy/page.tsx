import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy | NMIT Hacks '27",
    description:
        "How NMIT Hacks '27 uses Google Sign-In data for participant passes and meal tracking.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#0F0B14] px-6 py-16 text-[#F7F4EE] font-mono">
            <div className="mx-auto max-w-2xl border-2 border-[#3B146B] bg-[#0F0B14] p-8 shadow-[6px_6px_0_0_#3B146B]">
                <p className="mb-2 text-xs uppercase tracking-widest text-[#FFB458]">
                    NMIT Hacks '27
                </p>
                <h1 className="mb-1 text-3xl font-bold tracking-tight text-[#F7F4EE]">
                    Privacy Policy
                </h1>
                <p className="mb-8 text-xs text-[#F7F4EE]/60">
                    Last updated: December 2026
                </p>

                <div className="space-y-6 text-sm leading-relaxed text-[#F7F4EE]/90">
                    <section>
                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#FFB458]">
                            1. What we collect
                        </h2>
                        <p>
                            When you sign in with Google, we access only your verified email address
                            (and basic profile name, if provided).
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#FFB458]">
                            2. How we use it
                        </h2>
                        <p>
                            This information is used strictly by the NMIT Hacks organizing team to
                            verify event registration and manage internal operations for NMIT Hacks
                            '27.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#FFB458]">
                            3. Data sharing & storage
                        </h2>
                        <p>
                            We do not sell, rent, or share your Google data with third
                            parties. Your information is stored securely and used strictly by
                            the NMIT Hacks organizing team to run the event.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#FFB458]">
                            4. Contact
                        </h2>
                        <p>
                            For questions or data removal requests, email us at{" "}
                            <a
                                href="mailto:nmithacks@nmit.ac.in"
                                className="underline decoration-[#FFB458] underline-offset-4 hover:text-[#FFB458]"
                            >
                                hackathon@nmit.ac.in
                            </a>
                            .
                        </p>
                    </section>
                </div>

                <div className="mt-10 border-t border-[#3B146B] pt-6">
                    <Link
                        href="/"
                        className="text-xs uppercase tracking-widest text-[#FFB458] underline underline-offset-4 hover:text-[#F7F4EE]"
                    >
                        ← Back to home
                    </Link>
                </div>
            </div>
        </main>
    );
}
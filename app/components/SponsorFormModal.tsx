"use client";

import { FormEvent, useEffect, useState } from "react";
import CloseIcon from "../svgFiles/CloseIcon";

const COUNTRY_CODES = [
    { country: "India", code: "+91", flag: "IN" },
    { country: "United States / Canada", code: "+1", flag: "US/CA" },
    { country: "United Kingdom", code: "+44", flag: "UK" },
    { country: "United Arab Emirates", code: "+971", flag: "UAE" },
    { country: "Singapore", code: "+65", flag: "SG" },
    { country: "Australia", code: "+61", flag: "AU" },
    { country: "Germany", code: "+49", flag: "DE" },
    { country: "France", code: "+33", flag: "FR" },
    { country: "Netherlands", code: "+31", flag: "NL" },
    { country: "Japan", code: "+81", flag: "JP" },
    { country: "South Korea", code: "+82", flag: "KR" },
    { country: "Israel", code: "+972", flag: "IL" },
];

type SponsorFormModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const INITIAL_FORM = {
    companyName: "",
    companyWebsite: "",
    contactName: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
    heardAbout: "",
    consent: false,
};

const SponsorFormModal = ({ isOpen, onClose }: SponsorFormModalProps) => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleClose = () => {
        if (isSubmitting) return;
        setSubmitted(false);
        setSubmitError(null);
        setForm(INITIAL_FORM);
        onClose();
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            const response = await fetch("/api/sponsor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await response.json();

            if (!response.ok) {
                setSubmitError(data.error || "Something went wrong. Please try again.");
                return;
            }

            setSubmitted(true);
        } catch {
            setSubmitError("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border-2 border-primary-dark bg-white px-3.5 py-2.5 font-sans text-sm text-primary-dark placeholder:text-primary-dark/40 focus:outline-none focus:ring-2 focus:ring-secondary";
    const labelClass =
        "block text-xs font-bold uppercase tracking-wider text-primary-dark mb-1.5";

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/70 backdrop-blur-xs p-4 overflow-y-auto"
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sponsor-modal-title"
        >
            <div
                className="relative w-full max-w-xl my-auto rounded-3xl border-2 border-primary-dark bg-primary-light text-primary-dark p-6 sm:p-8 shadow-[8px_8px_0px_#0F0B14] max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <span className="inline-block rounded-full border-2 border-primary-dark bg-secondary text-primary-dark px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-2 shadow-[2px_2px_0px_#0F0B14]">
                            SPONSORSHIP INQUIRY
                        </span>
                        <h3
                            id="sponsor-modal-title"
                            className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
                        >
                            Become a Sponsor
                        </h3>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close sponsorship form"
                        className="shrink-0 rounded-full border-2 border-primary-dark bg-white p-2 text-primary-dark shadow-[2px_2px_0px_#0F0B14] transition-transform duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {submitted ? (
                    <div className="rounded-2xl border-2 border-primary-dark bg-white p-6 text-center space-y-4 shadow-[4px_4px_0px_#0F0B14]">
                        <span className="inline-block rounded-full border-2 border-primary-dark bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider">
                            Inquiry Recorded
                        </span>
                        <h4 className="text-xl font-bold">
                            Thanks for reaching out, {form.contactName}!
                        </h4>
                        <p className="font-sans text-sm text-primary-dark/75 leading-relaxed">
                            We&apos;ve noted {form.companyName}&apos;s interest in sponsoring NMIT Hacks. Our team will get back to you at <span className="font-semibold text-primary-dark">{form.email}</span> shortly.
                        </p>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="inline-flex items-center justify-center rounded-full border-2 border-primary-dark bg-primary-dark px-6 py-2.5 text-sm font-bold text-primary-light shadow-[4px_4px_0px_#FFB458] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFB458] cursor-pointer"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="sponsor-company-name" className={labelClass}>
                                    Company name <span className="text-primary">*</span>
                                </label>
                                <input
                                    id="sponsor-company-name"
                                    type="text"
                                    required
                                    placeholder="Company name"
                                    value={form.companyName}
                                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="sponsor-company-website" className={labelClass}>
                                    Company website <span className="text-primary">*</span>
                                </label>
                                <input
                                    id="sponsor-company-website"
                                    type="url"
                                    required
                                    placeholder="https://example.com"
                                    value={form.companyWebsite}
                                    onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="sponsor-contact-name" className={labelClass}>
                                    Contact person name <span className="text-primary">*</span>
                                </label>
                                <input
                                    id="sponsor-contact-name"
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    value={form.contactName}
                                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="sponsor-email" className={labelClass}>
                                    Email <span className="text-primary">*</span>
                                </label>
                                <input
                                    id="sponsor-email"
                                    type="email"
                                    required
                                    placeholder="hello@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="sponsor-phone" className={labelClass}>
                                Phone number
                            </label>
                            <div className="flex gap-2">
                                <select
                                    aria-label="Country code"
                                    value={form.countryCode}
                                    onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                                    className="w-36 sm:w-44 shrink-0 rounded-xl border-2 border-primary-dark bg-white px-2.5 py-2.5 font-sans text-sm text-primary-dark focus:outline-none focus:ring-2 focus:ring-secondary"
                                >
                                    {COUNTRY_CODES.map((item) => (
                                        <option key={`${item.flag}-${item.code}`} value={item.code}>
                                            {item.flag} ({item.code})
                                        </option>
                                    ))}
                                </select>
                                <input
                                    id="sponsor-phone"
                                    type="tel"
                                    placeholder="98765 43210"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="sponsor-heard-about" className={labelClass}>
                                How did you hear about the event? <span className="font-normal lowercase text-primary-dark/60">(optional)</span>
                            </label>
                            <input
                                id="sponsor-heard-about"
                                type="text"
                                placeholder="LinkedIn, Devfolio, past edition, referral..."
                                value={form.heardAbout}
                                onChange={(e) => setForm({ ...form, heardAbout: e.target.value })}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="sponsor-message" className={labelClass}>
                                Any specific requirements or message
                            </label>
                            <textarea
                                id="sponsor-message"
                                rows={3}
                                placeholder="Preferred sponsorship tier, workshop ideas, recruitment goals..."
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        <label className="flex items-start gap-3 rounded-xl border-2 border-primary-dark/20 bg-white/70 p-3 cursor-pointer">
                            <input
                                type="checkbox"
                                required
                                checked={form.consent}
                                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                                className="mt-0.5 size-4 shrink-0 accent-primary-dark cursor-pointer"
                            />
                            <span className="font-sans text-xs sm:text-sm text-primary-dark leading-snug">
                                I consent to our company being listed as a sponsor for NMIT Hacks. <span className="text-primary font-bold">*</span>
                            </span>
                        </label>

                        <p className="font-sans text-xs text-primary-dark/70 leading-relaxed">
                            Privacy note: This data will only be used to contact you regarding sponsorship and will not be sold or shared with any third party.
                        </p>

                        {submitError ? (
                            <p
                                role="alert"
                                className="rounded-xl border-2 border-red-600 bg-red-50 px-3.5 py-2.5 font-sans text-xs sm:text-sm font-medium text-red-700"
                            >
                                {submitError}
                            </p>
                        ) : null}

                        <div className="pt-1 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={isSubmitting}
                                className="rounded-full border-2 border-primary-dark bg-white px-5 py-2.5 text-sm font-bold text-primary-dark transition-colors hover:bg-primary-dark/5 disabled:opacity-60 cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-full border-2 border-primary-dark bg-primary-dark px-6 py-2.5 text-sm font-bold text-primary-light shadow-[4px_4px_0px_#FFB458] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFB458] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60 cursor-pointer"
                            >
                                {isSubmitting ? "Sending..." : "Submit Inquiry"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default SponsorFormModal;

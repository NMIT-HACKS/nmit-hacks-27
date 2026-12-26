import { readFile } from "node:fs/promises";
import path from "node:path";
import { Resend } from "resend";
import {
    buildSponsorConfirmationHtml,
    buildSponsorNotificationHtml,
} from "../../components/emails/SponsorInquiryEmails";

export async function GET(request: Request) {
    if (process.env.NODE_ENV !== "development") {
        return new Response("Not Found", { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const contactName = searchParams.get("name") || "Jane Doe";
    const companyName = searchParams.get("company") || "Acme Corp";
    const type = searchParams.get("type");

    const html =
        type === "team"
            ? buildSponsorNotificationHtml({
                  companyName,
                  companyWebsite: "https://acme.com",
                  contactName,
                  email: "jane@acme.com",
                  countryCode: "+91",
                  phone: "98765 43210",
                  heardAbout: "LinkedIn",
                  message:
                      "Interested in Platinum tier and hosting a developer API workshop during the 48-hour sprint.",
              })
            : buildSponsorConfirmationHtml({ contactName, companyName });

    return new Response(html, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
    });
}

export async function POST(request: Request) {
    try {
        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;
        const teamEmail = process.env.SPONSOR_INQUIRY_TO;
        if (!apiKey || !from || !teamEmail) {
            return Response.json(
                { error: "Email service is not configured." },
                { status: 500 }
            );
        }

        const body = await request.json();
        const companyName = String(body.companyName ?? "").trim();
        const companyWebsite = String(body.companyWebsite ?? "").trim();
        const contactName = String(body.contactName ?? "").trim();
        const email = String(body.email ?? "").trim();
        const countryCode = String(body.countryCode ?? "").trim();
        const phone = String(body.phone ?? "").trim();
        const message = String(body.message ?? "").trim();
        const heardAbout = String(body.heardAbout ?? "").trim();
        const consent = Boolean(body.consent);

        if (!companyName || !companyWebsite || !contactName || !email || !consent) {
            return Response.json(
                { error: "Please fill in all required fields and accept the sponsor listing consent." },
                { status: 400 }
            );
        }

        const resend = new Resend(apiKey);
        const brochurePath = path.join(process.cwd(), "public", "assets", "brochure.pdf");
        const brochureBuffer = await readFile(brochurePath);

        const [teamResult, senderResult] = await Promise.all([
            resend.emails.send({
                from,
                to: [teamEmail],
                replyTo: email,
                subject: `New Sponsor Inquiry: ${companyName}`,
                html: buildSponsorNotificationHtml({
                    companyName,
                    companyWebsite,
                    contactName,
                    email,
                    countryCode,
                    phone,
                    message,
                    heardAbout,
                }),
            }),
            resend.emails.send({
                from,
                to: [email],
                replyTo: teamEmail,
                subject: "Thanks for reaching out to NMIT Hacks '27 (10th Edition)!",
                html: buildSponsorConfirmationHtml({
                    contactName,
                    companyName,
                }),
                attachments: [
                    {
                        filename: "NMIT-Hacks-27-Brochure.pdf",
                        content: brochureBuffer,
                    },
                ],
            }),
        ]);

        if (teamResult.error || senderResult.error) {
            const err = teamResult.error || senderResult.error;
            console.error("Resend error:", err);
            return Response.json(
                { error: err?.message || "Failed to send sponsorship emails." },
                { status: 500 }
            );
        }

        return Response.json({
            ok: true,
            teamEmailId: teamResult.data?.id,
            confirmationEmailId: senderResult.data?.id,
        });
    } catch (error) {
        console.error("Sponsor inquiry error:", error);
        return Response.json(
            { error: "Unable to process your sponsorship inquiry right now." },
            { status: 500 }
        );
    }
}

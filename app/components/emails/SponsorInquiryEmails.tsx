export interface SponsorInquiryPayload {
    companyName: string;
    companyWebsite: string;
    contactName: string;
    email: string;
    countryCode?: string;
    phone?: string;
    message?: string;
    heardAbout?: string;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function safeHref(url: string): string {
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) {
        return escapeHtml(trimmed);
    }
    return "#";
}

export function buildSponsorNotificationHtml({
    companyName,
    companyWebsite,
    contactName,
    email,
    countryCode,
    phone,
    message,
    heardAbout,
}: SponsorInquiryPayload): string {
    const safeCompany = escapeHtml(companyName);
    const safeWebsiteText = escapeHtml(companyWebsite);
    const safeWebsiteHref = safeHref(companyWebsite);
    const safeContact = escapeHtml(contactName);
    const safeEmail = escapeHtml(email);
    const fullPhone = phone?.trim()
        ? escapeHtml(`${countryCode ? `${countryCode} ` : ""}${phone.trim()}`)
        : "Not provided";
    const safeHeardAbout = escapeHtml(heardAbout?.trim() || "Not provided");
    const safeMessage = escapeHtml(message?.trim() || "None specified");

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Sponsorship Inquiry &mdash; ${safeCompany}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F7F4EE; font-family: 'Segoe UI', Arial, sans-serif; color: #0F0B14;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F7F4EE; padding: 28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 2px solid #0F0B14; border-radius: 20px; overflow: hidden;">

          <!-- Header -->
          <tr>
            <td style="background-color: #0F0B14; padding: 28px; border-bottom: 4px solid #FFB458;">
              <span style="display: inline-block; background-color: #FFB458; color: #0F0B14; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; margin-bottom: 14px;">
                Action Required &bull; New Sponsor Enquiry
              </span>
              <h1 style="margin: 0 0 8px; font-size: 24px; line-height: 1.25; color: #F7F4EE; font-weight: 800;">
                New Sponsorship Enquiry from ${safeCompany}
              </h1>
              <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #F7F4EE; opacity: 0.85;">
                A new sponsorship enquiry just came in via the NMIT Hacks &rsquo;27 website and needs our team&rsquo;s review.
              </p>
            </td>
          </tr>

          <!-- Highlight Banner -->
          <tr>
            <td style="padding: 24px 28px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #3B146B; border-radius: 14px; border: 2px solid #0F0B14;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #F7F4EE;">
                      <strong style="color: #FFB458;">Heads up, Organisers:</strong> <strong>${safeContact}</strong> from <strong>${safeCompany}</strong> is interested in sponsoring our 10th Edition (<em>Odyssey of Innovation</em>). Review their details below and follow up soon!
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Submitted Details -->
          <tr>
            <td style="padding: 4px 28px 20px;">
              <p style="margin: 0 0 12px; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #3B146B;">
                Submitted Details
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border: 2px solid #0F0B14; border-radius: 14px; overflow: hidden; background-color: #F7F4EE;">
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Company Name
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px; font-weight: 700; color: #0F0B14;">
                    ${safeCompany}
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Company Website
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px;">
                    <a href="${safeWebsiteHref}" target="_blank" rel="noreferrer" style="color: #3B146B; font-weight: 600; text-decoration: underline;">
                      ${safeWebsiteText}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Contact Person
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px; color: #0F0B14;">
                    ${safeContact}
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Email
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px;">
                    <a href="mailto:${safeEmail}" style="color: #3B146B; font-weight: 600; text-decoration: underline;">
                      ${safeEmail}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Phone Number
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px; color: #0F0B14;">
                    ${fullPhone}
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Heard About Event
                  </td>
                  <td style="padding: 12px 14px; border-bottom: 1px solid #DDD6CA; background-color: #FFFFFF; font-size: 14px; color: #0F0B14;">
                    ${safeHeardAbout}
                  </td>
                </tr>
                <tr>
                  <td width="38%" style="padding: 12px 14px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; color: #3B146B;">
                    Sponsor Listing Consent
                  </td>
                  <td style="padding: 12px 14px; background-color: #FFFFFF; font-size: 14px; font-weight: 700; color: #166534;">
                    Confirmed &check;
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message / Specific Requirements -->
          <tr>
            <td style="padding: 0 28px 24px;">
              <p style="margin: 0 0 10px; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #3B146B;">
                Specific Requirements / Message
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #FFF7EB; border: 2px dashed #0F0B14; border-radius: 12px;">
                <tr>
                  <td style="padding: 14px 18px; font-size: 14px; line-height: 1.65; color: #0F0B14; white-space: pre-wrap;">
                    ${safeMessage}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quick Reply CTA -->
          <tr>
            <td style="padding: 0 28px 28px;">
              <a href="mailto:${safeEmail}?subject=Re%3A%20NMIT%20Hacks%20%2727%20Sponsorship%20%E2%80%94%20${encodeURIComponent(companyName)}" style="display: inline-block; background-color: #FFB458; color: #0F0B14; font-size: 14px; font-weight: 800; text-decoration: none; padding: 11px 22px; border-radius: 999px; border: 2px solid #0F0B14;">
                Reply to ${safeContact} &rarr;
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0F0B14; padding: 16px 28px;">
              <p style="margin: 0; font-size: 11px; line-height: 1.5; color: #F7F4EE; opacity: 0.75;">
                Automated organizer notification from NMIT Hacks &rsquo;27 Sponsorship Portal. Note: An automated confirmation email with the brochure PDF has already been sent to ${safeEmail}.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`.trim();
}

export function buildSponsorConfirmationHtml({
    contactName,
    companyName,
}: {
    contactName: string;
    companyName: string;
}): string {
    const safeName = escapeHtml(contactName);
    const safeCompany = escapeHtml(companyName);

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NMIT Hacks 2027 Sponsorship Inquiry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F7F4EE; font-family: 'Segoe UI', Arial, sans-serif; color: #0F0B14;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F7F4EE; padding: 28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 2px solid #0F0B14; border-radius: 20px; overflow: hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #0F0B14; padding: 32px 28px; border-bottom: 4px solid #FFB458;">
              <span style="display: inline-block; background-color: #FFB458; color: #0F0B14; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; margin-bottom: 14px;">
                10th Edition &bull; Odyssey of Innovation &bull; NMIT Bengaluru
              </span>
              <h1 style="margin: 0 0 8px; font-size: 26px; line-height: 1.2; color: #F7F4EE; font-weight: 800;">
                Thanks for reaching out, ${safeName}!
              </h1>
              <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #F7F4EE; opacity: 0.85;">
                NMIT Hacks &rsquo;27 Sponsorship Team &mdash; 48-Hour National-Level Hackathon
              </p>
            </td>
          </tr>

          <!-- Greeting & Confirmation -->
          <tr>
            <td style="padding: 28px 28px 16px;">
              <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.65; color: #0F0B14;">
                Hi <strong>${safeName}</strong>,
              </p>
              <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.65; color: #0F0B14;">
                Thank you for submitting a sponsorship inquiry on behalf of <strong>${safeCompany}</strong>! Our sponsorship team has received your details and will review everything and get in touch with you very soon.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 18px 0 8px; background-color: #3B146B; border-radius: 14px; border: 2px solid #0F0B14;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #F7F4EE;">
                      <strong style="color: #FFB458;">Why 2027 is special:</strong> This is our milestone <strong style="color: #FFB458;">10th Edition &mdash; Odyssey of Innovation</strong>, happening at NMIT Bengaluru, and we are genuinely excited about the possibility of getting <strong>${safeCompany}</strong> onboard as a sponsor!
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Stats Snapshot -->
          <tr>
            <td style="padding: 8px 28px 20px;">
              <p style="margin: 0 0 12px; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #3B146B;">
                A Quick Glimpse of Our Previous Edition
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="32%" valign="top" style="background-color: #F7F4EE; border: 2px solid #0F0B14; border-radius: 12px; padding: 14px 10px; text-align: center;">
                    <div style="font-size: 22px; font-weight: 900; color: #3B146B; line-height: 1.1;">7,100+</div>
                    <div style="font-size: 11px; color: #0F0B14; margin-top: 4px; line-height: 1.3;">Registrations across India</div>
                  </td>
                  <td width="2%"></td>
                  <td width="32%" valign="top" style="background-color: #F7F4EE; border: 2px solid #0F0B14; border-radius: 12px; padding: 14px 10px; text-align: center;">
                    <div style="font-size: 22px; font-weight: 900; color: #3B146B; line-height: 1.1;">4,400+</div>
                    <div style="font-size: 11px; color: #0F0B14; margin-top: 4px; line-height: 1.3;">Idea submissions</div>
                  </td>
                  <td width="2%"></td>
                  <td width="32%" valign="top" style="background-color: #FFB458; border: 2px solid #0F0B14; border-radius: 12px; padding: 14px 10px; text-align: center;">
                    <div style="font-size: 22px; font-weight: 900; color: #0F0B14; line-height: 1.1;">Top 3</div>
                    <div style="font-size: 11px; color: #0F0B14; margin-top: 4px; line-height: 1.3; font-weight: 700;">South India on Devfolio</div>
                  </td>
                </tr>
              </table>
              <p style="margin: 12px 0 0; font-size: 13px; line-height: 1.6; color: #333333;">
                Over <strong>220+ shortlisted builders</strong> competed across <strong>AI/ML, Blockchain, IoT, Game Development, and Open Innovation</strong> after multiple screening rounds.
              </p>
            </td>
          </tr>

          <!-- Partners -->
          <tr>
            <td style="padding: 0 28px 20px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F7F4EE; border: 2px solid #0F0B14; border-radius: 14px;">
                <tr>
                  <td style="padding: 16px 18px;">
                    <p style="margin: 0 0 8px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #3B146B;">
                      Backed by Leading Tech Partners
                    </p>
                    <p style="margin: 0 0 8px; font-size: 13px; line-height: 1.55; color: #0F0B14;">
                      <strong>2026 Edition:</strong> Major League Hacking (MLH), GitHub, Google Cloud, Google Gemini, MongoDB, Logitech, Solana, Vultr, Render, ElevenLabs, Snowflake, n8n, and Devfolio.
                    </p>
                    <p style="margin: 0; font-size: 13px; line-height: 1.55; color: #0F0B14;">
                      <strong>Already onboard for 2027:</strong> GitHub, Logitech, and HackCulture &mdash; and we&rsquo;d love to welcome <strong>${safeCompany}</strong> next.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Custom Collaborations & Brochure -->
          <tr>
            <td style="padding: 0 28px 24px;">
              <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.65; color: #0F0B14;">
                Beyond our standard sponsorship slabs, we&rsquo;re always open to <strong>customised collaborations</strong> &mdash; such as a dedicated bounty track powered by <strong>${safeCompany}</strong>, event-wide developer API credits, hands-on starter workshops, mentoring &amp; judging opportunities, and campus recruiting access.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #FFF7EB; border: 2px dashed #0F0B14; border-radius: 12px;">
                <tr>
                  <td style="padding: 14px 18px;">
                    <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #0F0B14;">
                      <strong>Attached Brochure:</strong> We&rsquo;ve attached the <strong>NMIT Hacks &rsquo;27 Sponsorship Brochure (PDF)</strong> with a complete breakdown of our sponsorship slabs and associated benefits.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact CTA -->
          <tr>
            <td style="padding: 0 28px 28px;">
              <p style="margin: 0 0 14px; font-size: 14px; line-height: 1.6; color: #0F0B14;">
                Have any questions or want to schedule a quick call right away? Reach out to us anytime at:
              </p>
              <a href="mailto:hackathon@nmit.ac.in" style="display: inline-block; background-color: #FFB458; color: #0F0B14; font-size: 14px; font-weight: 800; text-decoration: none; padding: 11px 22px; border-radius: 999px; border: 2px solid #0F0B14;">
                hackathon@nmit.ac.in &rarr;
              </a>
              <p style="margin: 20px 0 0; font-size: 14px; line-height: 1.6; color: #0F0B14;">
                Best regards,<br />
                <strong>Sponsorship Team</strong><br />
                NMIT Hacks 2027 &bull; NMIT Bengaluru
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0F0B14; padding: 16px 28px;">
              <p style="margin: 0; font-size: 11px; line-height: 1.5; color: #F7F4EE; opacity: 0.75;">
                Privacy note: The details you submitted are used solely to contact you regarding NMIT Hacks sponsorship and are never sold or shared with any third party.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`.trim();
}

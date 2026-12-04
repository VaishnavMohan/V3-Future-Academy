import { DemoEnquiry, SiteSettings } from "./cms-types";

function escapeHtml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildEnquiryEmailHtml(
  enquiry: DemoEnquiry,
  settings: SiteSettings
): string {
  const cleanPhone = enquiry.phone.replace(/[^0-9]/g, "");
  const whatsappReplyUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello! Thank you for booking a Free 45-Min Demo with ${settings.brandName} for ${enquiry.studentName} (${enquiry.gradeSyllabus}). When would be a convenient time for your Google Meet trial?`
  )}`;
  const telUrl = `tel:${enquiry.phone.replace(/[^0-9+]/g, "")}`;
  const formattedDate = new Date(enquiry.createdAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Demo Enquiry — ${escapeHtml(settings.brandName)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F7FA;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#1A2530;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F7FA;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #C3C6CF;box-shadow:0 12px 32px rgba(30,70,110,0.08);">
          
          <!-- Top Gold Accent Ribbon -->
          <tr>
            <td style="height:6px;background:linear-gradient(90deg,#1E466E 0%,#B6914B 50%,#1E466E 100%);"></td>
          </tr>

          <!-- Editorial Masthead -->
          <tr>
            <td style="background-color:#1E466E;padding:28px 32px;color:#FFFFFF;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#1A2530;border:1px solid rgba(182,145,75,0.5);color:#FFEFD7;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;">
                      New Free Demo Request
                    </span>
                    <h1 style="margin:14px 0 4px 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:34px;font-weight:600;color:#FFFFFF;">
                      ${escapeHtml(settings.brandName)}
                    </h1>
                    <p style="margin:0;font-size:12px;letter-spacing:1.8px;text-transform:uppercase;color:#D2E4FF;">
                      ${escapeHtml(settings.tagline)}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Highlight Summary Banner -->
          <tr>
            <td style="background-color:#FFEFD7;padding:14px 32px;border-bottom:1px solid #E5D4B3;">
              <p style="margin:0;font-size:14px;color:#271900;font-weight:600;">
                Student <span style="color:#1E466E;">${escapeHtml(
                  enquiry.studentName
                )}</span> requested a 45-min 1-to-1 demo via <span style="text-decoration:underline;">${escapeHtml(
    enquiry.sourcePage
  )}</span>.
              </p>
            </td>
          </tr>

          <!-- Structured Student Details Card -->
          <tr>
            <td style="padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #DFE2EC;border-radius:12px;overflow:hidden;background-color:#F4F7FA;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;width:40%;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Student Name
                  </td>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:15px;font-weight:700;color:#1A2530;background-color:#FFFFFF;">
                    ${escapeHtml(enquiry.studentName)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Grade / Program
                  </td>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:15px;color:#1A2530;background-color:#FFFFFF;">
                    ${escapeHtml(enquiry.gradeSyllabus)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Subject Focus
                  </td>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:15px;color:#1A2530;background-color:#FFFFFF;">
                    ${escapeHtml(enquiry.subject)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Phone / WhatsApp
                  </td>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-family:'Courier New',monospace;font-size:15px;font-weight:700;color:#1E466E;background-color:#FFFFFF;">
                    ${escapeHtml(enquiry.phone)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Preferred Window
                  </td>
                  <td style="padding:14px 18px;border-bottom:1px solid #DFE2EC;font-size:15px;color:#1A2530;background-color:#FFFFFF;">
                    ${escapeHtml(enquiry.preferredTime)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#4E6E8E;">
                    Received At
                  </td>
                  <td style="padding:14px 18px;font-size:13px;color:#42474E;background-color:#FFFFFF;">
                    ${escapeHtml(formattedDate)}
                  </td>
                </tr>
              </table>

              <!-- One-Click Action Buttons -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:26px;">
                <tr>
                  <td align="center">
                    <a href="${whatsappReplyUrl}" target="_blank" style="display:inline-block;padding:13px 24px;margin:4px;border-radius:8px;background-color:#B6914B;color:#1A2530;font-size:14px;font-weight:700;text-decoration:none;">
                      Reply on WhatsApp →
                    </a>
                    <a href="${telUrl}" style="display:inline-block;padding:13px 24px;margin:4px;border-radius:8px;background-color:#1E466E;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;">
                      Call Parent Directly
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#1A2530;padding:20px 32px;text-align:center;">
              <p style="margin:0 0 4px 0;font-size:12px;color:#D2E4FF;">
                ${escapeHtml(settings.brandName)} · Admissions Desk (${escapeHtml(
    settings.email
  )})
              </p>
              <p style="margin:0;font-size:11px;color:#8AA6C1;">
                Manage this lead in your CMS Admin Dashboard (/admin)
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

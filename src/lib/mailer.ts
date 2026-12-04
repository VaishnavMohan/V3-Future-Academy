import nodemailer from "nodemailer";
import { DemoEnquiry, SiteSettings } from "./cms-types";
import { buildEnquiryEmailHtml } from "./email-template";

export async function sendEnquiryNotification(
  enquiry: DemoEnquiry,
  settings: SiteSettings
): Promise<{ sent: boolean; provider: string; error?: string }> {
  const recipient = settings.email || "v3futureacademy@gmail.com";
  const subject = `New Free Demo Request: ${enquiry.studentName} (${enquiry.gradeSyllabus})`;
  const html = buildEnquiryEmailHtml(enquiry, settings);

  // Option 1: Resend API if RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const fromAddr =
        process.env.RESEND_FROM_EMAIL ||
        "V3 Future Academy <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [recipient],
          subject,
          html,
        }),
      });
      if (res.ok) {
        return { sent: true, provider: "resend" };
      }
    } catch (err) {
      return {
        sent: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Resend error",
      };
    }
  }

  // Option 2: Gmail / SMTP via nodemailer (SMTP_USER & SMTP_PASS)
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${settings.brandName} Admissions" <${smtpUser}>`,
        to: recipient,
        subject,
        html,
      });

      return { sent: true, provider: "smtp" };
    } catch (err) {
      return {
        sent: false,
        provider: "smtp",
        error: err instanceof Error ? err.message : "SMTP error",
      };
    }
  }

  return {
    sent: false,
    provider: "none",
    error: "No SMTP_USER/SMTP_PASS or RESEND_API_KEY configured",
  };
}

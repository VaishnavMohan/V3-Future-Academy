import nodemailer from "nodemailer";
import { DemoEnquiry, SiteSettings, TutorApplication } from "./cms-types";
import {
  buildEnquiryEmailHtml,
  buildTutorApplicationEmailHtml,
} from "./email-template";

async function sendHtmlEmail(
  recipient: string,
  subject: string,
  html: string,
  senderName: string
): Promise<{ sent: boolean; provider: string; error?: string }> {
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
        from: `"${senderName}" <${smtpUser}>`,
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

export async function sendEnquiryNotification(
  enquiry: DemoEnquiry,
  settings: SiteSettings
): Promise<{ sent: boolean; provider: string; error?: string }> {
  const recipient = settings.email || "v3futureacademy@gmail.com";
  const subject = `New Free Demo Request: ${enquiry.studentName} (${enquiry.gradeSyllabus})`;
  const html = buildEnquiryEmailHtml(enquiry, settings);
  return sendHtmlEmail(
    recipient,
    subject,
    html,
    `${settings.brandName} Admissions`
  );
}

export async function sendTutorApplicationNotification(
  application: TutorApplication,
  settings: SiteSettings
): Promise<{ sent: boolean; provider: string; error?: string }> {
  const recipient = settings.email || "v3futureacademy@gmail.com";
  const subject = `New Tutor Application: ${application.fullName} (${application.subjects.join(", ")})`;
  const html = buildTutorApplicationEmailHtml(application, settings);
  return sendHtmlEmail(
    recipient,
    subject,
    html,
    `${settings.brandName} Recruitment`
  );
}

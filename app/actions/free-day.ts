"use server";

import { createAirtableRecord, emailHasFreeDay } from "@/lib/airtable";
import { resend } from "@/lib/resend";
import { CONTACT_EMAIL } from "@/lib/site-links";
import {
  accessEmail,
  accessEmailHour,
  confirmationEmail,
  escapeHtml,
  formatLongDate,
  isBookableDate,
  localTimeToUtc,
  visitInvite,
} from "@/lib/free-day";

export type FreeDayState = {
  success: boolean;
  error: string | null;
  // When no email/Airtable backend is configured yet, we hand the visitor a
  // ready-to-send mailto link so their request still reaches us.
  mailto?: string | null;
  // Shown on the success screen.
  visitDate?: string | null;
  automated?: boolean;
};

export async function submitFreeDay(
  _prevState: FreeDayState,
  formData: FormData
): Promise<FreeDayState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const company = (formData.get("company") as string)?.trim();
  const preferredDate = (formData.get("preferredDate") as string)?.trim();
  const notes = (formData.get("notes") as string)?.trim();

  if (!name || !email) {
    return { success: false, error: "Please add your name and email." };
  }
  if (!preferredDate || !isBookableDate(preferredDate)) {
    return {
      success: false,
      error: "Please pick a day between today and 30 days from now.",
    };
  }

  // One free day per person: block emails that have already booked one.
  if (await emailHasFreeDay(email)) {
    return {
      success: false,
      error:
        "It looks like this email has already used its free day. Want to come back? Reply to any of our emails or write to info@fuelcoworking.com and we'll help you pick a membership.",
    };
  }

  const firstName = name.split(/\s+/)[0];
  const dayLabel = formatLongDate(preferredDate);
  const joinUrl = process.env.PROXIMITY_FREE_DAY_JOIN_URL?.trim();
  const from = process.env.CONTACT_EMAIL_FROM ?? "FUEL <onboarding@resend.dev>";

  let delivered = false;
  let automated = false;
  let accessNote = "Not scheduled: send this visitor their Proximity access by hand.";

  if (resend) {
    // 1) Visitor: instant confirmation with a calendar invite.
    try {
      const confirm = confirmationEmail({
        firstName,
        isoDate: preferredDate,
        automated: Boolean(joinUrl),
      });
      const { error } = await resend.emails.send({
        from,
        to: email,
        replyTo: CONTACT_EMAIL,
        subject: confirm.subject,
        html: confirm.html,
        attachments: [
          {
            filename: "fuel-free-day.ics",
            content: Buffer.from(visitInvite(preferredDate)).toString("base64"),
          },
        ],
      });
      if (error) console.error("Free-day confirmation email failed:", error);
    } catch (err) {
      console.error("Free-day confirmation email failed:", err);
    }

    // 2) Visitor: access email on the morning of their visit.
    if (joinUrl) {
      try {
        const sendAt = localTimeToUtc(preferredDate, accessEmailHour());
        const access = accessEmail({ firstName, isoDate: preferredDate, joinUrl });
        const { error } = await resend.emails.send({
          from,
          to: email,
          replyTo: CONTACT_EMAIL,
          subject: access.subject,
          html: access.html,
          // If the morning has already passed (same-day booking), send now.
          ...(sendAt.getTime() > Date.now() + 60_000
            ? { scheduledAt: sendAt.toISOString() }
            : {}),
        });
        if (error) {
          console.error("Free-day access email failed:", error);
        } else {
          automated = true;
          accessNote = `Access email scheduled for ${dayLabel} at ${accessEmailHour()}:00 AM. Nothing to do unless they reply.`;
        }
      } catch (err) {
        console.error("Free-day access email failed:", err);
      }
    }

    // 3) Staff notification.
    try {
      const { error } = await resend.emails.send({
        from,
        to: CONTACT_EMAIL,
        replyTo: email,
        subject: `Free day booked: ${name}, ${dayLabel}`,
        html: `
          <h2>New free-day trial</h2>
          <p><strong>${escapeHtml(accessNote)}</strong></p>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Company / team:</strong> ${company ? escapeHtml(company) : "(none)"}</p>
          <p><strong>Day:</strong> ${escapeHtml(dayLabel)}</p>
          <p><strong>Notes:</strong> ${notes ? escapeHtml(notes) : "(none)"}</p>
        `,
      });
      if (error) console.error("Free-day staff email failed:", error);
      else delivered = true;
    } catch (err) {
      console.error("Free-day staff email failed:", err);
    }
  }

  // 4) Log it in Airtable when configured.
  if (process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID) {
    const saved = await createAirtableRecord({
      Name: name,
      Email: email,
      Company: company || null,
      "Preferred Date": preferredDate,
      Notes: notes || null,
      Status: automated ? "Scheduled" : "New",
      Source: "Website (Try a free day)",
    });
    if (saved.ok) delivered = true;
    else console.error("Free-day Airtable write failed:", saved.error);
  }

  if (!delivered) {
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "(none)"}`,
      `Preferred day: ${dayLabel}`,
      `Notes: ${notes || "(none)"}`,
    ].join("\n");
    const mailto =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(`Free day trial request from ${name}`)}` +
      `&body=${encodeURIComponent(body)}`;
    return { success: false, error: null, mailto };
  }

  return { success: true, error: null, mailto: null, visitDate: dayLabel, automated };
}

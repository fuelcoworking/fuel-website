// Helpers for the free-day trial flow: dates in FUEL's time zone, the emails
// visitors receive, and a calendar invite.
//
// Environment variables (Vercel):
//   PROXIMITY_FREE_DAY_JOIN_URL  Join link of the $0, 1-day "Free Day Trial"
//                                membership in Proximity. When set, visitors get
//                                an automatic access email on the morning of
//                                their visit. When unset, staff send access by hand.
//   FREE_DAY_ACCESS_EMAIL_HOUR   Local hour (0-23) the access email goes out. Default 7.
//   FREE_DAY_GUEST_WIFI_NAME     Guest network name for day-pass visitors. Default "Fuel_Guest".
//   FREE_DAY_GUEST_WIFI_PASSWORD Guest network password. Kept out of the code because this
//                                repo is public. Without it the email says to ask at the front.

import { BUSINESS, HOURS, SITE_URL } from "@/lib/site-config";

export const TIME_ZONE = "America/Los_Angeles";
export const MAX_DAYS_AHEAD = 30; // Resend can schedule up to 30 days out.

/** Today's date in FUEL's time zone, as YYYY-MM-DD. */
export function todayLocal(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** Is this a valid YYYY-MM-DD between today and MAX_DAYS_AHEAD out? */
export function isBookableDate(isoDate: string, now = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const today = todayLocal(now);
  return isoDate >= today && isoDate <= addDays(today, MAX_DAYS_AHEAD);
}

/** The UTC instant for a local wall-clock time in FUEL's time zone. */
export function localTimeToUtc(isoDate: string, hour: number, minute = 0): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, hour, minute);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date(guess));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asLocal = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  const offset = asLocal - guess;
  return new Date(guess - offset);
}

export function formatLongDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Guest Wi-Fi line for day-pass visitors (members use the main network). */
export function guestWifiHtml(): string {
  const name = process.env.FREE_DAY_GUEST_WIFI_NAME?.trim() || "Fuel_Guest";
  const pass = process.env.FREE_DAY_GUEST_WIFI_PASSWORD?.trim();
  return pass
    ? `<strong>Wi-Fi:</strong> network <strong>${escapeHtml(name)}</strong>, password <strong>${escapeHtml(pass)}</strong>`
    : `<strong>Wi-Fi:</strong> connect to <strong>${escapeHtml(name)}</strong>; ask anyone at FUEL for the password`;
}

export function accessEmailHour(): number {
  const h = Number(process.env.FREE_DAY_ACCESS_EMAIL_HOUR ?? 7);
  return Number.isInteger(h) && h >= 0 && h <= 23 ? h : 7;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const hoursText = HOURS.map((h) => h.label).join("; ");
const address = `${BUSINESS.streetAddress}, ${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}`;

function shell(inner: string): string {
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1a1a1a;max-width:560px">${inner}<p style="margin-top:28px;color:#666;font-size:13px">FUEL Coworking · ${escapeHtml(address)} · ${escapeHtml(BUSINESS.phone)} · <a href="${SITE_URL}" style="color:#666">fuelcoworking.com</a></p></div>`;
}

export function confirmationEmail(opts: {
  firstName: string;
  isoDate: string;
  automated: boolean;
}): { subject: string; html: string } {
  const day = formatLongDate(opts.isoDate);
  const accessLine = opts.automated
    ? `<p>On the morning of your visit (around ${accessEmailHour()}:00 AM) we'll email you a link to create your FUEL access account in Proximity. That account works for <strong>${escapeHtml(day)} only</strong>. The same email has the guest Wi-Fi details.</p>`
    : `<p>Our team will email you your access details before your visit.</p>`;
  return {
    subject: `You're confirmed: free day at FUEL on ${day}`,
    html: shell(`
      <p>Hi ${escapeHtml(opts.firstName)},</p>
      <p>You're all set for a free day of coworking at FUEL on <strong>${escapeHtml(day)}</strong>.</p>
      ${accessLine}
      <p><strong>Where:</strong> ${escapeHtml(address)} (downtown Spokane)<br>
      <strong>Hours:</strong> ${escapeHtml(hoursText)}<br>
      <strong>Parking:</strong> street and garage parking nearby</p>
      <p>A calendar invite is attached. Need a different day or have a question? Just reply to this email.</p>
      <p>See you soon,<br>The FUEL team</p>`),
  };
}

export function accessEmail(opts: {
  firstName: string;
  isoDate: string;
  joinUrl: string;
}): { subject: string; html: string } {
  const day = formatLongDate(opts.isoDate);
  return {
    subject: "Your FUEL free day is today: set up your access",
    html: shell(`
      <p>Hi ${escapeHtml(opts.firstName)},</p>
      <p>Today's your free day at FUEL. Here's how to get in:</p>
      <ol>
        <li><a href="${escapeHtml(opts.joinUrl)}" style="color:#d4552b;font-weight:bold">Create your FUEL access account</a> in Proximity, our member system. It takes about two minutes.</li>
        <li>Your free day pass is active for <strong>${escapeHtml(day)} only</strong>, and it ends automatically.</li>
        <li>Hop on our guest Wi-Fi when you arrive (details below).</li>
      </ol>
      <p>${guestWifiHtml()}<br>
      <strong>Where:</strong> ${escapeHtml(address)}<br>
      <strong>Hours:</strong> ${escapeHtml(hoursText)}</p>
      <p>Trouble with the link? Reply to this email or call ${escapeHtml(BUSINESS.phone)}.</p>
      <p>Enjoy the day,<br>The FUEL team</p>`),
  };
}

/** A simple all-day calendar invite for the visit. */
export function visitInvite(isoDate: string): string {
  const start = isoDate.replace(/-/g, "");
  const end = addDays(isoDate, 1).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FUEL Coworking//Free Day//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:freeday-${start}-${Math.random().toString(36).slice(2)}@fuelcoworking.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    "SUMMARY:Free coworking day at FUEL",
    `LOCATION:FUEL Coworking\\, ${address.replace(/,/g, "\\,")}`,
    `DESCRIPTION:${hoursText}. Your access link arrives by email that morning.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

// Single source of truth for business details used in page copy, metadata,
// structured data (JSON-LD), the sitemap and llms.txt. Keep this in sync with
// Google Business Profile and directory listings so search engines see one
// consistent name, address and set of hours everywhere.

import { EVENTBRITE_URL, INSTAGRAM_URL } from "@/lib/site-links";

export const SITE_URL = "https://www.fuelcoworking.com";

export const BUSINESS = {
  name: "FUEL Coworking",
  tagline: "Coworking space in downtown Spokane for startups and entrepreneurs",
  description:
    "FUEL Coworking is a community-first coworking space in downtown Spokane, WA, built for startups, founders, entrepreneurs, freelancers and remote workers. Hot desks, dedicated desks, private offices, meeting space and events.",
  email: "info@fuelcoworking.com",
  phone: "(509) 459-5513",
  phoneE164: "+15094595513",
  streetAddress: "809 W Main Ave, Suite 212",
  city: "Spokane",
  region: "WA",
  postalCode: "99201",
  country: "US",
  neighborhood: "Downtown Spokane (Riverside)",
  // 47°39'32.4"N 117°25'27.0"W
  latitude: 47.659,
  longitude: -117.424167,
  sameAs: [
    "https://www.linkedin.com/company/fuel-coworking/",
    INSTAGRAM_URL,
    EVENTBRITE_URL,
  ],
};

export const HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00", label: "Monday to Friday, 8:00 AM to 6:00 PM" },
  { days: ["Saturday"], opens: "09:00", closes: "14:00", label: "Saturday, 9:00 AM to 2:00 PM" },
];

export const MEMBERSHIPS = [
  { name: "Basic Membership", price: 100, summary: "Access to FUEL, all hot desks and member-only events." },
  { name: "Hot Desk", price: 200, summary: "Everything in Basic plus 5 free hours of reservable resources each month." },
  { name: "Permanent Desk", price: 400, summary: "A dedicated desk that is yours to set up and leave your things." },
  { name: "Private Office", price: 800, summary: "A fully private, lockable office inside the coworking space (waitlist)." },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "How much does a coworking space cost at FUEL in Spokane?",
    a: "FUEL memberships start at $100 per month for a Basic Membership with hot desk access. A Hot Desk membership is $200 per month, a Permanent (dedicated) Desk is $400 per month, and a private, lockable office is $800 per month.",
  },
  {
    q: "Can I try FUEL Coworking for free?",
    a: "Yes. You can claim a free day pass online with no credit card and no commitment. It gives you 24 hours of access to the hot desks, common areas, Wi-Fi and coffee.",
  },
  {
    q: "Is FUEL a good coworking space for startups and entrepreneurs?",
    a: "FUEL was built for Spokane's startups, founders and entrepreneurs. Members work alongside other early-stage companies, freelancers and creatives, and FUEL hosts events and makes introductions across the Inland Northwest startup community. Teams can grow from a hot desk to a dedicated desk to a private office without leaving.",
  },
  {
    q: "Where is FUEL Coworking located?",
    a: "FUEL is at 809 W Main Ave, Suite 212, Spokane, WA 99201, in the heart of downtown Spokane near cafes and the Riverfront trails.",
  },
  {
    q: "What are FUEL Coworking's hours?",
    a: "FUEL is open Monday to Friday from 8:00 AM to 6:00 PM and Saturday from 9:00 AM to 2:00 PM.",
  },
  {
    q: "Is there parking near FUEL?",
    a: "Yes. There is street parking and garage parking nearby in downtown Spokane.",
  },
  {
    q: "Does FUEL have private offices in downtown Spokane?",
    a: "Yes. FUEL has fully private, lockable offices for $800 per month. Private offices currently have a waitlist, which you can join on the website.",
  },
  {
    q: "Does FUEL host events?",
    a: "Yes. FUEL hosts community and startup events for members and the wider Spokane community. Members also get access to member-only events. Upcoming events are listed on FUEL's Eventbrite page.",
  },
];

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: { absolute: "Private Offices for Rent in Downtown Spokane | FUEL Coworking" },
  description:
    "Private, lockable offices in downtown Spokane for $800/month, inside a coworking community. No long lease, no build-out. Join the waitlist at FUEL Coworking.",
  alternates: { canonical: "/private-offices-spokane" },
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="Private offices"
      title="Private offices in downtown Spokane"
      intro="Get a fully private, lockable office in downtown Spokane without signing a traditional commercial lease. FUEL's private offices give you a door that closes and a community right outside it."
      sections={[
        {
          heading: "Your own office, inside a coworking space",
          body: [
            "Private offices at FUEL are $800 a month and are fully private and lockable. They're a good fit for small teams, founders who take a lot of calls, and anyone who needs to keep things confidential.",
            "Every private office includes the benefits of FUEL membership: access to the common areas, Wi-Fi, coffee, and member events.",
          ],
        },
        {
          heading: "Skip the lease and the build-out",
          body: [
            "A traditional office means a multi-year lease, furniture, internet and utilities. A private office at FUEL is one monthly price, so you can put that time and money back into your business.",
          ],
        },
        {
          heading: "Currently waitlisted",
          body: [
            "Private offices are in demand and there's currently a waitlist. Join it and we'll reach out as soon as one opens up. In the meantime, you can work from a hot desk or a dedicated desk so you're already part of the community when your office is ready.",
          ],
        },
        {
          heading: "Location",
          body: [
            "809 W Main Ave, Suite 212, Spokane, WA 99201, in the heart of downtown Spokane, with street and garage parking nearby.",
          ],
        },
      ]}
      bulletsHeading="Private office at a glance"
      bullets={[
        "$800 per month",
        "Fully private and lockable",
        "All FUEL membership benefits included",
        "Downtown Spokane location",
        "No long-term commercial lease",
        "Currently waitlisted",
      ]}
      ctaLabel="Join the waitlist"
      ctaHref="/waitlist"
    />
  );
}

import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: { absolute: "Coworking for Startups and Founders in Spokane | FUEL Coworking" },
  description:
    "FUEL is downtown Spokane's coworking space built for startups, founders and entrepreneurs. Hot desks from $100/mo, dedicated desks, private offices for growing teams, and startup events. Try a free day.",
  alternates: { canonical: "/startup-coworking-spokane" },
};

export default function Page() {
  return (
    <LandingPage
      eyebrow="Startups and founders"
      title="Coworking for Spokane startups and founders"
      intro="FUEL is a downtown Spokane coworking space built for people building companies. Work alongside other founders, early-stage teams and entrepreneurs, and grow from one desk to a private office without changing addresses."
      sections={[
        {
          heading: "Built around the startup stage you're in",
          body: [
            "Solo founders usually start with a Basic or Hot Desk membership at $100 to $200 a month. When you want a spot that's always yours, a Permanent Desk is $400 a month. When the team grows or you need a door that locks, private offices are $800 a month.",
            "No long office lease, no build-out, and no furniture to buy. Just come in and get to work.",
          ],
        },
        {
          heading: "A community of people doing the same hard thing",
          body: [
            "The best part of working at FUEL is who's around you. Members include startup founders, early-stage teams, freelancers and creatives, and FUEL hosts workshops, founder events and community meetups throughout the year.",
            "FUEL makes introductions across Spokane and the Inland Northwest startup ecosystem, so the people you need to meet are often a conversation away.",
          ],
        },
        {
          heading: "In the middle of downtown Spokane",
          body: [
            "FUEL is at 809 W Main Ave, Suite 212, in the heart of downtown, close to cafes, the Riverfront trails, and street and garage parking. It's an easy place to bring a customer, an investor or a new hire.",
          ],
        },
      ]}
      bulletsHeading="What founders get"
      bullets={[
        "Hot desks, dedicated desks and private offices",
        "Memberships from $100 per month",
        "Fast Wi-Fi, coffee and meeting nooks",
        "Startup, founder and community events",
        "Room to grow without signing a traditional lease",
        "Open Monday to Friday 8 to 6, Saturday 9 to 2",
      ]}
      ctaLabel="Ask about membership"
      ctaHref="/#contact"
    />
  );
}

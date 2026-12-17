import Link from "next/link";

export default function Intro() {
  return (
    <section className="bg-cream px-6 py-8 lg:px-10 lg:py-10 xl:px-12">
      <div className="mx-auto grid max-w-site grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-x-12 lg:gap-x-16">
        <h2 className="font-display text-[1.75rem] font-bold leading-[1.15] text-dark md:col-span-5 lg:text-[2rem]">
          Welcome to FUEL, downtown Spokane&apos;s coworking home for startups,
          entrepreneurs, and community builders.
        </h2>

        <div className="flex flex-col gap-y-4 md:col-span-7">
          <p className="font-body text-[15px] leading-relaxed text-dark">
            From solo founders and freelancers to early-stage startup teams, our
            hot desks, dedicated desks, private offices, and memberships are built
            for people building something. Start at $100 a month, or try a day
            free.{" "}
            <Link href="/startup-coworking-spokane" className="text-primary underline-offset-4 hover:underline">
              See how FUEL works for startups
            </Link>
            .
          </p>
          <p className="font-body text-[15px] leading-relaxed text-dark">
            Our meeting and event spaces bring Spokane&apos;s startup community
            together for workshops, founder events, and introductions. FUEL is
            where business and community thrive, and where the neighborhood comes
            together to make a positive impact.
          </p>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Section = { heading: string; body: string[] };

export default function LandingPage({
  eyebrow,
  title,
  intro,
  sections,
  bullets,
  bulletsHeading,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
  bullets?: string[];
  bulletsHeading?: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <main className="bg-cream">
      <Navbar />
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pb-24 lg:pt-28 xl:px-12">
        <div className="mx-auto max-w-site">
          <p className="font-display text-sm font-medium uppercase tracking-wide text-primary">
            {eyebrow}
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-4xl font-bold text-dark md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="font-body mt-6 max-w-2xl text-base leading-relaxed text-dark md:text-lg">
            {intro}
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div className="space-y-10">
              {sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="font-display text-2xl font-bold text-dark md:text-3xl">
                    {s.heading}
                  </h2>
                  <div className="mt-3 space-y-4">
                    {s.body.map((p) => (
                      <p key={p} className="font-body text-[15px] leading-relaxed text-dark/80 md:text-base">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {bullets && (
              <aside className="h-fit bg-white p-6 lg:p-8">
                <h2 className="font-display text-xl font-bold text-dark">{bulletsHeading}</h2>
                <ul className="mt-4 space-y-3">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span aria-hidden className="mt-0.5 text-primary">✓</span>
                      <span className="font-body text-[15px] leading-relaxed text-dark/80">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={ctaHref}
                  className="font-display mt-6 inline-block rounded-full bg-primary px-7 py-3 text-[15px] font-bold text-cream transition-opacity hover:opacity-90"
                >
                  {ctaLabel}
                </Link>
                <p className="font-body mt-4 text-sm text-dark/60">
                  Or try a day free first: <Link href="/free-day" className="text-primary underline-offset-4 hover:underline">claim a free day pass</Link>.
                </p>
              </aside>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

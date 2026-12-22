const TESTIMONIALS = [
  {
    quote:
      "Being an entrepreneur can be an isolating experience. … Through FUEL, I have developed friendships with fellow entrepreneurs. When I attend other entrepreneurial events throughout Spokane, I see familiar faces and genuinely enjoy reconnecting. That sense of belonging reflects the community FUEL has created.",
    name: "Margie Bensching",
    title: "Founder & CEO, GoldenSHERPA Inc.",
  },
  {
    quote:
      "Fuel provides a professional space that we're proud to bring clients to, which also showcases the beautiful city of Spokane. We've enjoyed access to private meeting spaces, full staff event locations, and excellent hospitality, all within our city's impressive skywalk network. Two thumbs up!",
    name: "Darby McLean",
    title: "CEO, Spiceology",
  },
  {
    quote:
      "We've had the opportunity to host an all-day staff meeting as well as a GSI Coffee & Connect event, where we welcomed 50 local business leaders … The space is welcoming, convenient, and well-equipped, with easy parking and everything we needed to successfully host both events.",
    name: "Sarah Henderson",
    title: "Partners Inland Northwest",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white px-6 py-16 lg:px-10 lg:py-20 xl:px-12">
      <div className="mx-auto max-w-site">
        <h2 className="font-display text-4xl font-bold text-dark md:text-5xl lg:text-6xl">
          what our members say
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex h-full flex-col justify-between bg-cream p-6 lg:p-8">
              <blockquote className="font-body text-[15px] leading-relaxed text-dark/85 md:text-base">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <span className="font-display block font-bold text-dark">{t.name}</span>
                <span className="font-body block text-sm text-dark/60">{t.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

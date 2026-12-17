import { FAQS } from "@/lib/site-config";

// Plain question-and-answer content. Rendered server-side so search engines
// and AI assistants can read every answer without running JavaScript.
export default function Faq() {
  return (
    <section id="faq" className="bg-cream px-6 py-16 lg:px-10 lg:py-20 xl:px-12">
      <div className="mx-auto max-w-site">
        <h2 className="font-display text-4xl font-bold text-dark md:text-5xl lg:text-6xl">
          questions about coworking at fuel
        </h2>
        <div className="mt-10 divide-y divide-dark/10 border-y border-dark/10">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="font-display flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold text-dark md:text-xl">
                <h3>{item.q}</h3>
                <span
                  aria-hidden
                  className="mt-1 text-primary transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="font-body mt-3 max-w-3xl text-[15px] leading-relaxed text-dark/80 md:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

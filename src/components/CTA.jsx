import ctaBackground from '../assets/Images/cta-background.jpeg';

function CTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-brand-dark relative isolate overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ctaBackground})` }}
        aria-hidden="true"
      />

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/45"
        aria-hidden="true"
      />

      {/* CTA Content */}
      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-5 py-14 sm:px-6 sm:py-16 md:flex-row md:items-center lg:px-8 lg:py-20">
        {/* Text Content */}
        <div className="max-w-3xl">
          <span className="text-brand-orange mb-3 inline-block text-sm font-semibold tracking-[0.15em] uppercase sm:text-base">
            Let's Build Together
          </span>

          <h2
            id="cta-heading"
            className="max-w-xl text-2xl leading-tight font-bold text-white sm:text-3xl lg:text-4xl"
          >
            Have a Construction Project in Mind?
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
            Let's turn your ideas into a space you can be proud of. Contact
            SadaLiya Construction to discuss your construction requirements.
          </p>
        </div>

        {/* Contact Button */}
        <a
          href="/contact"
          className="group bg-brand-orange hover:text-brand-orange focus-visible:outline-brand-orange inline-flex shrink-0 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-8 sm:py-4 sm:text-base"
        >
          Contact Us
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default CTA;

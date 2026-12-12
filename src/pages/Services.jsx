import Navbar from '../components/Navbar';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

import serviceHero from '../assets/Images/service-hero.jpg';
import serviceFocus from '../assets/Images/service-focus.jpg';

const services = [
  {
    number: '01',
    title: 'New Construction',
    subtitle: 'Build Something New',
    description:
      'Whether you are planning a new home, building or property development, SadaLiya Construction provides construction solutions from the initial requirements through to the completed structure.',
    detail:
      'We focus on quality workmanship, suitable materials and practical construction solutions designed around your project.',
  },
  {
    number: '02',
    title: 'Reconstruction',
    subtitle: 'Transform Existing Spaces',
    description:
      'Reconstruction can give an existing property a new purpose and improved functionality. We provide reconstruction solutions for customers looking to modify, improve or rebuild existing structures.',
  },
  {
    number: '03',
    title: 'Restoration',
    subtitle: 'Restore. Renew. Preserve.',
    description:
      'Our restoration services focus on improving existing buildings and spaces while maintaining their character and functionality.',
  },
  {
    number: '04',
    title: 'Interior Design',
    subtitle: 'Spaces Designed Around You',
    description:
      'We create interior spaces that balance functionality, comfort and visual appeal. Our approach focuses on understanding the customer’s requirements and creating spaces suitable for their lifestyle or business.',
  },
  {
    number: '05',
    title: 'Swimming Pools',
    subtitle: 'Bring Your Outdoor Space to Life',
    description:
      'A well-designed swimming pool can transform an outdoor area into a relaxing and enjoyable space. We provide swimming pool construction solutions designed according to the requirements of each property.',
  },
];

const focusAreas = [
  'Quality Construction',
  'Strong Building Materials',
  'Reliable Workmanship',
  'Customer Requirements',
  'Practical Solutions',
];

function Services() {
  return (
    <>
      <Navbar />

      <main>
        {/* Services Hero */}
        <section className="bg-brand-dark relative overflow-hidden px-6 pt-36 pb-20 md:px-10 lg:flex lg:min-h-[720px] lg:items-center lg:pt-44 lg:pb-24">
          <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            {/* Hero Content */}
            <div className="max-w-[650px]">
              <span className="text-brand-orange mb-5 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                Our Services
              </span>

              <h1 className="text-4xl leading-[1.15] font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] xl:text-[58px]">
                <span className="">
                  Construction{' '}
                  <span className="text-brand-orange">Solutions</span>
                </span>

                <span className="mt-2 block">Built Around</span>

                <span className="text-brand-orange block">Your Needs.</span>
              </h1>

              <p className="mt-6 max-w-[590px] text-base leading-8 text-white/70 md:text-lg">
                From new construction and reconstruction to restoration,
                interior design and swimming pools, SadaLiya Construction
                provides practical solutions focused on quality, durability and
                customer requirements.
              </p>

              <a
                href="#services"
                className="group bg-brand-orange hover:text-brand-dark focus-visible:outline-brand-orange mt-8 inline-flex items-center gap-3 rounded-full px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore Our Services
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              {/* Decorative Border */}
              <div className="border-brand-orange absolute -right-3 -bottom-3 h-full w-full rounded-2xl border-2" />

              <img
                src={serviceHero}
                alt="Construction professionals inspecting a building project"
                className="relative z-10 h-[300px] w-full rounded-2xl object-cover shadow-2xl sm:h-[380px] lg:h-[430px] xl:h-[450px]"
              />
            </div>
          </div>
        </section>

        {/* Our Services */}
        <section
          id="services"
          className="bg-[#F7F7F5] px-6 py-20 md:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px]">
            {/* Section Heading */}
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-brand-orange inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                What We Do
                <span className="bg-brand-orange h-[2px] w-8" />
              </span>

              <h2 className="text-brand-dark mt-4 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                Our Construction Services
              </h2>

              <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
                From new buildings to renovations and interior spaces, we
                provide practical construction solutions tailored to your
                requirements.
              </p>
            </div>

            {/* Service Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
              {services.map((service) => (
                <article
                  key={service.number}
                  className="group hover:border-brand-orange relative flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8 lg:col-span-2 [&:nth-child(4)]:lg:col-start-2 [&:nth-child(5)]:lg:col-span-2"
                >
                  {/* Number */}
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-brand-orange group-hover:bg-brand-orange flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-lg font-bold transition-colors duration-300 group-hover:text-white">
                      {service.number}
                    </span>

                    <span className="text-sm font-semibold text-gray-300">
                      SERVICE
                    </span>
                  </div>

                  <h3 className="text-brand-dark text-xl font-bold md:text-2xl">
                    {service.title}
                  </h3>

                  <p className="text-brand-orange mt-3 text-xs font-bold tracking-wider uppercase">
                    {service.subtitle}
                  </p>

                  <p className="mt-5 flex-1 text-sm leading-7 text-gray-600 md:text-base">
                    {service.description}
                  </p>

                  {service.detail && (
                    <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                      {service.detail}
                    </p>
                  )}

                  <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                      SadaLiya Construction
                    </span>

                    <span className="text-brand-dark group-hover:bg-brand-orange flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-lg transition-all duration-300 group-hover:text-white">
                      ↗
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What We Focus On */}
        <section className="bg-white px-6 py-20 md:px-10 lg:py-28">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Image */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="border-brand-orange absolute -bottom-4 -left-4 h-full w-full rounded-2xl border-2" />

              <img
                src={serviceFocus}
                alt="Construction professionals reviewing architectural plans"
                className="relative z-10 h-[340px] w-full rounded-2xl object-cover shadow-lg sm:h-[430px]"
              />
            </div>

            {/* Focus Content */}
            <div>
              <span className="text-brand-orange inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                Our Approach
              </span>

              <h2 className="text-brand-dark mt-4 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                What We <span className="text-brand-orange">Focus On</span>
              </h2>

              <p className="mt-5 text-base leading-7 text-gray-600">
                Every project deserves careful planning, reliable workmanship
                and attention to customer requirements. These principles guide
                the way we approach our work.
              </p>

              <ul className="mt-8 space-y-5">
                {focusAreas.map((item, index) => (
                  <li key={item} className="flex items-center gap-4">
                    <span className="text-brand-orange flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50 text-sm font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="text-brand-dark font-semibold">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default Services;

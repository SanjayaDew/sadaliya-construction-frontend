import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import aboutEngineer from '../assets/Images/about-image.jpg';

function About() {
  const commitments = [
    {
      number: '01',
      title: 'Quality',
      description:
        'Maintaining quality in materials, workmanship and project execution.',
    },
    {
      number: '02',
      title: 'Reliability',
      description:
        'Providing dependable construction solutions and maintaining clear communication with customers.',
    },
    {
      number: '03',
      title: 'Sustainability',
      description:
        'Considering eco-friendly materials and responsible construction practices where appropriate.',
    },
    {
      number: '04',
      title: 'Customer Satisfaction',
      description:
        "Putting our customers' requirements and expectations at the center of every project.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-brand-dark overflow-hidden text-white">
        {/* 01. About Hero */}
        <section className="bg-brand-dark relative flex min-h-screen items-center px-6 pt-36 pb-14 md:px-10 lg:px-12">
          <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            {/* Left - Hero Content */}
            <div className="order-2 flex flex-col lg:order-1">
              <span className="text-brand-orange mb-5 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                About SadaLiya Construction
              </span>

              <h1 className="max-w-2xl text-4xl leading-[1.15] font-bold text-white sm:text-5xl lg:text-[58px]">
                Building with
                <span className="text-brand-orange block">
                  experience, quality
                </span>
                and <span className="text-brand-orange">commitment.</span>
              </h1>

              <div className="border-brand-orange mt-8 max-w-xl border-l-[4px] pl-5">
                <h2 className="text-lg font-bold text-white md:text-xl">
                  5+ Years of Experience
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                  Our experience has helped us develop practical knowledge and
                  an understanding of the requirements involved in different
                  construction projects.
                </p>
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:max-w-[480px]">
              <div className="relative">
                <div className="border-brand-orange absolute -right-3 -bottom-3 h-full w-full rounded-2xl border-2" />

                <img
                  src={aboutEngineer}
                  alt="Construction professionals reviewing building plans"
                  className="relative z-10 h-[340px] w-full rounded-2xl object-cover shadow-2xl sm:h-[420px] lg:h-[490px]"
                />

                <div className="bg-brand-orange absolute -bottom-5 -left-5 z-20 rounded-xl px-5 py-3 shadow-lg">
                  <p className="text-2xl font-bold text-white">Quality</p>
                  <p className="text-xs font-medium text-white">
                    Built on commitment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Company Introduction */}
        <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Introduction */}
            <div>
              <span className="text-brand-orange mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                Who We Are
              </span>

              <h2 className="text-3xl font-bold sm:text-4xl">
                Company <span className="text-brand-orange">Introduction</span>
              </h2>

              <div className="mt-7 space-y-5 text-base leading-7 text-white/70">
                <p>
                  SadaLiya Construction is a registered construction company
                  located in Embilipitiya, Sri Lanka. With more than five years
                  of experience in the construction industry, we provide a range
                  of construction and building-related services to meet the
                  needs of our customers.
                </p>

                <p>
                  From new construction and reconstruction to restoration,
                  interior design and swimming pools, we aim to provide
                  practical and reliable solutions for every project.
                </p>

                <p>
                  We believe that successful construction is more than simply
                  building a structure. It is about understanding the customer's
                  vision, using quality materials, maintaining good workmanship
                  and delivering a result that customers can be proud of.
                </p>
              </div>
            </div>

            {/* Company Commitment */}
            <div>
              <span className="text-brand-orange mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                What Matters to Us
              </span>

              <h2 className="text-3xl font-bold sm:text-4xl">
                Our <span className="text-brand-orange">Commitment</span>
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {commitments.map((item) => (
                  <div
                    key={item.number}
                    className="group hover:border-brand-orange/50 flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:bg-white/[0.06]"
                  >
                    <span className="bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 group-hover:text-white">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-white/65">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;

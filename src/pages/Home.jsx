import Navbar from '../components/Navbar.jsx';
import heroBackground from '../assets/Images/hero-background.jpg';
import engineerImage from '../assets/Images/engineer.png';
import aboutImage from '../assets/Images/about-construction.png';
import { Building2, Hammer, Building, Ruler, Waves } from 'lucide-react';
import constructionWorker from '../assets/Images/Construction Worker.png';

import CTA from '../components/CTA.jsx';
import Footer from '../components/Footer.jsx';
import { projects } from '../data/projects';

function Home() {
  const experienceStats = [
    {
      number: '5+',
      label: 'Years of Experience',
      category: 'OUR EXPERIENCE',
    },
    {
      number: '10+',
      label: 'Projects Completed',
      category: 'OUR ACHIEVEMENTS',
    },
    {
      number: '500+',
      label: 'Skilled Workers',
      category: 'OUR TEAM',
    },
    {
      number: '100%',
      label: 'Customer Satisfaction',
      category: 'OUR COMMITMENT',
    },
  ];

  // Services Data
  const services = [
    {
      title: 'New Construction',
      description:
        'Turn your plans into reality with reliable construction solutions designed around your requirements.',
      icon: Building2,
    },
    {
      title: 'Reconstruction',
      description:
        'Transform and improve existing structures with professional reconstruction solutions.',
      icon: Hammer,
    },
    {
      title: 'Restoration',
      description:
        'Restore and renew existing buildings while improving their appearance, functionality and condition.',
      icon: Building,
    },
    {
      title: 'Interior Design',
      description:
        'Create comfortable, attractive and functional interior spaces that reflect your needs and style.',
      icon: Ruler,
    },
    {
      title: 'Swimming Pools',
      description:
        'Enhance your property with professionally planned and constructed swimming pool spaces.',
      icon: Waves,
    },
  ];

  const homeProjects = projects.filter((project) => project.home);
  // Featured Projects Data
  /*const projects = [
    {
      id: 1,
      title: 'Modern Family Residence',
      category: 'New Construction',
      description: 'Quality construction built around modern living.',
      label: 'Featured Project — 01',
      image: project3,
      alt: 'New construction project',
      featured: true,
    },
    {
      id: 2,
      title: 'Contemporary Home Renovation',
      category: 'Reconstruction',
      label: 'Project — 02',
      image: project1,
      alt: 'Building renovation project',
      featured: false,
    },
    {
      id: 3,
      title: 'Residential Interior Upgrade',
      category: 'Interior Design',
      label: 'Project — 03',
      image: project2,
      alt: 'Residential interior design project',
      featured: false,
    },
  ];
*/
  return (
    <>
      {/* 01. Navbar */}
      <Navbar />
      <main>
        {/* 02. Hero Section */}
        <section
          id="hero"
          className="relative flex min-h-[760px] min-h-screen items-center overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `
      linear-gradient(
        90deg,
        rgba(0, 0, 0, 0.92) 0%,
        rgba(0, 0, 0, 0.78) 48%,
        rgba(0, 0, 0, 0.30) 100%
      ),
      url(${heroBackground})
    `,
          }}
        >
          {/* Engineer Image */}
          <img
            src={engineerImage}
            alt="Construction engineer holding project documents"
            className="absolute right-0 bottom-0 z-10 hidden h-[82%] w-auto scale-130 object-contain object-bottom lg:block min-[1440px]:pr-[60px]"
          />
          {/* Hero Content */}
          <div className="relative z-20 mx-auto w-full max-w-[1240px] px-5 pt-40 pb-16 sm:px-8 sm:pt-44 lg:px-8 lg:pt-40 lg:pb-24">
            {/* Text Container */}
            <div className="max-w-[760px] lg:max-w-[900px]">
              {/* Introductory Label */}
              <p className="text-brand-orange mb-5 text-sm font-semibold tracking-[0.18em] uppercase sm:text-base">
                Building Your Future With Confidence
              </p>

              {/* Main Heading */}
              <h1 className="text-4xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
                <span className="block lg:whitespace-nowrap">
                  Building Your{' '}
                  <span className="text-brand-orange">Vision</span>
                </span>

                <span className="block lg:whitespace-nowrap">
                  Creating Lasting{' '}
                  <span className="text-brand-orange">Value</span>
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-[650px] text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
                SadaLiya Construction provides reliable construction and
                building solutions with a focus on quality, durability and
                customer satisfaction.
              </p>

              {/* Hero Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* Primary Button */}
                <a
                  href="/services"
                  className="group border-brand-orange bg-brand-orange hover:text-brand-dark focus-visible:outline-brand-orange inline-flex items-center justify-center gap-3 rounded-xl border-2 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-lg"
                >
                  Explore Our Services
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>

                {/* Secondary Button */}
                <a
                  href="/contact"
                  className="group border-brand-orange text-brand-orange hover:bg-brand-orange focus-visible:outline-brand-orange inline-flex items-center justify-center gap-3 rounded-xl border-2 bg-transparent px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-lg"
                >
                  Start Your Project
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 03. About Section */}
        <section
          id="about"
          className="bg-brand-dark px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left Column - Construction Image */}
            <div className="relative mx-auto w-full max-w-[580px] lg:mx-0">
              {/* Decorative Orange Shape */}
              <div className="border-brand-orange absolute -bottom-4 -left-4 h-32 w-32 rounded-bl-[40px] border-b-4 border-l-4 sm:-bottom-5 sm:-left-5" />

              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={aboutImage}
                  alt="Construction work by SadaLiya Construction"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Experience Badge */}
              <div className="bg-brand-orange absolute -right-2 bottom-6 rounded-xl px-5 py-4 shadow-xl sm:-right-4 sm:bottom-8 sm:px-7 sm:py-5">
                <p className="text-3xl font-bold text-white sm:text-4xl">5+</p>
                <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                  Years of Experience
                </p>
              </div>
            </div>

            {/* Right Column - Company Introduction */}
            <div className="flex flex-col items-start">
              {/* Section Label */}
              <span className="text-brand-orange mb-4 text-sm font-bold tracking-[0.2em] uppercase">
                About SadaLiya Construction
              </span>

              {/* Main Heading */}
              <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Building with Quality.
                <span className="text-brand-orange mt-1 block lg:text-4xl">
                  Delivering with Confidence.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-7 text-base leading-8 text-white/75 sm:text-lg">
                SadaLiya Construction is a registered construction company based
                in Embilipitiya, Sri Lanka. With over 5 years of experience, we
                provide construction, reconstruction, restoration, interior
                design and swimming pool solutions for our customers.
              </p>

              <p className="mt-5 text-base leading-8 text-white/75 sm:text-lg">
                Our goal is simple — to transform your ideas into quality spaces
                through reliable workmanship, strong materials and a commitment
                to customer satisfaction.
              </p>

              {/* Key Strengths */}
              <div className="mt-7 grid w-full grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {[
                  'Quality Workmanship',
                  'Reliable Solutions',
                  'Customer Satisfaction',
                  'Durable Construction',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="bg-brand-orange flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                      ✓
                    </span>
                    <span className="text-sm font-medium text-white/90 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Learn More Button */}
              <a
                href="/about"
                className="group bg-brand-orange hover:text-brand-dark focus-visible:outline-brand-orange mt-9 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 04. Experience Card Section */}
        <section
          id="experience"
          className="bg-[#F7F7F5] px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {experienceStats.map((stat, index) => (
              <article
                key={stat.label}
                className="group hover:border-brand-orange/50 relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-2xl border border-gray-200/80 bg-white px-7 py-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-100/60 sm:px-8"
              >
                {/* Top Orange Accent */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gray-100">
                  <div className="bg-brand-orange h-full w-12 transition-all duration-300 group-hover:w-full" />
                </div>

                <div className="absolute -right-10 -bottom-10 h-28 w-28 rounded-full border-[10px] border-orange-50 transition-transform duration-500 group-hover:scale-125" />

                {/* Category and Number */}
                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.15em] text-gray-400">
                      {stat.category}
                    </span>

                    <span className="text-sm font-semibold text-gray-300">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Statistic */}
                  <h3 className="text-brand-orange text-5xl leading-none font-bold tracking-tight sm:text-6xl">
                    {stat.number}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-dark mt-4 text-base font-semibold sm:text-lg">
                    {stat.label}
                  </p>

                  {/* Decorative Circle */}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05. Services Section */}
        <section
          id="services"
          className="bg-[#F7F7F5] px-5 py-20 sm:px-8 lg:px-10 lg:pt-16 lg:pb-22"
        >
          <div className="mx-auto max-w-[1240px]">
            {/* Section Heading */}
            <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">
              <span className="text-brand-orange mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                What We Do
                <span className="bg-brand-orange h-[2px] w-8" />
              </span>

              <h2 className="text-brand-dark text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Our Construction Services
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                From new buildings to renovations and interior spaces, we
                provide practical construction solutions tailored to your
                requirements.
              </p>
            </div>

            {/* Service Cards */}
            <div className="flex flex-wrap justify-center gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group hover:border-brand-orange/40 relative flex w-full max-w-[520px] flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-100/60 sm:w-[calc(50%-12px)] sm:max-w-[390px] lg:w-[calc(33.333%-16px)] lg:p-8"
                  >
                    {/* Card Number */}
                    <div className="mb-7 flex items-center justify-between">
                      <span className="text-brand-orange group-hover:bg-brand-orange flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 transition-all duration-300 group-hover:text-white">
                        <Icon size={30} strokeWidth={1.8} />
                      </span>

                      <span className="text-sm font-semibold tracking-wider text-gray-300">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Service Information */}
                    <h3 className="text-brand-dark group-hover:text-brand-orange text-xl font-bold transition-colors duration-300 sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                      {service.description}
                    </p>

                    {/* Bottom Accent */}
                    <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                      <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                        Our Service
                      </span>

                      <span className="text-brand-dark group-hover:bg-brand-orange flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 group-hover:text-white">
                        <span aria-hidden="true">↗</span>
                      </span>
                    </div>

                    {/* Top Accent */}
                    <div className="bg-brand-orange absolute top-0 left-0 h-1 w-0 transition-all duration-300 group-hover:w-full" />
                  </article>
                );
              })}
            </div>

            {/* Explore All Services */}
            <div className="mt-14 flex justify-center lg:mt-16">
              <a
                href="/services"
                className="group bg-brand-orange hover:bg-brand-dark focus-visible:outline-brand-orange inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore All Services
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 06. Why Choose Us Section */}
        <section
          id="why-choose-us"
          className="bg-brand-dark overflow-hidden px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px]">
            {/* Section Heading */}
            <div className="mb-14 max-w-3xl lg:mb-16">
              <span className="text-brand-orange mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                <span className="bg-brand-orange h-[2px] w-8" />
                Why SadaLiya
              </span>

              <h2 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Why Choose <span className="text-brand-orange">Us?</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
                We are committed to delivering reliable construction solutions
                through quality workmanship, dependable materials and a
                customer-focused approach.
              </p>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Left - Construction Image */}
              <div className="relative mx-auto w-full max-w-[540px] lg:mx-0">
                {/* Decorative Frame */}
                <div className="border-brand-orange absolute -bottom-4 -left-4 h-full w-full rounded-2xl border-2 sm:-bottom-5 sm:-left-5" />

                <div className="relative overflow-hidden rounded-2xl bg-white/5">
                  <img
                    src={constructionWorker}
                    alt="Construction worker at a building site"
                    className="relative z-10 aspect-[4/3] w-full rounded-xl object-cover shadow-xl sm:aspect-[16/10] lg:aspect-[4/5]"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                {/* Image Label */}
                <div className="bg-brand-orange absolute -right-2 bottom-6 rounded-l-xl px-5 py-3 text-sm font-semibold text-white shadow-lg sm:-right-4 sm:px-7 sm:py-4">
                  Building with Confidence
                </div>
              </div>

              {/* Right - Reasons */}
              <div className="flex flex-col">
                {[
                  {
                    title: 'Quality-Focused Construction',
                    description:
                      'We pay attention to quality throughout the construction process, from materials to workmanship.',
                  },
                  {
                    title: 'Strong & Reliable Materials',
                    description:
                      'We use strong and reliable building materials to help create durable construction solutions.',
                  },
                  {
                    title: 'Eco-Friendly Approach',
                    description:
                      'We use eco-friendly building materials where suitable, supporting more responsible construction practices.',
                  },
                  {
                    title: 'Customer Satisfaction',
                    description:
                      'We work closely with our customers to understand their requirements and deliver results that meet their expectations.',
                  },
                  {
                    title: 'Registered Company',
                    description:
                      'SadaLiya Construction is registered under the Government of Sri Lanka.',
                  },
                ].map((reason, index) => (
                  <div
                    key={reason.title}
                    className="group flex gap-5 border-b border-white/10 py-6 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    {/* Number */}
                    <div className="text-brand-orange group-hover:border-brand-orange group-hover:bg-brand-orange flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-bold transition-all duration-300 group-hover:text-white">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <h3 className="group-hover:text-brand-orange text-lg font-semibold text-white transition-colors duration-300 sm:text-xl">
                        {reason.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-white/65 sm:text-base">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 07. Featured Projects Section */}
        <section
          id="featured-projects"
          className="bg-white py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
            {/* Section Heading */}
            <div className="mb-10 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-brand-orange mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                  <span className="bg-brand-orange h-[2px] w-8" />
                  Featured Projects
                </span>

                <h2 className="text-brand-dark text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-[56px]">
                  Projects That
                  <br />
                  <span className="text-brand-orange">
                    Speak for Themselves.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 md:text-lg">
                  Explore our construction and renovation projects, where
                  quality craftsmanship meets thoughtful design.
                </p>
              </div>

              {/* Explore All Projects */}
              <a
                href="/projects"
                className="group border-brand-dark text-brand-dark hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-brand-orange inline-flex w-fit items-center gap-3 rounded-full border px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore All Projects
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:auto-rows-[290px] lg:grid-cols-12">
              {homeProjects.map((project) => (
                <a
                  key={project.id}
                  href="/projects"
                  className={`group bg-brand-dark focus-visible:outline-brand-orange relative isolate min-h-[340px] overflow-hidden rounded-2xl shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    project.featured
                      ? 'sm:min-h-[440px] lg:col-span-7 lg:row-span-2 lg:min-h-0'
                      : 'lg:col-span-5 lg:min-h-0'
                  }`}
                >
                  {/* Project Image */}
                  <img
                    src={project.images[0]}
                    alt={project.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/5 transition-opacity duration-500 group-hover:from-black/95" />

                  {/* Project Category */}
                  <span
                    className={`bg-brand-orange absolute top-5 left-5 rounded-full px-4 py-2 text-xs font-bold tracking-wider text-white uppercase sm:top-6 sm:left-6 ${
                      project.featured ? 'md:top-7 md:left-7' : ''
                    }`}
                  >
                    {project.category}
                  </span>

                  {/* Project Information */}
                  <div
                    className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${
                      project.featured ? 'p-5 sm:p-7 lg:p-9' : 'p-5 sm:p-6'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`mb-2 block text-white/75 ${
                          project.featured ? 'text-sm' : 'text-xs'
                        }`}
                      >
                        {project.label}
                      </span>

                      <h3
                        className={`font-bold text-white ${
                          project.featured
                            ? 'text-2xl sm:text-3xl'
                            : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      {project.sdescription && (
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                          {project.sdescription}
                        </p>
                      )}
                    </div>

                    {/* Arrow Icon */}
                    <span
                      aria-hidden="true"
                      className={`text-brand-dark group-hover:bg-brand-orange flex shrink-0 items-center justify-center rounded-full bg-white transition-all duration-300 group-hover:-rotate-45 group-hover:text-white ${
                        project.featured
                          ? 'h-11 w-11 text-xl sm:h-12 sm:w-12 sm:text-2xl'
                          : 'h-10 w-10 text-xl'
                      }`}
                    >
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 08. CTA Component */}
      <CTA />

      {/* 09. Footer Component */}
      <Footer />
    </>
  );
}

export default Home;

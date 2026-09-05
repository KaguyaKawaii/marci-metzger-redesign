function Services() {
  const services = [
    {
      title: 'Real Estate Done Right',
      text: `Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!`,
      image: '/images/services/services1.webp',
    },
    {
      title: 'Commercial & Residential',
      text: `Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put your hard-earned dollars.`,
      image: '/images/services/services2.webp',
    },
    {
      title: 'Rely on Expertise',
      text: `If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.`,
      image: '/images/services/services3.webp',
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#f8f7f4] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
            What We Do
          </p>

          <h2 className="font-serif text-3xl text-[#172126] sm:text-4xl md:text-5xl lg:text-6xl">
            Our Services
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base md:text-lg">
            Professional real estate guidance for buyers, sellers,
            investors, and property owners.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={index}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[280px] lg:h-[260px]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7 md:p-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-stone-400">
                  0{index + 1}
                </p>

                <h3 className="font-serif text-2xl leading-tight text-[#172126] md:text-3xl">
                  {service.title}
                </h3>

                <p className="mt-5 leading-7 text-stone-600">
                  {service.text}
                </p>

                <a
                  href="#contact"
                  className="mt-auto pt-7 text-sm font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:opacity-60"
                >
                  <span className="border-b border-[#172126] pb-1">
                    Learn More
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
function GetItSold() {
  return (
    <section
      id="get-it-sold"
      className="bg-[#f8f7f4] py-16 sm:py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16 md:mb-20">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500 sm:text-xs sm:tracking-[0.35em]">
            Real Estate Services
          </p>

          <h2 className="font-serif text-3xl leading-tight text-[#172126] sm:text-4xl md:text-5xl lg:text-6xl">
            Get It Sold
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-stone-600 sm:text-base sm:leading-7 md:text-lg">
            Strategic marketing, local expertise, and personal service designed
            to help you buy or sell with confidence.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-16 sm:space-y-20 md:space-y-24 lg:space-y-28">
          {/* Row 1 */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img
                src="/images/sold/sold1.webp"
                alt="Modern luxury kitchen"
                className="h-[260px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[340px] md:h-full md:aspect-[4/3]"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 sm:text-xs sm:tracking-[0.25em]">
                Proven Results
              </p>

              <h3 className="font-serif text-2xl leading-tight text-[#172126] sm:text-3xl md:text-4xl">
                Top Residential Sales Last 5 Years
              </h3>

              <p className="mt-4 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">
                We helped nearly 90 clients in 2021 and closed $28.5 million in
                sales. Our team works hard every day to grow, learn, and deliver
                the level of service our clients deserve.
              </p>

              <a
                href="#contact"
                className="mt-6 inline-flex border-b border-[#172126] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:opacity-60 sm:text-sm sm:tracking-[0.18em]"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            {/* Image first on mobile */}
            <div className="overflow-hidden rounded-2xl shadow-sm md:order-2">
              <img
                src="/images/sold/sold2.webp"
                alt="Luxury residential property"
                className="h-[260px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[340px] md:h-full md:aspect-[4/3]"
              />
            </div>

            <div className="max-w-xl md:order-1">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 sm:text-xs sm:tracking-[0.25em]">
                Selling Your Home
              </p>

              <h3 className="font-serif text-2xl leading-tight text-[#172126] sm:text-3xl md:text-4xl">
                Don&apos;t Just List It. Get It Sold.
              </h3>

              <p className="mt-4 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">
                We exhaust every avenue to make sure your listing reaches the
                right buyers, helping you get maximum exposure and the best
                possible value for your home.
              </p>

              <a
                href="#contact"
                className="mt-6 inline-flex border-b border-[#172126] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:opacity-60 sm:text-sm sm:tracking-[0.18em]"
              >
                Sell With Us
              </a>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img
                src="/images/sold/sold3.webp"
                alt="House key representing home buying"
                className="h-[260px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[340px] md:h-full md:aspect-[4/3]"
              />
            </div>

            <div className="max-w-xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 sm:text-xs sm:tracking-[0.25em]">
                Buyer Services
              </p>

              <h3 className="font-serif text-2xl leading-tight text-[#172126] sm:text-3xl md:text-4xl">
                Guide to Buyers
              </h3>

              <p className="mt-4 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">
                Nobody knows the market like we do. From market analysis and
                property searches to contractor recommendations and deal
                guidance, you will have expert support along the way.
              </p>

              <a
                href="#contact"
                className="mt-6 inline-flex border-b border-[#172126] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:opacity-60 sm:text-sm sm:tracking-[0.18em]"
              >
                Buyer Guide
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetItSold;
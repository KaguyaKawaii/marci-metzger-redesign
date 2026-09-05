function Listings() {
  const listings = [
    {
      image: '/images/listings/listing1.webp',
      status: 'Active',
      price: '$1,850,000',
      details: '4 bd • 5 bth • 5,530 sq. ft.',
      address: '4751 W Adkisson Street, Pahrump, NV',
    },
    {
      image: '/images/listings/listing2.webp',
      status: 'Active',
      price: '$1,350,000',
      details: '3 bd • 3 bth • 1,876 sq. ft.',
      address: '2221 W Windsong Lane, Pahrump, NV',
    },
    {
      image: '/images/listings/listing3.webp',
      status: 'Active',
      price: '$1,295,000',
      details: '3 bd • 3 bth • 2,456 sq. ft.',
      address: '4190 N Equus Court, Pahrump, NV',
    },
  ];

  return (
    <section
      id="listings"
      className="bg-[#f8f7f4] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CTA */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500 sm:tracking-[0.35em]">
            Find Your Next Property
          </p>

          <h2 className="font-serif text-3xl leading-tight text-[#172126] sm:text-4xl md:text-5xl lg:text-6xl">
            Need A Real Estate Agent?
            <span className="block">
              Let&apos;s Find Your Home!
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base md:mt-6 md:text-lg">
            Click the button below for available real estate in
            Pahrump &amp; Las Vegas.
          </p>

          <a
            href="https://www.zillow.com/profile/marcimetzger"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex rounded-full bg-[#172126] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-black sm:mt-8 sm:px-8 sm:py-4 sm:text-sm"
          >
            Current Listings
          </a>
        </div>

        {/* What's New */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <div className="mb-8 text-center sm:mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Latest Updates
            </p>

            <h2 className="font-serif text-3xl uppercase leading-tight text-[#172126] sm:text-4xl md:text-5xl">
              What&apos;s New At The Ridge...
            </h2>
          </div>

          {/* Listing Cards */}
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {listings.map((listing, index) => (
              <article
                key={index}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.address}
                    className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[280px] lg:h-[260px]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-green-700">
                    {listing.status}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl text-[#172126] sm:text-3xl">
                    {listing.price}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-stone-600">
                    {listing.details}
                  </p>

                  <p className="mt-4 leading-6 text-stone-500">
                    {listing.address}
                  </p>

                  <a
                    href="https://www.zillow.com/profile/marcimetzger"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto pt-7 text-sm font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:opacity-60"
                  >
                    <span className="border-b border-[#172126] pb-1">
                      Virtual Showing
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Listings;
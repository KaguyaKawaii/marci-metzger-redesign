function PropertySearch() {
  return (
    <section
      id="properties"
      className="relative bg-cover bg-center bg-no-repeat py-16 sm:py-20 md:py-24"
      style={{
        backgroundImage: "url('/images/find/find1.webp')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-12 md:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Property Search
          </p>

          <h2 className="font-serif text-3xl uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Find Your Dream Home
          </h2>
        </div>

        {/* Search Box */}
        <div className="rounded-2xl bg-white p-5 shadow-2xl sm:p-7 md:p-10">
          <h3 className="mb-7 font-serif text-2xl uppercase tracking-wide text-[#b68d85] sm:text-3xl md:text-4xl">
            Search Listings
          </h3>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Location
              </label>

              <select className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black">
                <option>Any</option>
                <option>Pahrump</option>
                <option>Las Vegas</option>
                <option>Henderson</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Type
              </label>

              <select className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black">
                <option>Any</option>
                <option>House</option>
                <option>Condo</option>
                <option>Land</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Sort By
              </label>

              <select className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black">
                <option>Newest</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Bedrooms
              </label>

              <select className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black">
                <option>Any Number</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Baths
              </label>

              <select className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black">
                <option>Any Number</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Min Price
              </label>

              <input
                type="number"
                placeholder="$0"
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Max Price
              </label>

              <input
                type="number"
                placeholder="$1,000,000"
                className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            <div className="flex items-end md:col-span-2 lg:col-span-2">
              <button
                type="button"
                className="w-full rounded-full bg-[#172126] px-6 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-black"
              >
                Search Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertySearch;
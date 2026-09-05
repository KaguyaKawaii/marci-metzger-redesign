function About() {
  return (
    <section
      id="about"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
            Meet Your Realtor
          </p>

          <h2 className="font-serif text-4xl text-[#172126] md:text-5xl lg:text-6xl">
            About
          </h2>
        </div>

        {/* Main About Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl bg-stone-100 shadow-sm">
            <img
  src="/images/about/about2.webp"
  alt="Marci J Metzger"
  className="h-[400px] w-full object-cover sm:h-[500px] lg:h-auto lg:aspect-[4/5]"
/>
          </div>

          {/* Text */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">
              Realtor for Nearly Three Decades
            </p>

            <h3 className="font-serif text-4xl leading-tight text-[#172126] md:text-5xl">
              Marci J Metzger
            </h3>

            <div className="mt-7 space-y-5 leading-8 text-stone-600">
              <p>
                Marci was a REALTOR, then licensed Broker, in Washington State.
                Now, she is enjoying the sunshine and helping clients in
                Southern Nevada.
              </p>

              <p>
                Having helped buyers and sellers in many markets since 1995,
                she brings decades of experience, local insight, and a wealth
                of real estate knowledge to every client relationship.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex rounded-full bg-[#172126] px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-black"
            >
              Work With Marci
            </a>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-20 rounded-2xl bg-[#f8f7f4] px-8 py-12 md:px-14 md:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              In Her Words
            </p>

            <blockquote className="font-serif text-2xl leading-relaxed text-[#172126] md:text-3xl">
              “I love that small-town feeling that our community offers.
              Spectacular golf courses, parks, pool, and easy access to Las
              Vegas make Pahrump a great place to call home.”
            </blockquote>

            <p className="mx-auto mt-7 max-w-3xl leading-8 text-stone-600">
              Working or retired, fast-paced or looking to relax, there&apos;s
              a place for you here. I enjoy living in the Mountain Falls
              community and will strive to find you a home that will suit you
              just as this community does me.
            </p>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
              — Marci J Metzger
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
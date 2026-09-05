export default function Hero() {
  return (
    <section
      id="home"
      className="px-4 pt-24 md:px-6"
    >
      <div
        className="relative min-h-[82vh] overflow-hidden rounded-[32px] bg-cover bg-center bg-no-repeat shadow-xl"
        style={{
          backgroundImage: "url('/images/picture/hero.webp')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[82vh] items-center">
          <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10 lg:px-14">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-white/80 md:text-sm">
                The Ridge Realty Group
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
                Marci Metzger
              </h1>

              <h2 className="mt-4 text-xl font-medium text-white/95 drop-shadow-md md:text-3xl">
                Pahrump Realtor
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 md:text-lg">
                Helping buyers and sellers find the right home with trusted
                local expertise in Pahrump and Southern Nevada.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#properties"
                  className="rounded-full bg-white px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:bg-stone-100"
                >
                  View Properties
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/60 bg-white/10 px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:bg-white hover:text-[#172126]"
                >
                  Contact Marci
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
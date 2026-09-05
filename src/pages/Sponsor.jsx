function Sponsor() {
  const sponsors = [
    '/images/sponsor/sponsor1.webp',
    '/images/sponsor/sponsor2.webp',
    '/images/sponsor/sponsor3.webp',
    '/images/sponsor/sponsor4.webp',
  ];

  return (
    <section className="bg-white py-10 sm:py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-8 sm:grid-cols-4">
          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
            >
              <img
                src={sponsor}
                alt={`Sponsor ${index + 1}`}
                className="max-h-20 w-auto max-w-[150px] object-contain opacity-80 transition hover:opacity-100 sm:max-h-24"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sponsor;
function Gallery() {
  const images = [
    '/images/gallary/image1.webp',
    '/images/gallary/image2.webp',
    '/images/gallary/image3.webp',
    '/images/gallary/image4.webp',
    '/images/gallary/image5.webp',
    '/images/gallary/image6.webp',
    '/images/gallary/image7.webp',
  ];

  return (
    <section
      id="gallery"
      className="bg-white py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
            Featured Properties
          </p>

          <h2 className="font-serif text-3xl text-[#172126] sm:text-4xl md:text-5xl">
            Gallery
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
            Explore a selection of beautiful homes and properties.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl bg-stone-100"
            >
              <img
                src={image}
                alt={`Property ${index + 1}`}
                className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[280px] lg:h-[300px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
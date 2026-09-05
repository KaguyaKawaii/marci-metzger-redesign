function Contact() {
  return (
    <section
      id="contact"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
            Get In Touch
          </p>

          <h2 className="font-serif text-4xl text-[#172126] md:text-5xl lg:text-6xl">
            Call or Visit
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-stone-600">
            Have questions about buying, selling, or investing?
            Send a message or contact us directly.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <div className="rounded-2xl bg-[#f8f7f4] p-8 md:p-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Contact Us
            </p>

            <h3 className="mb-8 font-serif text-3xl text-[#172126]">
              Send Message
            </h3>

            <form className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-[#172126]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Email *
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-[#172126]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows="6"
                  placeholder="How can we help you?"
                  className="w-full resize-none border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-[#172126]"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-[#172126] px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-black"
              >
                Send Message
              </button>

              {/* reCAPTCHA Text */}
              <p className="text-center text-xs leading-5 text-stone-500">
                This site is protected by reCAPTCHA and the Google{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-black"
                >
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-black"
                >
                  Terms of Service
                </a>{' '}
                apply.
              </p>
            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center">
            <div className="border-b border-stone-200 pb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                Office
              </p>

              <h3 className="font-serif text-3xl leading-tight text-[#172126]">
                Marci Metzger
                <span className="mt-2 block text-xl">
                  The Ridge Realty Group
                </span>
              </h3>

              <p className="mt-6 max-w-lg leading-7 text-stone-600">
                3190 HW-160, Suite F,
                <br />
                Pahrump, Nevada 89048,
                <br />
                United States
              </p>

              <a
                href="tel:2069196886"
                className="mt-5 inline-block text-lg font-semibold text-[#172126] transition hover:opacity-60"
              >
                (206) 919-6886
              </a>
            </div>

            {/* Office Hours */}
            <div className="py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                Availability
              </p>

              <h3 className="font-serif text-3xl text-[#172126]">
                Office Hours
              </h3>

              <div className="mt-6 space-y-4">
<div className="flex flex-col gap-2 border-b border-stone-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
  <span className="text-stone-600">
    Open daily
  </span>

  <span className="font-medium text-[#172126]">
    8:00 AM – 7:00 PM
  </span>
</div>

                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

                  <p className="text-sm font-medium text-stone-700">
                    Open today
                  </p>
                </div>

                <p className="max-w-lg leading-7 text-stone-600">
                  Appointments outside office hours are available upon request.
                  Just call!
                </p>
              </div>
            </div>

            {/* Call Button */}
            <a
              href="tel:2069196886"
              className="inline-flex w-fit items-center justify-center rounded-full border border-[#172126] px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#172126] transition hover:bg-[#172126] hover:text-white"
            >
              Call Now
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="mt-20">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
              Visit Us
            </p>

            <h3 className="font-serif text-3xl text-[#172126] md:text-4xl">
              Find Our Office
            </h3>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Marci Metzger Office Location"
              src="https://www.google.com/maps?q=3190%20HW-160%20Suite%20F%20Pahrump%20Nevada%2089048&output=embed"
              className="h-[420px] w-full border-0 md:h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
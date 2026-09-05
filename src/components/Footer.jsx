function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-black"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M13.5 8.5V7.1c0-.7.5-.9.9-.9H17V2.1L13.4 2C9.8 2 8.6 4.2 8.6 6.8v1.7H6v4.1h2.6V22h5v-9.4h3.3l.5-4.1h-3.9Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-black"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.8A4.2 4.2 0 1 1 7.8 12 4.2 4.2 0 0 1 12 7.8Zm0 2A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8ZM17.4 6.5a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-black"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M4.9 3.5A2.4 2.4 0 1 1 2.5 5.9a2.4 2.4 0 0 1 2.4-2.4ZM2.8 9h4.2v12H2.8Zm6.7 0h4v1.6h.1a4.4 4.4 0 0 1 4-2.2c4.3 0 5.1 2.8 5.1 6.5V21h-4.2v-5.4c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.5Z" />
              </svg>
            </a>

            {/* Yelp */}
            <a
              href="https://www.yelp.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Yelp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-black"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="m10.8 2 2.4.1.5 7.4-2.8.8ZM18.8 7.2l1.2 2.1-5.7 3.2-1.7-2.1ZM20.6 14.1l-.6 2.4-6.5-.8-.2-2.7ZM16.3 21l-2.3 1-2.7-6 2.4-1.4ZM6 19.4l-1.7-1.8 4.7-4.5 2 1.7ZM3.4 11l.7-2.4 6.3 1.5.1 2.7Z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-sm text-white/50 md:text-right">
            Copyright © 2026 Marci METZGER - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
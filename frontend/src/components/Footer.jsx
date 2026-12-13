import logoImg from "../assets/logo.png";

const menuLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#digital-mastery" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#expertise-in-action" },
  { label: "Blog", href: "#digital-landscape" },
  { label: "Career", href: "#contact" },
];

const socialLinks = [
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94C6.07 19.2 12 19.2 12 19.2s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.15V8.85L15.4 12 10 15.15Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.82-.1-2.08.02-2.97l.87-3.68s-.22-.45-.22-1.11c0-1.04.6-1.82 1.35-1.82.64 0 .95.48.95 1.05 0 .64-.41 1.6-.62 2.49-.18.74.37 1.35 1.1 1.35 1.32 0 2.34-1.4 2.34-3.41 0-1.78-1.28-3.03-3.11-3.03-2.12 0-3.36 1.59-3.36 3.23 0 .64.25 1.33.55 1.7.06.07.07.14.05.22l-.2.84c-.03.13-.11.16-.25.1-1-.46-1.62-1.92-1.62-3.09 0-2.51 1.83-4.82 5.27-4.82 2.77 0 4.92 1.97 4.92 4.6 0 2.75-1.73 4.96-4.14 4.96-.81 0-1.57-.42-1.83-.92l-.5 1.9c-.18.7-.67 1.58-.99 2.11A10 10 0 1 0 12 2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://whatsapp.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M12.04 2a9.94 9.94 0 0 0-8.6 14.92L2 22l5.25-1.38A9.95 9.95 0 1 0 12.04 2Zm5.78 14.07c-.24.68-1.4 1.3-1.93 1.38-.49.07-1.12.1-1.8-.11-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.66.5.24.58.82 2.02.9 2.17.07.14.12.31.02.5-.1.2-.14.32-.29.49-.15.17-.31.38-.44.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.38Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="bg-white pt-10 pb-8 sm:pt-14 sm:pb-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-b from-[#E5F0FD] to-[#EBF3FD] px-5 py-8 sm:rounded-[32px] sm:px-12 sm:py-14 lg:px-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#hero"
                aria-label="Osumare Home"
                className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0078FF]"
              >
                <img
                  src={logoImg}
                  alt="Osumare - Converge, Collaborate & Change"
                  width={344}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </a>

              <p className="mt-4 max-w-[365px] text-sm leading-relaxed text-[#333333] sm:text-base">
                The best digital marketing agency in Pune with a proven track
                record of consistently delivering quality service.
              </p>

              <div className="mt-8">
                <h3 className="font-heading text-lg font-bold text-[#000C1A]">
                  Address
                </h3>
                <address className="mt-2 max-w-[240px] text-sm leading-relaxed text-[#333333] not-italic sm:text-base">
                  Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi,
                  Pune-14, Maharastra, India.
                </address>
              </div>

              <div className="mt-8">
                <h3 className="font-heading text-xl font-bold text-[#000C1A]">
                  Contacts
                </h3>
                <ul className="mt-3 space-y-3 text-sm text-[#333333] sm:text-base">
                  <li>
                    <a
                      href="mailto:hello@osumare.in"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-[#0078FF]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 shrink-0 text-[#000C1A]"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.5l8 5.2 8-5.2V7l-8 5-8-5Z"
                          fill="currentColor"
                        />
                      </svg>
                      hello@osumare.in
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+918459876226"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-[#0078FF]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 shrink-0 text-[#000C1A]"
                        aria-hidden="true"
                      >
                        <path
                          d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z"
                          fill="currentColor"
                        />
                      </svg>
                      +91 8459 8762 26
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-heading text-xl font-bold text-[#000C1A]">
                Menu
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm font-medium text-[#333333] sm:text-base">
                {menuLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#0078FF]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-heading text-xl font-bold text-[#000C1A]">
                Social
              </h3>
              <div className="mt-5 flex flex-wrap gap-3.5 sm:mt-6 sm:max-w-[230px] sm:gap-4">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#000C1A] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:text-[#0078FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0078FF]"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm font-medium text-[#000C1A] sm:text-base">
          &copy; 2023 Osumare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

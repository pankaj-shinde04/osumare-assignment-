const services = [
  {
    title: "Automotive SEO",
    description:
      "Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <rect x="4" y="12" width="4" height="8" rx="1" fill="currentColor" />
        <rect x="10" y="6" width="4" height="14" rx="1" fill="currentColor" />
        <rect x="16" y="10" width="4" height="10" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "PPC Precision",
    description:
      "Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M5.5 3.5L18.5 11.5L12.5 13.5L10.5 19.5L5.5 3.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    title: "Social Acceleration",
    description:
      "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <circle cx="13" cy="8" r="3.5" fill="currentColor" />
        <circle cx="7" cy="14.5" r="2.2" fill="currentColor" />
        <circle cx="15.5" cy="16.5" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Content Excellence",
    description:
      "Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M6 4.5A2.5 2.5 0 0 1 8.5 2H18v18H8.5A2.5 2.5 0 0 0 6 22V4.5Z"
          fill="currentColor"
        />
        <path
          d="M10 7h5M10 11h5M10 15h3"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Web Design",
    description:
      "Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="15" rx="2.5" fill="currentColor" />
        <path d="M3 8.5h18" stroke="#FFFFFF" strokeWidth="1.8" />
        <path
          d="M7 12.5h5M7 15.5h8"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Data-Driven Insights",
    description:
      "Leverage data to refine your strategies, making informed decisions that drive revenue growth.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" fill="currentColor" />
        <path
          d="M7.5 14.5L10.5 11.5L13 13.5L16.5 9.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "End-to-End Solutions",
    description:
      "From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M12 3a6.5 6.5 0 0 0-6.5 6.5c0 2.3 1.2 4.3 3 5.5V19a1.5 1.5 0 0 0 1.5 1.5h4a1.5 1.5 0 0 0 1.5-1.5v-1.2l1.6-.4a1 1 0 0 0 .7-1.2l-.3-1.4A6.5 6.5 0 0 0 12 3Z"
          fill="currentColor"
        />
        <circle cx="12" cy="9.5" r="1.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    title: "Video marketing",
    description:
      "Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor" />
        <path
          d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F9F9F9] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          <h2
            id="services-heading"
            className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            Our Service Offerings
          </h2>
          <p className="mt-3 text-base leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Strategies that Drive Property Market Excellence
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col items-center rounded-lg bg-white px-5 py-8 text-center shadow-[0_-3px_18px_rgba(0,0,0,0.03),0_10px_24px_rgba(0,0,0,0.04)] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#F5F5F5]">
                {service.icon}
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-[#000C1A]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.5] text-[#333333]">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-16">
          <a
            href="#contact"
            className="font-heading inline-flex h-12 w-52 items-center justify-center rounded-full bg-[#0078FF] text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0066DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:h-[60px] sm:w-[233px] sm:text-lg"
          >
            Get started
          </a>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

import digitalLandscapeImg from "../assets/digital-landscape.png";

const insights = [
  {
    title: "Market Trends Analysis",
    description: "Predictive insights to guide real estate strategies.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M11 3L12.7 8.3L18 10L12.7 11.7L11 17L9.3 11.7L4 10L9.3 8.3L11 3Z"
          fill="currentColor"
        />
        <path
          d="M18 14L18.9 16.6L21.5 17.5L18.9 18.4L18 21L17.1 18.4L14.5 17.5L17.1 16.6L18 14Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    title: "Targeted Buyer Persona",
    description: "Understand and connect with your ideal property buyers.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M13 2L5 13H12L11 22L19 11H12L13 2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    title: "Competitor Insights",
    description: "Stand out in the property market with informed strategies.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M12 2.5L4.5 5.8V11.5C4.5 16.3 7.7 20.6 12 21.8C16.3 20.6 19.5 16.3 19.5 11.5V5.8L12 2.5Z"
          fill="currentColor"
        />
        <path
          d="M9 12L11 14L15 10"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Visual Content Appeal",
    description:
      "Captivate buyers with appealing visuals and immersive experiences.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-[#0078FF]"
        aria-hidden="true"
      >
        <path
          d="M7 3H15L19 7V20C19 20.55 18.55 21 18 21H7C6.45 21 6 20.55 6 20V4C6 3.45 6.45 3 7 3Z"
          fill="currentColor"
        />
        <circle cx="12" cy="13" r="2.6" stroke="#FFFFFF" strokeWidth="1.6" />
        <path
          d="M14 15L16 17"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function LandscapeSection() {
  return (
    <section
      id="digital-landscape"
      aria-labelledby="landscape-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[900px] text-center">
          <h2
            id="landscape-heading"
            className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            Navigating Real Estate&apos;s Digital Landscape
          </h2>
          <p className="mt-3 text-base leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Insights for Real Estate Marketing Advantage
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-8 sm:mt-14 lg:mt-16 lg:flex-row lg:items-center lg:gap-0">
          <div className="relative z-10 w-full space-y-4 lg:w-[48%] lg:-mr-16">
            {insights.map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-[#EFEFEF] bg-white p-4 shadow-[0_6px_22px_rgba(0,0,0,0.04)] sm:items-center sm:gap-5 sm:p-7"
              >
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#F5F5F5]">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-heading text-lg leading-snug font-semibold text-[#000C1A] sm:text-xl lg:text-[24px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#333333] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex w-full justify-center lg:w-[60%]">
            <img
              src={digitalLandscapeImg}
              alt="Illustration of a real estate marketing expert standing beside a board reading We Are Expert"
              width={1024}
              height={950}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[680px] object-contain lg:max-w-[793px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandscapeSection;

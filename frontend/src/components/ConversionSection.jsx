import conversionHouseImg from "../assets/conversion-house.png";
import conversionCloudImg from "../assets/conversion-cloud.png";

function ConversionSection() {
  return (
    <section
      id="conversions"
      aria-labelledby="conversions-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          <h2
            id="conversions-heading"
            className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            Driving Property Inquiries to Conversions
          </h2>
          <p className="mt-3 text-base leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Streamlined Strategies for Real Estate Success
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-12 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-5 lg:justify-start">
            <div className="relative w-full max-w-[460px] pt-2 pb-10 sm:pt-4 sm:pb-14">
              <img
                src={conversionCloudImg}
                alt=""
                width={602}
                height={152}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="mb-2 ml-6 h-auto w-36 object-contain sm:ml-8 sm:w-44"
              />

              <div className="relative py-8 sm:py-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-14 left-3 rounded-3xl border-[1.5px] border-dashed border-[#5C6672]/75 sm:right-16 sm:left-4"
                />

                <img
                  src={conversionHouseImg}
                  alt="Illustration of a house with a blue roof and garage door"
                  width={784}
                  height={404}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-auto w-[84%] max-w-[380px] object-contain"
                />

                <svg
                  viewBox="0 0 130 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1 -bottom-9 z-20 h-36 w-auto sm:right-1 sm:-bottom-12 sm:h-52"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M65 8C34.6243 8 10 32.6243 10 63C10 93.3757 34.6243 118 65 118C95.3757 118 120 93.3757 120 63C120 32.6243 95.3757 8 65 8ZM65 20C41.2518 20 22 39.2518 22 63C22 86.7482 41.2518 106 65 106C88.7482 106 108 86.7482 108 63C108 39.2518 88.7482 20 65 20Z"
                    fill="white"
                  />
                  <circle
                    cx="65"
                    cy="63"
                    r="55"
                    stroke="#263238"
                    strokeWidth="2"
                  />
                  <circle
                    cx="65"
                    cy="63"
                    r="43"
                    stroke="#263238"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="57"
                    y="118"
                    width="16"
                    height="24"
                    fill="#7DB4FA"
                    stroke="#263238"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="52"
                    y="142"
                    width="26"
                    height="72"
                    rx="7"
                    fill="#263238"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <h3 className="font-heading text-xl leading-[1.35] font-bold text-[#000C1A] sm:text-2xl lg:text-[32px]">
              Optimized Path to Property Purchase
            </h3>

            <p className="mt-4 max-w-[680px] text-base leading-[1.55] text-[#333333] sm:text-lg lg:text-[22px]">
              In the dynamic realm of real estate, the journey from a property
              inquiry to a successful conversion demands a well-crafted
              approach. At Osumare, we specialize in guiding potential buyers
              through this journey seamlessly, maximizing
              inquiries-turned-conversions with expert strategies.
            </p>

            <a
              href="#contact"
              className="font-heading mt-8 inline-flex h-12 w-52 items-center justify-center rounded-full bg-[#0078FF] text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0066DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:h-[60px] sm:w-[233px] sm:text-lg"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConversionSection;

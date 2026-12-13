import digitalMasteryImg from "../assets/digital-mastery.png";

function DigitalMasterySection() {
  return (
    <section
      id="digital-mastery"
      aria-labelledby="digital-mastery-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <h2
          id="digital-mastery-heading"
          className="font-heading text-center text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
        >
          Real Estate-Focused Digital Mastery
        </h2>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-5 lg:justify-start">
            <img
              src={digitalMasteryImg}
              alt="Illustration of a marketer pushing a rising blue growth arrow upward"
              width={1015}
              height={684}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[480px] object-contain lg:max-w-[507px]"
            />
          </div>

          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <h3 className="font-heading max-w-[640px] text-xl leading-[1.35] font-bold text-[#000C1A] sm:text-2xl lg:text-[32px]">
              Unlock the Potential of Digital Real Estate Excellence
            </h3>

            <p className="mt-4 max-w-[680px] text-base leading-[1.55] text-[#333333] sm:text-lg lg:text-[22px]">
              At Osumare, we understand that the real estate landscape demands a
              digital presence that aligns with the intricacies of property
              marketing. Our range of specialized services is meticulously
              designed to catapult your brand&apos;s success in the
              ever-evolving digital property market.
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

export default DigitalMasterySection;

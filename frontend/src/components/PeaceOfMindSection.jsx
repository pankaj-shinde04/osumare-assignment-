import peaceGlowLeft from "../assets/peace-glow-left.png";
import peaceGlowRight from "../assets/peace-glow-right.png";

function PeaceOfMindSection() {
  return (
    <section
      id="peace-of-mind"
      aria-labelledby="peace-of-mind-heading"
      className="relative overflow-hidden bg-white py-14 sm:py-28 lg:py-36"
    >
      <img
        src={peaceGlowLeft}
        alt=""
        width={610}
        height={1024}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-[55%] max-w-[610px] object-cover object-left sm:w-[45%]"
      />

      <img
        src={peaceGlowRight}
        alt=""
        width={651}
        height={1024}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[55%] max-w-[651px] object-cover object-right sm:w-[45%]"
      />

      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center px-4 text-center sm:px-8">
        <h2
          id="peace-of-mind-heading"
          className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
        >
          Your Peace of Mind
        </h2>

        <p className="mt-4 text-base leading-[1.55] text-[#333333] sm:text-xl lg:text-[24px]">
          Through our conversion-focused strategies, we ensure that property
          seekers are not just visitors, but engaged prospects ready to make
          their next move in the real estate market
        </p>

        <a
          href="#contact"
          className="font-heading mt-8 inline-flex h-12 w-52 items-center justify-center rounded-full bg-[#0078FF] text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0066DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:mt-10 sm:h-[60px] sm:w-[233px] sm:text-lg"
        >
          Get started
        </a>
      </div>
    </section>
  );
}

export default PeaceOfMindSection;

import testimonialPersonImg from "../assets/testimonial-person.png";
import playIconImg from "../assets/play-icon.png";
import peaceGlowLeft from "../assets/peace-glow-left.png";
import peaceGlowRight from "../assets/peace-glow-right.png";

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#F9F9F9] py-12 sm:py-20 lg:py-24"
    >
      <img
        src={peaceGlowLeft}
        alt=""
        width={610}
        height={1024}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-[55%] max-w-[610px] object-cover object-left opacity-80 sm:w-[45%]"
      />

      <img
        src={peaceGlowRight}
        alt=""
        width={651}
        height={1024}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[55%] max-w-[651px] object-cover object-right opacity-80 sm:w-[45%]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          <h2
            id="testimonials-heading"
            className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            What Our Pharma Partners Say
          </h2>
          <p className="mt-3 text-base leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Driving Transformations, One Brand at a Time
          </p>
        </div>

        <article className="mx-auto mt-8 max-w-[1117px] rounded-2xl bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.06)] sm:mt-14 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="relative overflow-hidden rounded-2xl lg:col-span-6">
              <img
                src={testimonialPersonImg}
                alt="Tabish khan video testimonial"
                width={1024}
                height={791}
                loading="lazy"
                decoding="async"
                className="aspect-[1024/791] w-full object-cover"
              />
              <button
                type="button"
                aria-label="Play testimonial video from Tabish khan"
                className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0078FF] sm:h-20 sm:w-20"
              >
                <img
                  src={playIconImg}
                  alt=""
                  width={167}
                  height={167}
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </button>
            </div>

            <div className="flex flex-col lg:col-span-6">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <img
                    src={testimonialPersonImg}
                    alt="Tabish khan portrait"
                    width={1024}
                    height={791}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-full object-cover object-top sm:h-20 sm:w-20"
                  />
                  <h3 className="font-heading text-base font-bold text-[#000C1A] sm:text-lg">
                    Tabish khan
                  </h3>
                </div>

                <svg
                  viewBox="0 0 62 46"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-7 w-auto shrink-0 text-[#0078FF] sm:h-11"
                >
                  <path
                    d="M25.6 4.2C25.6 1.88 23.72 0 21.4 0H4.2C1.88 0 0 1.88 0 4.2V21.4C0 23.72 1.88 25.6 4.2 25.6H15.2C14.7 32.8 10.6 38.2 3.2 41.2C1.8 41.8 1.2 43.4 2 44.7C2.6 45.7 3.9 46.1 5 45.7C17.4 41.4 25.6 31.2 25.6 17.5V4.2ZM62 4.2C62 1.88 60.12 0 57.8 0H40.6C38.28 0 36.4 1.88 36.4 4.2V21.4C36.4 23.72 38.28 25.6 40.6 25.6H51.6C51.1 32.8 47 38.2 39.6 41.2C38.2 41.8 37.6 43.4 38.4 44.7C39 45.7 40.3 46.1 41.4 45.7C53.8 41.4 62 31.2 62 17.5V4.2Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <blockquote className="mt-6 text-base leading-[1.6] text-[#000C1A] sm:text-xl lg:text-[22px]">
                Osumare&apos;s expertise in pharma marketing is unparalleled.
                Their strategies helped us navigate complex regulations while
                driving remarkable growth.
              </blockquote>
            </div>
          </div>
        </article>

        <div className="mt-8 flex items-center justify-center gap-6 sm:mt-10 sm:gap-8">
          <button
            type="button"
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0078FF] bg-white text-[#0078FF] transition-colors duration-200 hover:bg-[#0078FF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:h-14 sm:w-14"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M19 12H5M5 12L11 6M5 12L11 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0078FF] bg-white text-[#0078FF] transition-colors duration-200 hover:bg-[#0078FF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:h-14 sm:w-14"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;

import peaceGlowLeft from "../assets/peace-glow-left.png";
import peaceGlowRight from "../assets/peace-glow-right.png";

function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-white py-12 sm:py-20 lg:py-24"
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

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          <h2
            id="contact-heading"
            className="font-heading text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            Connect with Our Digital Marketing Experts
          </h2>
          <p className="mt-3 text-base leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            <br className="hidden sm:inline" /> Let&apos;s Elevate Your Online
            Presence Together
          </p>
        </div>

        <form className="mx-auto mt-8 max-w-[904px] rounded-2xl bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.07)] sm:mt-14 sm:p-10 lg:px-14 lg:py-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#000C1A] sm:text-base"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded border border-[#C7C7C7] bg-[#FCFCFC] px-3.5 py-2.5 text-sm text-[#000C1A] placeholder:text-[#A9B1B8] focus:border-[#0078FF] focus:outline-none sm:text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold text-[#000C1A] sm:text-base"
                >
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your Number"
                  className="w-full rounded border border-[#C7C7C7] bg-[#FCFCFC] px-3.5 py-2.5 text-sm text-[#000C1A] placeholder:text-[#A9B1B8] focus:border-[#0078FF] focus:outline-none sm:text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#000C1A] sm:text-base"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your Total No of Vehicles:"
                  className="w-full rounded border border-[#C7C7C7] bg-[#FCFCFC] px-3.5 py-2.5 text-sm text-[#000C1A] placeholder:text-[#A9B1B8] focus:border-[#0078FF] focus:outline-none sm:text-base"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-[#000C1A] sm:text-base"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Enter your Message."
                className="min-h-[160px] w-full flex-1 resize-none rounded border border-[#C7C7C7] bg-[#FCFCFC] px-3.5 py-2.5 text-sm text-[#000C1A] placeholder:text-[#A9B1B8] focus:border-[#0078FF] focus:outline-none sm:text-base"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="font-heading inline-flex h-12 w-full max-w-[320px] items-center justify-center rounded-full bg-[#0078FF] text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0066DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:h-[56px] sm:max-w-[408px] sm:text-lg"
            >
              Get started
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;

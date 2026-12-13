import effectiveCtasImg from "../assets/effective-ctas.png";
import conversionLandingPagesImg from "../assets/conversion-landing-pages.png";
import trustSocialProofImg from "../assets/trust-social-proof.png";
import mobileFirstSuccessImg from "../assets/mobile-first-success.png";

const expertiseItems = [
  {
    title: "Effective CTAs",
    description:
      "See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.",
    image: effectiveCtasImg,
    alt: "Isometric blue button icon representing effective calls to action",
  },
  {
    title: "Conversion-Optimized Landing Pages",
    description:
      "Explore a case study where our landing page optimization increased property lead conversion rates by 30%",
    image: conversionLandingPagesImg,
    alt: "Web page layout with dollar icon and cursor representing landing page conversions",
  },
  {
    title: "Trust Building with Social Proof",
    description:
      "Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project",
    image: trustSocialProofImg,
    alt: "Hand holding a cube icon representing trust and credibility",
  },
  {
    title: "Mobile-First Success:",
    description:
      "Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.",
    image: mobileFirstSuccessImg,
    alt: "Gold star medal with blue ribbon representing mobile-first success",
  },
];

function ExpertiseActionSection() {
  return (
    <section
      id="expertise-in-action"
      aria-labelledby="expertise-action-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <h2
          id="expertise-action-heading"
          className="font-heading text-center text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
        >
          Our Expertise in Action
        </h2>

        <div className="mx-auto mt-12 grid max-w-[1160px] grid-cols-1 gap-x-10 gap-y-12 sm:mt-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
          {expertiseItems.map((item) => (
            <article
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#F5F5F5] sm:h-[176px] sm:w-[176px]">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={256}
                  height={256}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 object-contain sm:h-28 sm:w-28"
                />
              </div>
              <h3 className="font-heading mt-6 text-lg font-bold text-[#000C1A] sm:text-xl lg:text-[22px]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[500px] text-sm leading-[1.55] text-[#333333] sm:text-base lg:text-[18px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExpertiseActionSection;

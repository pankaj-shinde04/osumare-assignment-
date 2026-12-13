import ctaOptimizationImg from "../assets/cta-optimization.png";
import landingPageEfficiencyImg from "../assets/landing-page-efficiency.png";
import socialProofImg from "../assets/social-proof.png";
import mobileExperienceImg from "../assets/mobile-experience.png";

const conversionFeatures = [
  {
    title: "Call-to-Action Optimization",
    description:
      "Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.",
    image: ctaOptimizationImg,
    alt: "Hand clicking a call-to-action button icon",
  },
  {
    title: "Landing Page Efficiency",
    description:
      "Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.",
    image: landingPageEfficiencyImg,
    alt: "Landing page layout illustration",
  },
  {
    title: "Social Proof Utilization",
    description:
      "Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action",
    image: socialProofImg,
    alt: "Hands supporting a blue cube representing trust",
  },
  {
    title: "Mobile-Friendly Experience",
    description:
      "With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.",
    image: mobileExperienceImg,
    alt: "Person interacting with a curved mobile interface",
  },
];

function ConversionFeaturesSection() {
  return (
    <section
      id="conversion-features"
      aria-labelledby="conversion-features-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <h2
          id="conversion-features-heading"
          className="font-heading text-center text-2xl leading-[1.4] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
        >
          Driving Property Inquiries to Conversions
        </h2>

        <div className="mx-auto mt-12 grid max-w-[1160px] grid-cols-1 gap-x-10 gap-y-12 sm:mt-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
          {conversionFeatures.map((item) => (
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

export default ConversionFeaturesSection;

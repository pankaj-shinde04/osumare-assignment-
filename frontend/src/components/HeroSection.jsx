import heroIllustration from "../assets/hero-illustration.png";
import heroGlow from "../assets/hero-glow.png";

function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white pt-24 pb-10 sm:pt-36 sm:pb-16 md:pt-44 lg:pt-[204px] lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[132px] overflow-hidden sm:bottom-[215px] md:bottom-[254px] lg:bottom-[295px]"
      >
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 12, 26, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 12, 26, 0.03) 1px, transparent 1px)",
            backgroundSize: "340px 260px",
          }}
        />

        <img
          src={heroGlow}
          alt=""
          width={838}
          height={1024}
          loading="eager"
          decoding="async"
          className="absolute top-0 right-0 h-full w-[65%] max-w-[838px] object-cover object-right opacity-95 sm:w-[58%]"
        />

        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-x-0 bottom-3 h-[210px] w-full opacity-[0.045] sm:h-[260px] lg:h-[300px]"
        >
          <defs>
            <linearGradient id="skylineFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#000C1A" stopOpacity="0" />
              <stop offset="45%" stopColor="#000C1A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#000C1A" stopOpacity="1" />
            </linearGradient>
          </defs>
          <g fill="url(#skylineFade)">
            <rect x="0" y="130" width="58" height="150" />
            <rect x="68" y="95" width="74" height="185" />
            <rect x="152" y="145" width="56" height="135" />
            <rect x="218" y="80" width="84" height="200" />
            <rect x="312" y="115" width="66" height="165" />
            <rect x="388" y="65" width="90" height="215" />
            <rect x="488" y="125" width="68" height="155" />
            <rect x="566" y="75" width="92" height="205" />
            <rect x="668" y="110" width="74" height="170" />
            <rect x="752" y="60" width="88" height="220" />
            <rect x="850" y="120" width="72" height="160" />
            <rect x="932" y="85" width="86" height="195" />
            <rect x="1028" y="135" width="64" height="145" />
            <rect x="1102" y="70" width="94" height="210" />
            <rect x="1206" y="110" width="70" height="170" />
            <rect x="1286" y="85" width="82" height="195" />
            <rect x="1378" y="125" width="62" height="155" />
          </g>
        </svg>

        <div className="absolute inset-x-0 bottom-0 h-3 bg-[#EFF2F6] sm:h-3.5" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center px-4 text-center sm:px-8">
        <h1
          id="hero-heading"
          className="font-heading max-w-[900px] text-[28px] leading-[1.35] font-medium tracking-[-0.01em] text-[#000C1A] sm:text-[40px] lg:text-[48px]"
        >
          Elevate{" "}
          <span className="font-bold text-[#0078FF]">Real Estate Success</span>{" "}
          with{" "}
          <br className="hidden sm:inline" />
          Osumare&apos;s Digital Expertise
        </h1>

        <p className="mt-4 max-w-[760px] text-base leading-[1.5] font-normal text-[#333333] sm:text-xl lg:text-[24px]">
          Tailored Solutions for Thriving in the Digital Real Estate Landscape
        </p>

        <a
          href="#contact"
          className="font-heading mt-8 inline-flex h-12 w-full max-w-[300px] items-center justify-center rounded-full bg-[#0078FF] text-lg font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#0066DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1A] sm:mt-9 sm:h-[56px] sm:max-w-[408px] sm:text-[22px]"
        >
          Get started
        </a>

        <div className="mt-10 w-full max-w-[796px] sm:mt-14">
          <img
            src={heroIllustration}
            alt="Real estate marketing illustration showing a house and a sign reading We Need Marketing"
            width={1024}
            height={692}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="mx-auto h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

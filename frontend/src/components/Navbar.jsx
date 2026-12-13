import logoImg from "../assets/logo.png";

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/64 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-20 sm:px-8 md:h-[108px] lg:px-20"
      >
        <a
          href="#hero"
          aria-label="Osumare Home"
          className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0078FF]"
        >
          <img
            src={logoImg}
            alt="Osumare - Converge, Collaborate & Change"
            width={344}
            height={200}
            loading="eager"
            decoding="async"
            className="h-12 w-auto object-contain sm:h-16 md:h-[100px]"
          />
        </a>

        <a
          href="#contact"
          className="font-heading inline-flex h-9 w-28 items-center justify-center rounded-full border border-[#000C1A] text-xs font-bold text-[#000C1A] transition-colors duration-200 hover:bg-[#000C1A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0078FF] sm:h-11 sm:w-44 sm:text-base md:w-[216px]"
        >
          Contact us
        </a>
      </nav>
    </header>
  );
}

export default Navbar;

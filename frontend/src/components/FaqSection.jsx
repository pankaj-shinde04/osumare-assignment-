import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "1. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
  {
    id: 2,
    question: "2. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
  {
    id: 3,
    question: "3. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
];

function FaqSection() {
  const [openId, setOpenId] = useState(3);

  function handleToggle(id) {
    setOpenId((prevId) => (prevId === id ? null : id));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F9F9F9] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[900px] text-center">
          <h2
            id="faq-heading"
            className="font-heading text-2xl leading-[1.35] font-bold text-[#000C1A] sm:text-[28px] lg:text-[32px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm leading-[1.5] text-[#333333] sm:text-xl lg:text-[24px]">
            Pinpoint your audience with precision, ensuring your marketing
            efforts reach those most likely to engage with your brand.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[800px] overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:mt-14">
          {faqs.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="border-b border-[#F2F2F2] last:border-b-0"
              >
                <button
                  type="button"
                  id={`faq-question-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => handleToggle(item.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#000C1A] sm:px-10 sm:py-5 ${isOpen
                      ? "bg-[#0078FF] text-white shadow-[0_6px_16px_rgba(0,120,255,0.28)]"
                      : "bg-white text-[#000C1A] hover:bg-[#F7FAFF]"
                    }`}
                >
                  <span className="font-heading text-sm font-semibold sm:text-lg">
                    {item.question}
                  </span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : "text-[#000C1A]"
                      }`}
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className="bg-white px-4 py-5 sm:px-10 sm:py-8"
                  >
                    <p className="text-sm leading-[1.6] text-[#706F7B] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;

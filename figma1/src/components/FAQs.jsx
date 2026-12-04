import { useState } from "react";

const questions = [
  {
    question: "What is Hotbook?",
    answer:
      "Hotbook is a hotel booking platform concept with customer, vendor, and administration modules. It helps manage hotel bookings and connected operations.",
  },
  {
    question: "Which platforms are included in Hotbook?",
    answer:
      "Hotbook includes Vendor Web, Customer App, Vendor Admin, and Customer Admin.",
  },
  {
    question: "Can vendors manage their hotel bookings?",
    answer:
      "Yes. Vendors can manage their properties, room availability, pricing, and reservations through the Vendor Web platform.",
  },
  {
    question: "Can the platform be customized for my business?",
    answer:
      "The platform can be configured around your business requirements and hotel booking operations.",
  },
  {
    question: "How can I get a demo of Hotbook?",
    answer:
      "You can request a demo through the Get a Demo button or contact our team for more information.",
  },
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="faqs"
      className="mx-auto mb-[60px] flex min-h-[532px] w-full max-w-[1440px] justify-center bg-[#FFF4F6] px-5 py-[22px]"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <div className="flex h-[488px] w-full max-w-[1198px] items-start gap-[58px] max-md:h-auto max-md:flex-col max-md:gap-8">

        {/* LEFT COLUMN */}
        <div className="flex w-[393px] shrink-0 flex-col gap-[12px] max-md:w-full">
          <h2 className="h-[126px] w-[333px] text-[32px] font-bold leading-[42px] text-[#222222] max-md:text-[26px] max-md:leading-[34px]">
            Everything You
            <br />
            Need to Know About
            <span className="block text-[#DC1F45]">Hotbook</span>
          </h2>

          <p className="h-[48px] w-[393px] text-[13px] leading-[20px] text-[#777777] max-md:w-full">
            Find answers to common questions about our hotel booking platform
            and its features.
          </p>
        </div>

        {/* RIGHT COLUMN - FAQ ACCORDION */}
        <div className="h-[444px] w-[747px] shrink-0 space-y-[8px] max-md:h-auto max-md:w-full">
          {questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-white" : "bg-transparent"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="flex min-h-[60px] w-full items-center gap-4 px-[20px] py-[15px] text-left"
                >
                  <span className="text-[12px] font-semibold text-[#DC1F45]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 text-[14px] font-semibold text-[#222222]">
                    {item.question}
                  </span>

                  <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center text-[22px] font-normal leading-none text-black">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="pb-[18px] pl-[54px] pr-[45px] text-[12px] leading-[20px] text-[#777777]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
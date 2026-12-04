import setupyourplatform from "../assets/setupyourplatform.png";
import connecthotelvendor from "../assets/connecthotelvendor.png";
import managebooking from "../assets/managebooking.png";
import line from "../assets/line.png";

export default function ThreeSteps() {
  const steps = [
    {
      title: "Set Up Your Platform",
      description:
        "Set up your hotel booking platform and configure your business requirements.",
      image: setupyourplatform,
    },
    {
      title: "Connect Hotel Vendors",
      description:
        "Connect hotel vendors and manage their properties, rooms, and availability.",
      image: connecthotelvendor,
    },
    {
      title: "Manage Bookings",
      description:
        "Manage reservations, customers, and your hotel booking operations.",
      image: managebooking,
    },
  ];

  return (
    <section
      id="three-steps"
      className="relative mx-auto mt-[60px] mb-[100px] min-h-[373px] h-auto w-[1199px] max-w-full px-0 pt-5 pb-[100px] max-md:px-5"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-[38px] font-bold leading-[44px] text-[#1E1E1E] max-md:px-4 max-md:text-[28px] max-md:leading-[35px]">
          Launch Your Hotel Booking Platform in{" "}
          <span className="text-[#DC1F45]">Three Steps</span>
        </h2>

        <p className="mt-3 text-[14px] leading-[22px] text-[#777777]">
          Get started with a simple process to launch and manage your hotel
          booking business.
        </p>
      </div>

      {/* First connecting line - unchanged */}
      <img
        src={line}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[203px] top-[211.75px] z-0 hidden h-[56.02px] w-[270.51px] object-fill md:block"
      />

      {/* Second connecting line - unchanged */}
      <img
        src={line}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[697.49px] top-[216.75px] z-0 hidden h-[56.02px] w-[270.51px] object-fill md:block"
      />

      {/* Three Steps */}
      <div className="relative z-10 mt-[58px] grid grid-cols-3 gap-[32px] max-md:mt-10 max-md:grid-cols-1 max-md:gap-10">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex flex-col items-center text-center"
          >
            {/* Images */}
            <div
              className={`flex h-[140px] w-full items-center justify-center ${
                index === 0
                  ? "md:-translate-x-6"
                  : index === 2
                    ? "md:translate-x-6"
                    : ""
              }`}
            >
              {index === 1 ? (
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-[140px] w-[190px] object-contain"
                />
              ) : (
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-[116px] w-[141px] object-contain"
                />
              )}
            </div>

            {/* Title */}
            <h3 className="mt-[22px] text-[20px] font-bold leading-[26px] text-[#1E1E1E]">
              {step.title}
            </h3>

            {/* Description */}
            <p className="mt-[10px] max-w-[300px] text-[14px] leading-[22px] text-[#777777]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
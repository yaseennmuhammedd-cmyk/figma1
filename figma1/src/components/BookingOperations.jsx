import bg from "../assets/bg.png";
import operatorTextBg from "../assets/operatortextbg.png";

import simplifiedOp from "../assets/simplifiedop.png";
import connectedEco from "../assets/connectedeco.png";
import betterVisibility from "../assets/bettervisibility.png";
import roomGrow from "../assets/roomgroe.png";

const features = [
  {
    title: "Simplified Operations",
    description:
      "Keep booking activities and property information organized in one place.",
    icon: simplifiedOp,
    side: "left",
    iconBottom: true,
  },
  {
    title: "Connected Ecosystem",
    description:
      "Connect customers, vendors, and administrators across four platform modules.",
    icon: connectedEco,
    side: "right",
    iconBottom: false,
  },
  {
    title: "Better Visibility",
    description:
      "Access booking information and operational insights through available dashboards.",
    icon: betterVisibility,
    side: "left",
    iconBottom: true,
  },
  {
    title: "Room to Grow",
    description:
      "Build your booking business with a platform designed around connected operations.",
    icon: roomGrow,
    side: "right",
    iconBottom: false,
  },
];

function FeatureCard({ item }) {
  return (
    <div className="relative min-h-[182px] w-full">
      {/* CARD BORDER */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 588 182"
        preserveAspectRatio="none"
      >
        {item.side === "left" ? (
          <path
            d="M20 1 H587 V181 H1 V20 Z"
            fill="none"
            stroke="#FF4968"
            strokeWidth="1"
          />
        ) : (
          <path
            d="M1 1 H568 L587 20 V181 H1 Z"
            fill="none"
            stroke="#FF4968"
            strokeWidth="1"
          />
        )}
      </svg>

      {/* LEFT ACCENT */}
      <div className="absolute left-0 top-[28px] h-[42px] w-[4px] bg-[#E91E43]" />

      {/* CARD CONTENT */}
      <div className="relative flex min-h-[182px] flex-col items-start px-[42px] py-[27px] max-md:px-7 max-md:py-6 max-sm:px-6 max-sm:py-5">
        {!item.iconBottom && (
          <img
            src={item.icon}
            alt=""
            className="mb-[5px] h-[32px] w-[32px] object-contain max-sm:h-[28px] max-sm:w-[28px]"
          />
        )}

        <h3 className="text-[16px] font-bold leading-[20px] text-[#222222] max-md:text-[15px] max-md:leading-[20px] max-sm:text-[14px]">
          {item.title}
        </h3>

        <p className="mt-[5px] max-w-[450px] text-[12px] leading-[16px] text-[#777777] max-md:text-[12px] max-md:leading-[18px] max-sm:text-[11px] max-sm:leading-[16px]">
          {item.description}
        </p>

        {item.iconBottom && (
          <img
            src={item.icon}
            alt=""
            className="mt-[7px] h-[32px] w-[32px] object-contain max-sm:h-[28px] max-sm:w-[28px]"
          />
        )}
      </div>
    </div>
  );
}

export default function BookingOperations() {
  return (
    <section className="relative mt-[60px] min-h-[844px] w-full overflow-hidden bg-white max-md:mt-10 max-md:min-h-0">

      {/* HOTEL BACKGROUND */}
      <div
        className="absolute left-0 top-0 h-[458px] w-full bg-cover bg-center bg-no-repeat max-lg:h-[420px] max-md:h-[380px] max-sm:h-[330px]"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      />

      {/* HEADING SECTION */}
      <div className="relative mx-auto h-[458px] w-full max-w-[1200px] max-lg:h-[440px] max-md:h-auto max-md:min-h-[380px] max-sm:min-h-[330px]">

        {/* HEADING BACKGROUND */}
        <img
          src={operatorTextBg}
          alt=""
          className="absolute left-0 top-[312px] z-[1] block h-auto w-full max-lg:top-[300px] max-md:top-auto max-md:bottom-0 max-md:h-[175px] max-md:object-fill max-sm:h-[190px]"
        />

        {/* HEADING AND DESCRIPTION */}
        <div className="absolute left-0 top-[312px] z-[2] flex h-[146px] w-full items-center justify-between gap-6 px-[30px] max-lg:top-[300px] max-lg:px-6 max-md:top-auto max-md:bottom-0 max-md:h-auto max-md:min-h-[175px] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-3 max-md:py-5 max-sm:min-h-[190px] max-sm:gap-2 max-sm:px-5 max-sm:py-4">

          {/* HEADING */}
          <h2 className="max-w-[650px] text-[36px] font-bold leading-[44px] text-[#222222] max-lg:text-[30px] max-lg:leading-[38px] max-md:max-w-full max-md:text-[27px] max-md:leading-[34px] max-sm:text-[22px] max-sm:leading-[28px]">
            Built to Make Hotel Booking
            <span className="block text-[#E91E43]">
              Operations Simpler
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="max-w-[440px] text-right text-[12px] leading-[17px] text-[#777777] max-lg:max-w-[380px] max-md:max-w-full max-md:text-left max-md:text-[12px] max-md:leading-[18px] max-sm:text-[11px] max-sm:leading-[16px]">
            Four powerful solutions working together to simplify hotel
            bookings, manage vendors, and deliver a seamless customer
            experience.
          </p>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="relative z-[2] mx-auto w-full max-w-[1200px] bg-white px-0 max-md:px-5 max-sm:px-4">
        <div className="grid grid-cols-1 gap-x-[20px] gap-y-[20px] md:grid-cols-2 max-md:gap-y-4">
          {features.map((item, index) => (
            <FeatureCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
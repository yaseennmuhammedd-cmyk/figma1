import bussinessoverview from "../assets/bussinessoverview.svg";

import smartbooking from "../assets/smartbooking.png";
import reports from "../assets/reports.png";
import room from "../assets/room.png";

import hotelbooking from "../assets/hotelbooking.png";
import bookingplatform from "../assets/bookingplatform.png";

import simplebook from "../assets/simplebook.png";
import bkngdetails from "../assets/bkngdetails.png";
import easyhotel from "../assets/easyhotel.png";

import vendoradmin from "../assets/vendoradmin1.png";
import customeradmin from "../assets/customeradmin1.png";

const fontStyle = {
  fontFamily: "'Manrope', sans-serif",
};

export default function BusinessOverview() {
  const highlights = [
    {
      icon: smartbooking,
      title: "Centralized Booking Management",
      description:
        "View and manage reservations, booking statuses, and guest details from one dashboard.",
    },
    {
      icon: reports,
      title: "Room Inventory at a Glance",
      description:
        "Keep room availability, rates, and property details organized.",
    },
    {
      icon: room,
      title: "Clear Business Overview",
      description:
        "Review booking activity and relevant business metrics in one place.",
    },
  ];

  const customerFeatures = [
    {
      icon: easyhotel,
      title: "Easy Hotel Discovery",
      description:
        "Help travelers find suitable stays and explore property details.",
    },
    {
      icon: simplebook,
      title: "Simple Booking Flow",
      description:
        "Make it easy to select dates, review available rooms, and complete reservations.",
    },
    {
      icon: bkngdetails,
      title: "Booking Details in One Place",
      description:
        "Let customers access their reservation information and booking status.",
    },
  ];

  const adminFeatures = [
    {
      icon: vendoradmin,
      title: "Vendor Admin",
      description:
        "Oversee vendor accounts, property listings, and partner activities.",
    },
    {
      icon: customeradmin,
      title: "Customer Admin",
      description:
        "Manage customer profiles, booking records, and support requests.",
    },
  ];

  return (
    <section
      id="solutions"
      style={fontStyle}
      className="mx-auto mt-[60px] min-h-[1729px] w-full max-w-[1201px] px-0 py-0 max-xl:px-5 max-md:mt-[40px]"
    >
      <div className="flex w-full flex-col gap-[32px]">

        {/* MAIN HEADING */}
        <div className="flex w-full flex-col items-center text-center">
          <h2
            style={fontStyle}
            className="w-full whitespace-nowrap text-center text-[38px] font-bold leading-[44px] tracking-[0] text-[#1E1E1E] max-md:whitespace-normal max-md:text-[27px] max-md:leading-[35px]"
          >
            Manage Your Entire Hotel Booking{" "}
            <span className="text-[#DC1F45]">
              Business in One Place
            </span>
          </h2>

          <p
            style={fontStyle}
            className="mt-3 max-w-[750px] text-[14px] font-normal leading-[22px] text-[#777777]"
          >
            From room availability to reservations, keep your hotel booking
            operations organized through one intuitive dashboard.
          </p>
        </div>

        {/* MAIN BUSINESS OVERVIEW IMAGE */}
        <div className="flex w-full items-center justify-center">
          <img
            src={bussinessoverview}
            alt="Business Overview Dashboard"
            className="h-auto w-full max-w-[1057px] object-contain"
          />
        </div>

        {/* THREE HIGHLIGHT CARDS */}
        <div className="grid w-full grid-cols-3 gap-[32px] max-md:grid-cols-1">
          {highlights.map((item, index) => (
            <div key={index} className="flex items-start gap-[10px]">
              <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center p-[7px]">
                <img
                  src={item.icon}
                  alt=""
                  className="h-[32px] w-[32px] object-contain"
                />
              </div>

              <div className="flex flex-col">
                <h3
                  style={fontStyle}
                  className="text-[20px] font-bold leading-[26px] tracking-[0] text-[#1E1E1E]"
                >
                  {item.title}
                </h3>

                <p
                  style={fontStyle}
                  className="mt-2 text-[16px] font-normal leading-[22px] tracking-[0] text-[#1E1E1EB2]"
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* TWO PINK PANELS */}
        <div className="grid w-full grid-cols-2 gap-[32px] max-md:grid-cols-1">

          {/* LEFT PANEL - HOTEL BOOKING */}
          <div className="flex min-h-[620px] flex-col overflow-hidden rounded-[20px] bg-[#FFF1F4] px-[28px] pt-[30px]">
            <div className="text-center">
              <h3
                style={fontStyle}
                className="text-[26px] font-bold leading-[34px] tracking-[0] text-[#1E1E1E] max-md:text-[21px]"
              >
                Make Every Hotel Booking
                <span className="block text-[#DC1F45]">
                  Simple and Seamless
                </span>
              </h3>

              <p
                style={fontStyle}
                className="mx-auto mt-3 max-w-[470px] text-[14px] font-normal leading-[22px] tracking-[0] text-[#777777]"
              >
                Give travelers an easy way to discover hotels, explore rooms,
                check availability, and book their next stay.
              </p>
            </div>

            {/* HOTEL BOOKING IMAGE */}
            <div className="mt-6 flex h-[280px] w-full items-center justify-center overflow-hidden">
              <img
                src={hotelbooking}
                alt="Hotel Booking Application"
                className="h-full w-full object-contain"
              />
            </div>

            {/* CUSTOMER FEATURES */}
            <div className="mt-6 flex flex-col gap-[22px] pb-8">
              {customerFeatures.map((item, index) => (
                <div key={index} className="flex items-start gap-[14px]">
                  <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center p-[7px]">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[32px] w-[32px] object-contain"
                    />
                  </div>

                  <div className="flex flex-col">
                    <h4
                      style={fontStyle}
                      className="text-[16px] font-bold leading-[22px] tracking-[0] text-[#1E1E1E]"
                    >
                      {item.title}
                    </h4>

                    <p
                      style={fontStyle}
                      className="mt-1 text-[13px] font-normal leading-[19px] tracking-[0] text-[#777777]"
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL - BOOKING PLATFORM */}
          <div className="flex min-h-[620px] flex-col overflow-hidden rounded-[20px] bg-[#FFF1F4] px-[28px] pt-[30px]">
            <div className="text-center">
              <h3
                style={fontStyle}
                className="text-[26px] font-bold leading-[34px] tracking-[0] text-[#1E1E1E] max-md:text-[21px]"
              >
                Stay in Control of Your
                <span className="block text-[#DC1F45]">
                  Entire Booking Platform
                </span>
              </h3>

              <p
                style={fontStyle}
                className="mx-auto mt-3 max-w-[470px] text-[14px] font-normal leading-[22px] tracking-[0] text-[#777777]"
              >
                Manage vendors, oversee customer activity, and monitor your
                hotel booking operations from one centralized dashboard.
              </p>
            </div>

            {/* BOOKING PLATFORM IMAGE */}
            <div className="mt-6 flex h-[280px] w-full items-center justify-end overflow-hidden">
              <img
                src={bookingplatform}
                alt="Booking Platform Dashboard"
                className="h-full w-full object-contain object-right"
              />
            </div>

            {/* ADMIN FEATURES */}
            <div className="mt-6 flex flex-col gap-[25px] pb-8">
              {adminFeatures.map((item, index) => (
                <div key={index} className="flex items-start gap-[14px]">
                  <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center p-[7px]">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[32px] w-[32px] object-contain"
                    />
                  </div>

                  <div className="flex flex-col">
                    <h4
                      style={fontStyle}
                      className="text-[16px] font-bold leading-[22px] tracking-[0] text-[#1E1E1E]"
                    >
                      {item.title}
                    </h4>

                    <p
                      style={fontStyle}
                      className="mt-1 text-[13px] font-normal leading-[19px] tracking-[0] text-[#777777]"
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import featuresImage from "../assets/features.png";

import smartbooking from "../assets/smartbooking.png";
import room from "../assets/room.png";
import vendor from "../assets/vendor.png";
import reports from "../assets/reports.png";
import payment from "../assets/payment.png";
import notification from "../assets/notification.png";

export default function Features() {
  const features = [
    {
      icon: smartbooking,
      title: "Smart Booking Management",
      description:
        "Manage reservations, booking statuses, cancellations, and guest details.",
    },
    {
      icon: room,
      title: "Room & Availability Management",
      description:
        "Keep room inventory, availability, and pricing organized.",
    },
    {
      icon: vendor,
      title: "Vendor & Customer Management",
      description:
        "Manage partner accounts, customer records, and platform activity.",
    },
    {
      icon: reports,
      title: "Reports & Analytics",
      description:
        "Monitor booking activity, revenue, and business performance.",
    },
    {
      icon: payment,
      title: "Payment Management",
      description:
        "Track transactions, payments, and refunds.",
    },
    {
      icon: notification,
      title: "Notifications & Updates",
      description:
        "Keep customers and vendors informed about booking activity.",
    },
  ];

  return (
    <section
      id="features"
      className="mx-auto mt-0 flex min-h-[733px] w-full max-w-[1440px] flex-col gap-[10px] bg-[#FFF4F6] px-[120px] py-[44px] max-lg:px-10 max-md:px-6"
    >
      <div className="grid w-full flex-1 grid-cols-2 items-center gap-[30px] max-lg:grid-cols-1">

        {/* LEFT CONTENT */}
        <div className="w-full">
          <h2 className="mb-10 text-[38px] font-semibold leading-[1.2] text-[#222222] max-md:text-[30px]">
            Everything You Need to
            <span className="block text-[#ED1745]">
              Manage Hotel Bookings
            </span>
          </h2>

          {/* FEATURES GRID */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 max-sm:grid-cols-1">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-start"
              >
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="mb-4 h-[42px] w-[42px] object-contain"
                />

                <h3 className="mb-2 text-[15px] font-semibold text-[#222222]">
                  {feature.title}
                </h3>

                <p className="max-w-[230px] text-[12px] leading-[19px] text-[#777777]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={featuresImage}
            alt="HotBook Platform Features"
            className="h-auto w-full max-w-[550px] object-contain"
          />
        </div>

      </div>
    </section>
 );
}
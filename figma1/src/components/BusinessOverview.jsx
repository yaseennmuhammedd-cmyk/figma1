import smartbooking from "../assets/smartbooking.png";
import room from "../assets/room.png";
import reports from "../assets/reports.png";
import bussinessoverview from "../assets/bussinessoverview.svg";

export default function BusinessOverview() {
  const cards = [
    {
      icon: smartbooking,
      title: "Centralized Booking Management",
      description:
        "View and manage reservations, booking statuses, and guest details from one dashboard.",
    },
    {
      icon: room,
      title: "Room Inventory at a Glance",
      description:
        "Keep room availability, rates, and property details organized.",
    },
    {
      icon: reports,
      title: "Clear Business Overview",
      description:
        "Review booking activity and relevant business metrics in one place.",
    },
  ];

  return (
    <section
      id="solutions"
      className="mx-auto flex w-full max-w-[1201px] flex-col items-center gap-[34px] px-5 py-16"
    >
      {/* Heading */}
      <h2 className="w-full max-w-[1027px] text-center font-[Manrope] text-[38px] font-bold leading-[44px] text-[#1E1E1E] max-md:text-[28px] max-md:leading-[36px]">
        Manage Your Entire Hotel Booking
        <span className="block text-[#DC1F45]">
          Business in One Place
        </span>
      </h2>

      {/* Main Image - Between Heading and Cards */}
      <div className="flex w-full max-w-[1057px] items-center justify-center">
        <img
          src={bussinessoverview}
          alt="Business Overview Dashboard"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Three Cards */}
      <div className="grid w-full max-w-[1057px] grid-cols-3 gap-8 max-md:grid-cols-1">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex min-h-[504px] flex-col items-start rounded-[20px] border border-[#EEEEEE] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            {/* Icon */}
            <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[#FFF0F3] p-[11px]">
              <img
                src={card.icon}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="mt-8 font-[Manrope] text-[20px] font-bold leading-[1] tracking-[0.01em] text-[#1E1E1E]">
              {card.title}
            </h3>

            {/* Description */}
            <p className="mt-4 font-[Manrope] text-[16px] font-normal leading-[22px] text-[#1E1E1EB2]">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
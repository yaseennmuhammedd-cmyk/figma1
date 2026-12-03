import introBanner from "../assets/introbanner.svg";

export default function IntroBanner() {
  return (
    <section
      className="relative z-20 mx-auto -mt-[105px] flex min-h-[208px] w-full max-w-[1200px] items-center justify-between gap-[10px] bg-contain bg-center bg-no-repeat px-[58px] py-[62px]"
      style={{
        backgroundImage: `url("${introBanner}")`,
      }}
    >
      {/* Left Heading */}
      <div className="w-1/2">
        <h2 className="text-[30px] font-semibold leading-[1.2] text-[#222222]">
          Everything You Need to Run
          <span className="block text-[#ED1745]">
            Your Hotel Booking Business
          </span>
        </h2>
      </div>

      {/* Right Description */}
      <div className="w-1/2">
        <p className="text-[14px] leading-[24px] text-[#555555]">
         Four powerful solutions working together to simplify hotel bookings, manage vendors, and deliver a seamless customer experience.
        </p>
      </div>
    </section>
  );
}
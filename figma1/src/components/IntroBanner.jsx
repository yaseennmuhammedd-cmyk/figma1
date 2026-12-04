import introBanner from "../assets/introbanner.svg";

export default function IntroBanner() {
  return (
    <section
      className="
        relative z-20 mx-auto
        -mt-[208px]
        flex min-h-[208px] w-full max-w-[1200px]
        items-center justify-between gap-[10px]
        bg-contain bg-center bg-no-repeat
        px-[58px] py-[62px]

        max-lg:-mt-[170px]
        max-lg:min-h-[190px]
        max-lg:px-10
        max-lg:py-10

        max-md:-mt-[120px]
        max-md:min-h-[180px]
        max-md:gap-5
        max-md:px-7
        max-md:py-8

        max-sm:-mt-[75px]
        max-sm:min-h-[230px]
        max-sm:flex-col
        max-sm:items-start
        max-sm:justify-center
        max-sm:gap-3
        max-sm:bg-cover
        max-sm:bg-center
        max-sm:px-6
        max-sm:py-8
      "
      style={{
        backgroundImage: `url("${introBanner}")`,
      }}
    >
      {/* LEFT HEADING */}
      <div className="w-1/2 max-sm:w-full">
        <h2
          className="
            text-[30px] font-semibold leading-[1.2] text-[#222222]
            max-lg:text-[27px]
            max-md:text-[24px]
            max-sm:text-[21px]
            max-sm:leading-[1.3]
          "
        >
          Everything You Need to Run
          <span className="block text-[#ED1745]">
            Your Hotel Booking Business
          </span>
        </h2>
      </div>

      {/* RIGHT DESCRIPTION */}
      <div className="w-1/2 max-sm:w-full">
        <p
          className="
            text-[14px] leading-[24px] text-[#555555]
            max-lg:text-[13px]
            max-lg:leading-[21px]
            max-md:text-[12px]
            max-md:leading-[19px]
            max-sm:text-[11px]
            max-sm:leading-[17px]
          "
        >
          Four powerful solutions working together to simplify hotel bookings,
          manage vendors, and deliver a seamless customer experience.
        </p>
      </div>
    </section>
  );
}
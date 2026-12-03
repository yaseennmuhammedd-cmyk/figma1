import vendorweb from "../assets/vendorweb.png";
import explorevendorweb from "../assets/explorevendorweb.png";

export default function VendorWeb() {
  return (
    <section
      id="platform"
      className="mx-auto grid h-[316px] w-full max-w-[1200px] grid-cols-2 items-center gap-8 bg-[#FFF3F5] px-10"
    >
      {/* Left Content */}
      <div className="flex flex-col items-start">
        <h2 className="text-[28px] font-bold text-[#252525]">
          Vendor Web
        </h2>

        <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-gray-600">
         Manage hotel listings, room availability, pricing, and reservations.
        </p>

        <a href="#vendor-web">
          <img
            src={explorevendorweb}
            alt="Explore Vendor Web"
            className="mt-5 h-auto w-[160px] object-contain transition hover:scale-105"
          />
        </a>
      </div>

      {/* Right Image */}
      <div className="flex h-full items-center justify-end">
        <img
          src={vendorweb}
          alt="Vendor Web Dashboard"
          className="max-h-[280px] w-full object-contain"
        />
      </div>
    </section>
  );
}
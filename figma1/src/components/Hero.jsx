import Navbar from "./Navbar";
import heroBg from "../assets/Group 33571.png";
import getademo from "../assets/getademo.png";
import exploreplatform from "../assets/exploreplatform.png";

export default function Hero() {
  return (
    <section
      className="relative mx-auto h-[976px] w-full max-w-[1440px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url("${heroBg}")`,
      }}
    >
      <Navbar />

      {/* Hero Content */}
      <div className="absolute left-1/2 top-[190px] flex w-full -translate-x-1/2 flex-col items-center px-5 text-center">
        <h1 className="text-[52px] font-normal leading-[1.15] text-[#222222] max-md:text-[34px]">
          Launch Your Own
          <span className="block font-bold text-[#ED1745]">
            Hotel Booking Platform
          </span>
        </h1>

        <p className="mt-5 max-w-[540px] text-[14px] leading-[22px] text-gray-600">
          Build and manage your hotel booking business with a connected
          customer app, vendor web portal, and powerful admin dashboards –
          all in one platform.
        </p>

        {/* Buttons */}
        <div className="mt-5 flex items-center justify-center gap-[10px]">
          <a href="#contact">
            <img
              src={getademo}
              alt="Get a Demo"
              className="h-[43px] w-[154.03px] object-contain"
            />
          </a>

          <a href="#platform">
            <img
              src={exploreplatform}
              alt="Explore Platform"
              className="h-[43px] w-[168.03px] object-contain"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
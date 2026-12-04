import ctaImage from "../assets/cta.png";
import ctaBg from "../assets/ctabg.png";
import demoButton from "../assets/ctademo.svg";
import contactButton from "../assets/ctacontact.svg";

export default function CTASection() {
  return (
    <section className="relative z-10 mx-auto mt-[40px] h-[284px] w-full max-w-[1200px] overflow-hidden max-md:mt-8 max-md:h-[420px]">

      {/* CTA BACKGROUND */}
      <img
        src={ctaBg}
        alt=""
        className="absolute inset-0 h-full w-full object-fill"
      />

      {/* HOTEL IMAGE */}
      <img
        src={ctaImage}
        alt="Hotel building"
        className="absolute bottom-0 left-[180px] z-[1] h-[270px] w-[520px] object-contain object-bottom max-md:left-1/2 max-md:h-[190px] max-md:w-[350px] max-md:-translate-x-1/2"
      />

      {/* LEFT HEADING */}
      <div className="absolute left-[46px] top-[55px] z-[2] max-w-[500px] max-md:left-6 max-md:top-7">
        <h2 className="font-['Nohemi'] text-[36.88px] leading-[43.33px] tracking-normal text-white max-md:text-[27px] max-md:leading-[34px]">

          {/* REGULAR - 400 */}
          <span className="block font-normal">
            Ready to
            <br />
            Launch Your
          </span>

          {/* MEDIUM - 500 */}
          <span className="block font-medium">
            Hotel Booking Platform?
          </span>

        </h2>
      </div>

      {/* RIGHT DESCRIPTION AND BUTTONS */}
      <div className="absolute right-[45px] top-[58px] z-[3] w-[420px] max-md:left-6 max-md:right-6 max-md:top-[205px] max-md:w-auto">

        {/* DESCRIPTION */}
        <p className="max-w-[400px] font-['Nohemi'] text-[13px] leading-[19px] text-white/80 max-md:text-[11px]">
          Build and manage your hotel booking business with a connected
          customer app, vendor web portal, and powerful admin dashboards –
          all in one platform.
        </p>

        {/* BUTTONS */}
        <div className="mt-[18px] flex items-center gap-[10px]">

          {/* GET A DEMO */}
          <a
            href="#demo"
            aria-label="Get a Demo"
            className="relative flex h-[44px] w-[156px] shrink-0 items-center"
          >
            <img
              src={demoButton}
              alt=""
              className="absolute inset-0 h-full w-full object-fill"
            />

            <span className="relative z-10 flex-1 pl-[16px] font-['Nohemi'] text-[12px] font-medium text-[#E71943]">
              Get a Demo
            </span>

            <span className="relative z-10 flex h-[25px] w-[32px] items-center justify-center border-l border-[#E71943]/25 text-[18px] leading-none text-[#E71943]">
              ›
            </span>
          </a>

          {/* CONTACT US */}
          <a
            href="#contact"
            aria-label="Contact Us"
            className="relative flex h-[44px] w-[170px] shrink-0 items-center"
          >
            <img
              src={contactButton}
              alt=""
              className="absolute inset-0 h-full w-full object-fill"
            />

            <span className="relative z-10 flex-1 pl-[16px] font-['Nohemi'] text-[12px] font-medium text-white">
              Contact Us
            </span>

            <span className="relative z-10 flex h-[25px] w-[32px] items-center justify-center border-l border-white/40 text-[18px] leading-none text-white">
              ›
            </span>
          </a>

        </div>
      </div>
    </section>
  );
}
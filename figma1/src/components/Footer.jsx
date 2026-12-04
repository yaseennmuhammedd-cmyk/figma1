import logo from "../assets/footerlogo.png";

const footerLinks = [
  {
    title: "Platform",
    links: [
      "Vendor Web",
      "Customer App",
      "Vendor Admin",
      "Customer Admin",
    ],
  },
  {
    title: "Company",
    links: [
      "About Us",
      "Contact",
      "Request a Demo",
      "Blog",
    ],
  },
  {
    title: "Resources",
    links: [
      "Features",
      "FAQs",
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-0 -mt-[144px] min-h-[478px] w-full border-b-[4px] border-[#E71943] bg-[#1E1E1E] pt-[144px] text-white"
    >
      <div className="mx-auto w-full max-w-[1200px] px-[30px]">

        {/* FOOTER MAIN CONTENT */}
        <div className="grid grid-cols-[1.1fr_1.25fr] gap-[70px] max-md:grid-cols-1 max-md:gap-8">

          {/* BRAND SECTION */}
          <div className="min-h-[238px] bg-[#222222] px-[30px] py-[55px]">
            <img
              src={logo}
              alt="HotBook"
              className="mb-[18px] h-[45px] w-auto object-contain object-left"
            />

            <p className="max-w-[430px] text-[14px] leading-[21px] text-[#A5A5A5]">
              A complete hotel booking platform connecting customers,
              vendors, and booking operations in one ecosystem.
            </p>
          </div>

          {/* FOOTER LINKS */}
          <div className="grid grid-cols-3 gap-[35px] pt-[10px] max-sm:gap-4">

            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="mb-[18px] text-[16px] font-semibold text-white">
                  {column.title}
                </h3>

                <ul className="space-y-[12px]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href={
                          link === "FAQs"
                            ? "#faqs"
                            : link === "Contact"
                              ? "#contact"
                              : link === "Request a Demo"
                                ? "#demo"
                                : "#"
                        }
                        className="text-[13px] text-[#A5A5A5] transition hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-[28px] border-t border-[#353535]" />

        {/* BOTTOM FOOTER */}
        <div className="flex min-h-[75px] items-center justify-between gap-5 max-md:flex-col max-md:items-start max-md:py-5">

          {/* COPYRIGHT */}
          <div className="flex flex-wrap items-center gap-x-[10px] gap-y-2 text-[11px] text-[#929292]">
            <span>© 2026 Lilac Homier. All rights reserved.</span>

            <a href="#privacy" className="hover:text-white">
              Privacy Policy
            </a>

            <span>|</span>

            <a href="#terms" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>

          {/* CONTACT DETAILS */}
          <div className="flex flex-wrap items-center gap-[20px] text-[13px] text-white">
            <a
              href="tel:+918360139952"
              className="flex items-center gap-2"
            >
              <span>▣</span>
              +91 83601 39952
            </a>

            <a
              href="mailto:info@lilacinfotech.com"
              className="flex items-center gap-2"
            >
              <span>✉</span>
              info@lilacinfotech.com
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
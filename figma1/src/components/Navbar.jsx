import logo from "../assets/Group 57.png";
import webportal from "../assets/webportal.png";

export default function Navbar() {
  const navLinks = [
    "Platform",
    "Features",
    "Solutions",
    "Blog",
    "About Us",
  ];

  return (
    <nav className="absolute left-1/2 top-[35px] z-50 flex h-[40px] w-[calc(100%-40px)] max-w-[1200px] -translate-x-1/2 items-center justify-between">

      {/* Logo */}
      <a href="/">
        <img
          src={logo}
          alt="HotBook Logo"
          className="w-[130px] object-contain"
        />
      </a>

      {/* Navigation Links */}
      <div className="hidden items-center gap-[32px] lg:flex">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className="text-[13px] font-normal text-[#222222] transition hover:text-[#ED1745]"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Web Portal */}
     <a href="#web-portal">
  <img
    src={webportal}
    alt="Web Portal"
    className="h-[40px] w-[143.286px] object-contain"
  />
</a>
    </nav>
  );
}
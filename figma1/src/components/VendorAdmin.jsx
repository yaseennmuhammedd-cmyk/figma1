import vendoradmin from "../assets/vendoradmin.png";
import explorevendoradmin from "../assets/explorevendoradmin.png";

export default function VendorAdmin() {
  return (
    <section
      id="vendor-admin"
      className="flex h-[233px] w-full items-center justify-between gap-3 bg-white px-5 py-4"
    >
      {/* TEXT */}
      <div className="flex w-[55%] flex-col items-start">
        <h2 className="text-[20px] font-bold text-[#252525]">
          Vendor Admin
        </h2>

        <p className="mt-2 text-[13px] leading-[19px] text-gray-500">
          Oversee vendor accounts, property listings, and partner operations.
        </p>

        <a href="#vendor-admin">
          <img
            src={explorevendoradmin}
            alt="Explore Vendor Admin"
            className="mt-3 w-[150px] object-contain"
          />
        </a>
      </div>

      {/* IMAGE */}
      <div className="flex h-full w-[45%] items-center justify-center">
        <img
          src={vendoradmin}
          alt="Vendor Admin Dashboard"
          className="h-full w-full object-contain"
        />
      </div>
    </section>
  );
}
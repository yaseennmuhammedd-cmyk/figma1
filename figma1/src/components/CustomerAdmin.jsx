import customeradmin from "../assets/customeradmin.png";
import explorecustomeradmin from "../assets/explorecustomeradmin.png";

export default function CustomerAdmin() {
  return (
    <section
      id="customer-admin"
      className="flex h-[366px] w-full flex-col overflow-hidden border border-[#F5E3E7] bg-[#FFF4F6] px-5 pt-5"
    >
      {/* TITLE AND BUTTON */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#252525]">
            Customer Admin
          </h2>

          <p className="mt-2 max-w-[260px] text-[13px] leading-[19px] text-gray-500">
            Manage customer accounts, booking records, and support requests.
          </p>
        </div>

        <a href="#customer-admin" className="shrink-0">
          <img
            src={explorecustomeradmin}
            alt="Explore Customer Admin"
            className="w-[150px] object-contain"
          />
        </a>
      </div>

      {/* DASHBOARD IMAGE */}
      <div className="mt-4 flex min-h-0 flex-1 items-start justify-center overflow-hidden">
        <img
          src={customeradmin}
          alt="Customer Admin Dashboard"
          className="h-auto w-[95%] object-contain object-top"
        />
      </div>
    </section>
  );
}
import VendorWeb from "./VendorWeb";
import CustomerApp from "./CustomerApp";
import VendorAdmin from "./VendorAdmin";
import CustomerAdmin from "./CustomerAdmin";

export default function Solutions() {
  return (
    <section className="mx-auto h-auto w-full max-w-[1200px] pb-[22px]">

      {/* VENDOR WEB */}
      <VendorWeb />

      {/* CUSTOMER APP + ADMIN */}
      <div className="mt-[22px] grid grid-cols-[589px_588px] gap-x-[23px] max-lg:grid-cols-2 max-md:grid-cols-1">

        {/* CUSTOMER APP */}
        <div className="h-[621px] max-md:h-auto">
          <CustomerApp />
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-[22px]">

          {/* VENDOR ADMIN */}
          <div className="h-[233px] max-md:h-auto">
            <VendorAdmin />
          </div>

          {/* CUSTOMER ADMIN */}
          <div className="h-[366px] max-md:h-auto">
            <CustomerAdmin />
          </div>

        </div>
      </div>
    </section>
  );
}
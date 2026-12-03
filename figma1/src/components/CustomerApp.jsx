import customerapp from "../assets/customerapp.png";
import explorecustomerapp from "../assets/explorecustomerapp.png";

export default function CustomerApp() {
  return (
    <section
      id="customer-app"
      className="flex h-[621px] w-full flex-col items-center bg-white px-5 pt-5"
    >
      <h2 className="text-[22px] font-bold text-[#252525]">
        Customer App
      </h2>

      <p className="mt-2 text-center text-[14px] leading-5 text-gray-500">
        Discover hotels, explore rooms, and book
        <br />
        stays with ease.
      </p>

      <a href="#customer-app">
        <img
          src={explorecustomerapp}
          alt="Explore Customer App"
          className="mt-3 w-[160px] object-contain"
        />
      </a>

      <div className="mt-5 flex w-full flex-1 items-center justify-center overflow-hidden">
        <img
          src={customerapp}
          alt="Customer App Preview"
          className="max-h-[430px] w-full object-contain"
        />
      </div>
    </section>
  );
}
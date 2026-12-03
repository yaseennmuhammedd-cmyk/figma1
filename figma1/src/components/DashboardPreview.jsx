export default function DashboardPreview({ type = "vendor" }) {
  if (type === "customer") {
    return (
      <div className="flex items-end justify-center gap-2 md:gap-3">
        {[1, 2, 3].map((phone) => (
          <div
            key={phone}
            className={`w-[100px] overflow-hidden rounded-[18px] border-[5px] border-black bg-white shadow-xl md:w-[125px] ${
              phone === 2 ? "h-[260px] md:h-[300px]" : "h-[225px] md:h-[270px]"
            }`}
          >
            <div className="mx-auto mt-1 h-3 w-12 rounded-full bg-black" />
            <div className="p-2">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[7px] font-bold text-[#ED1745]">
                  HotBook
                </span>
                <span className="text-[6px] text-gray-400">Menu</span>
              </div>
              <div className="h-12 rounded-md bg-gradient-to-r from-orange-200 to-orange-400" />
              <div className="mt-2 h-2 w-3/4 rounded bg-gray-200" />
              <div className="mt-1 h-2 w-1/2 rounded bg-gray-100" />
              <div className="mt-3 grid grid-cols-2 gap-1">
                <div className="h-10 rounded bg-pink-100" />
                <div className="h-10 rounded bg-blue-100" />
                <div className="h-10 rounded bg-purple-100" />
                <div className="h-10 rounded bg-orange-100" />
              </div>
              <div className="mt-3 h-5 rounded-full bg-[#ED1745]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-t-xl border-[5px] border-black bg-white shadow-xl">
      {/* Browser Header */}
      <div className="flex h-8 items-center justify-between border-b border-gray-300 px-3">
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-[#ED1745]" />
          <span className="text-[8px] font-bold">HotBook</span>
        </div>
        <div className="flex gap-3 text-[6px] text-gray-500">
          <span>Dashboard</span>
          <span>Bookings</span>
          <span>Properties</span>
          <span>Settings</span>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="p-3">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-800">
              {type === "admin" || type === "customerAdmin"
                ? "Admin Dashboard"
                : "Explore hotels & verified stays"}
            </p>
            <p className="mt-1 text-[6px] text-gray-400">
              Welcome back! Manage your business easily.
            </p>
          </div>
          <span className="rounded-full bg-[#ED1745] px-3 py-1 text-[6px] text-white">
            Login
          </span>
        </div>

        <div className="mb-3 grid grid-cols-4 gap-2">
          {["Bookings", "Revenue", "Hotels", "Customers"].map((item, i) => (
            <div key={item} className="rounded border border-gray-100 p-2">
              <p className="text-[6px] text-gray-400">{item}</p>
              <p className="mt-1 text-[11px] font-bold text-gray-800">
                {["128", "$8.5K", "42", "356"][i]}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {["Luxury Hotel", "Beach Resort", "City Hotel", "Premium Stay"].map(
            (item, i) => (
              <div key={item}>
                <div
                  className={`h-[55px] rounded ${
                    [
                      "bg-orange-200",
                      "bg-cyan-200",
                      "bg-purple-200",
                      "bg-pink-200",
                    ][i]
                  }`}
                />
                <p className="mt-1 text-[6px] font-semibold text-gray-700">
                  {item}
                </p>
                <p className="text-[6px] text-yellow-500">★★★★★</p>
              </div>
            )
          )}
        </div>

        <div className="mt-3 h-2 w-full rounded bg-gray-100" />
        <div className="mt-1 h-2 w-2/3 rounded bg-gray-100" />
      </div>
    </div>
  );
}
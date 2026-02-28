export default function OffersSection() {
  return (
    <section className="bg-gray-100 pt-24 ">

      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl md:text-5xl font-bold text-blue-800 mb-4">
          Super Shrinath Offers and Travel Deals
        </h2>

        <p className="text-lg text-gray-700 mb-10">
          Make your journey better with our latest offers, deals, and rewards.
        </p>

        <div className="rounded-3xl overflow-hidden shadow-xl relative">
          <img
            src="/Tempo.png"
            alt="Offer Bus"
            className="w-full h-[280px] md:h-[400px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>

          <div className="absolute inset-0 flex items-center justify-between px-8 md:px-16">

            <div className="text-white">
              <h3 className="text-2xl md:text-4xl font-bold mb-3">
                Planning an Event?
              </h3>
              <p className="text-lg">
                Book Now and Get Best Deals on Best Buses.
              </p>
            </div>

            <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
              Bus Hire
            </button>

          </div>
        </div>

      </div>

    </section>
  );
}
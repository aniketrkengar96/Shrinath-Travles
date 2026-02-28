export default function Hero({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <section className="relative">

      {/* Hero Image */}
      <img
        src="/Nath.jpg"
        alt="Shrinath Bus"
        className="w-full h-[300px] md:h-[400px] object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Title */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-white text-center">
        <h2 className="text-2xl md:text-4xl font-bold">
          Travel with Comfort
        </h2>
      </div>

      {/* Search Box (Injected Here) */}
      {children}
    </section>
  );
}
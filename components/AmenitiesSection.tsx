import Image from "next/image";
import {
  Plug,
  DoorOpen,
  Flame,
  Bus,
  Hammer,
  Droplet,
  ShieldCheck,
  Users,
  Package,
  Armchair,
  Tv,
  BedDouble
} from "lucide-react";

export default function AmenitiesSection() {
  return (
    <section className="bg-gray-200 pb-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/t2.png"
            alt="Amenities"
            width={500}
            height={500}
            className="w-full max-w-md"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>

          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            AMENITIES
          </h2>

          <p className="text-lg text-gray-600 mb-10">
            We offer the best amenities to make our passenger's journey more pleasant
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-700">

            <div className="flex items-center gap-4">
              <Plug size={28} className="text-blue-900" />
              <span className="font-semibold">Charging Point</span>
            </div>

            <div className="flex items-center gap-4">
              <DoorOpen size={28} className="text-blue-900" />
              <span className="font-semibold">Emergency Exit</span>
            </div>

            <div className="flex items-center gap-4">
              <Flame size={28} className="text-blue-900" />
              <span className="font-semibold">Fire Extinguisher</span>
            </div>

            <div className="flex items-center gap-4">
              <Bus size={28} className="text-blue-900" />
              <span className="font-semibold">Free Pickup</span>
            </div>

            <div className="flex items-center gap-4">
              <Hammer size={28} className="text-blue-900" />
              <span className="font-semibold">Hammer</span>
            </div>

            <div className="flex items-center gap-4">
              <Droplet size={28} className="text-blue-900" />
              <span className="font-semibold">Free Water Bottle</span>
            </div>

            <div className="flex items-center gap-4">
              <Users size={28} className="text-blue-900" />
              <span className="font-semibold">Reserved Seats for Ladies</span>
            </div>

            <div className="flex items-center gap-4">
              <ShieldCheck size={28} className="text-blue-900" />
              <span className="font-semibold">Ladies Safety</span>
            </div>

            {/* NEW ITEMS ADDED */}

            <div className="flex items-center gap-4">
              <Armchair size={28} className="text-blue-900" />
              <span className="font-semibold">Push Back Seats</span>
            </div>

            <div className="flex items-center gap-4">
              <Package size={28} className="text-blue-900" />
              <span className="font-semibold">Parcel Service</span>
            </div>

          
          </div>

        </div>
      </div>
    </section>
  );
}
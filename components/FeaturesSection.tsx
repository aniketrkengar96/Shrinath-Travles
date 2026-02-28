import Image from "next/image";
import {
  ShieldCheck,
  MapPin,
  Phone,
  Wrench,
  UserCheck,
  Users
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="bg-white-100 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* LEFT CONTENT */}
        <div>

          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            SALIENT FEATURES
          </h2>

          <p className="text-lg text-gray-600 mb-12">
            We offer the best features to make our passenger's journey more pleasant
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 text-gray-700">

            <div className="flex items-start gap-4">
              <ShieldCheck size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                Sanitized Amenities and Interiors
              </span>
            </div>

            <div className="flex items-start gap-4">
              <MapPin size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                GPS Monitoring 24x7 for 365 Days
              </span>
            </div>

            <div className="flex items-start gap-4">
              <Phone size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                Emergency Helpline Number
              </span>
            </div>

            <div className="flex items-start gap-4">
              <Wrench size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                Maintenance Under High Quality Standards
              </span>
            </div>

            <div className="flex items-start gap-4">
              <UserCheck size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                Average Driver Experience
              </span>
            </div>

            <div className="flex items-start gap-4">
              <Users size={32} className="text-blue-900 mt-1" />
              <span className="font-semibold">
                Highly Experienced and Trained Crew
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/traveltime.png"
            alt="Salient Features"
            width={500}
            height={500}
            className="w-full max-w-md"
          />
        </div>

      </div>
    </section>
  );
}
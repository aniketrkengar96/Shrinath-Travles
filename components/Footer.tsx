import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Facebook,
  Twitter,
  Instagram
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* LOGO + TITLE */}
     <div>
  <h2 className="text-2xl font-bold mb-2">
    Shrinath Travels
  </h2>

  <p className="text-sm text-gray-200 mb-4">
    Travel with Comfort
  </p>

  {/* Logo */}
  <Image
    src="/Logo.png"
    alt="Shrinath Travels Logo"
    width={180}
    height={180}
    className="rounded-lg"
  />
</div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-200">
            <li>Home</li>
          
           
         
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>My Booking</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-200">
            <li>Track Bus</li>
            <li>Agent Login</li>
            <li>Pay Online</li>
            <li>Feedback</li>
          </ul>
        </div>

        {/* CONTACT US */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>

          <div className="space-y-4 text-gray-200 text-sm">

            <div className="flex items-start gap-3">
              <MapPin size={18} />
              <span>
                Head Office: <br />
                Kharsundi, Maharashtra, India
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 9876543210</span>
            </div>

            <div className="flex items-center gap-3">
              <Globe size={18} />
              <span>www.shrinathtravels.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>info@shrinathtravels.com</span>
            </div>

          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <div className="border border-white rounded-full p-2 hover:bg-white hover:text-blue-900 transition">
              <Facebook size={18} />
            </div>
            <div className="border border-white rounded-full p-2 hover:bg-white hover:text-blue-900 transition">
              <Twitter size={18} />
            </div>
            <div className="border border-white rounded-full p-2 hover:bg-white hover:text-blue-900 transition">
              <Instagram size={18} />
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-300 text-sm mt-12 border-t border-blue-700 pt-6">
        © {new Date().getFullYear()} Shrinath Travels. All Rights Reserved.
      </div>
    </footer>
  );
}
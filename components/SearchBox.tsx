"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const originList = [
  { mr: "खरसुंडी", en: "Kharsundi" },
  { mr: "बनपुरी", en: "Banpuri" },
  { mr: "करगणी", en: "Kargani" },
  { mr: "गोमेवाडी", en: "Gomewadi" },
  { mr: "भिवघाट", en: "Bhivghat" },
  { mr: "खानापूर", en: "Khanapur" },
  { mr: "विटा", en: "Vita" },
  { mr: "पुसेसावळी", en: "Pusesavali" },
  { mr: "रहीमतपूर", en: "Rahitmatpur" },
  { mr: "सातारा", en: "Satara" },
];

const destinationList = [
  { mr: "नवले ब्रिज", en: "Navale Bridge" },
  { mr: "कात्रज", en: "Katraj" },
  { mr: "स्वारगेट", en: "Swargate" },
  { mr: "पुणे स्टेशन", en: "Pune Station" },
  { mr: "शिवाजीनगर", en: "Shivajinagar" },
  { mr: "बोपोडी", en: "Bopodi" },
  { mr: "नाशिक फाटा", en: "Nashik Phata" },
  { mr: "चिंचवड", en: "Chinchwad" },
  { mr: "भक्ती-शक्ती", en: "Bhakti-Shakti" },
];

export default function SearchBox() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const [openOrigin, setOpenOrigin] = useState(false);
  const [openDestination, setOpenDestination] = useState(false);

  const originRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: any) {
      if (originRef.current && !originRef.current.contains(e.target)) {
        setOpenOrigin(false);
      }
      if (destinationRef.current && !destinationRef.current.contains(e.target)) {
        setOpenDestination(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Date restriction
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 3);
  const formatDate = (d: Date) => d.toISOString().split("T")[0];

  const isValid =
    origin && destination && date && origin !== destination;

  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-[-50px] w-full max-w-6xl px-4 z-20">
      <div className="bg-white rounded-2xl shadow-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          {/* ORIGIN */}
          <div className="relative" ref={originRef}>
            <div
              onClick={() => {
                setOpenOrigin(!openOrigin);
                setOpenDestination(false);
              }}
              className="border p-3 rounded-lg flex justify-between items-center cursor-pointer"
            >
              <span>
                {origin || "प्रस्थान ठिकाण / Origin"}
              </span>
              <ChevronDown size={18} />
            </div>

            {openOrigin && (
              <div className="absolute left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg max-h-56 overflow-y-auto z-50">
                {originList.map((place, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setOrigin(`${place.mr} / ${place.en}`);
                      setOpenOrigin(false);
                    }}
                    className="p-3 hover:bg-gray-100 cursor-pointer"
                  >
                    {place.mr} / {place.en}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* DESTINATION */}
          <div className="relative" ref={destinationRef}>
            <div
              onClick={() => {
                setOpenDestination(!openDestination);
                setOpenOrigin(false);
              }}
              className="border p-3 rounded-lg flex justify-between items-center cursor-pointer"
            >
              <span>
                {destination || "गंतव्य ठिकाण / Destination"}
              </span>
              <ChevronDown size={18} />
            </div>

            {openDestination && (
              <div className="absolute left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg max-h-56 overflow-y-auto z-50">
                {destinationList.map((place, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setDestination(`${place.mr} / ${place.en}`);
                      setOpenDestination(false);
                    }}
                    className="p-3 hover:bg-gray-100 cursor-pointer"
                  >
                    {place.mr} / {place.en}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* DATE */}
          <input
            type="date"
            value={date}
            min={formatDate(today)}
            max={formatDate(maxDate)}
            onChange={(e) => setDate(e.target.value)}
            className="border p-3 rounded-lg"
          />

          {/* SEARCH BUTTON */}
          <button
            disabled={!isValid}
            className={`rounded-full font-semibold py-3 transition 
              ${
                isValid
                  ? "bg-yellow-400 text-black hover:bg-yellow-500"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            शोधा / Search
          </button>

        </div>
      </div>
    </div>
  );
}
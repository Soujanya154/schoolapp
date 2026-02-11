"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
            Soujanya Stellar Academy ✨
          </h1>

          <p className="text-lg md:text-xl opacity-90 mb-8">
            Shaping Young Minds with Knowledge, Discipline & Values, shines like stars.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => setAdmissionOpen(true)}
              className="bg-white text-blue-700 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
            >
              Admissions Open
            </button>

            <button
              onClick={() => setLearnMoreOpen(true)}
              className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-blue-700 transition"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* ADMISSIONS MODAL */}
      {admissionOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full text-gray-800 relative">
            <button
              onClick={() => setAdmissionOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              Admissions Open 🎓
            </h2>

            <p className="mb-2">📅 Academic Year: 2026–2027</p>
            <p className="mb-2">🧒 Classes: Nursery to Grade 10</p>
            <p className="mb-2">📝 Process: Application + Interaction</p>
            <p className="mb-6">📞 Contact: 98765 43210</p>

            <button
              onClick={() => setAdmissionOpen(false)}
              className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* LEARN MORE MODAL */}
      {learnMoreOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full text-gray-800 relative">
            <button
              onClick={() => setLearnMoreOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              About Our Academy 🌟
            </h2>

            <p className="mb-6">
              We provide quality education with a strong focus on academics,
              discipline, creativity, and holistic student development.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setLearnMoreOpen(false);
                  router.push("/vision");
                }}
                className="flex-1 bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800"
              >
                Our Vision
              </button>

              <button
                onClick={() => {
                  setLearnMoreOpen(false);
                  router.push("/facilities");
                }}
                className="flex-1 border border-blue-700 text-blue-700 py-2 rounded-md hover:bg-blue-700 hover:text-white"
              >
                Facilities
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

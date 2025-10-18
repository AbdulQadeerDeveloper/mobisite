import React from "react";
import { motion } from "framer-motion";

export default function ClientFeedback() {
  const feedbackImages = ["f1.png", "f2.png", "f3.png"];

  return (
    <section className="relative py-16 bg-gradient-to-r from-indigo-50 via-white to-cyan-50">
      {/* === Top Heading Strip === */}
      <div className="w-full bg-gradient-to-r from-black via-indigo-800 to-blue-500 py-3 mb-10">
        <h2 className="text-center text-white text-3xl font-bold uppercase tracking-wide">
          What Our Clients Say
        </h2>
      </div>

      {/* === Feedback Images Carousel === */}
      <div className="overflow-hidden relative w-full">
        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 30, // speed of scroll
            ease: "linear",
          }}
        >
          {/* First set of images */}
          {feedbackImages.map((img, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white/70 backdrop-blur-sm"
            >
              <img
                src={`/${img}`}
                alt={`Client feedback ${idx + 1}`}
                className="h-[320px] w-auto rounded-2xl object-cover"
              />
            </div>
          ))}

          {/* Duplicate set for infinite scroll */}
          {feedbackImages.map((img, idx) => (
            <div
              key={`dup-${idx}`}
              className="flex-shrink-0 rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white/70 backdrop-blur-sm"
            >
              <img
                src={`/${img}`}
                alt={`Client feedback duplicate ${idx + 1}`}
                className="h-[320px] w-auto rounded-2xl object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

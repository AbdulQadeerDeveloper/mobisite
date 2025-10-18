import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "Boost Your Business with Smart Tech Solutions",
    desc: "We design scalable web applications and AI-powered platforms to help businesses grow faster and operate smarter.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    btn: "/services",
  },
  {
    title: "Transform Ideas into Digital Reality",
    desc: "Our expert developers build seamless experiences across web and mobile using the latest technologies in the MERN stack.",
    img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    btn: "/projects",
  },
  {
    title: "Scale Your Startup with Cloud & Automation",
    desc: "We automate workflows and deploy optimized cloud solutions that enhance efficiency, reduce costs, and scale effortlessly.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    btn: "/about",
  },
];

export default function HeaderHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* ✅ Background Image */}
          <img
            src={slides[index].img}
            alt={slides[index].title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* ✅ Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          {/* ✅ Text Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-8 md:px-20 text-white max-w-3xl">
            <motion.h1
              key={`title-${index}`}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg"
            >
              {slides[index].title}
            </motion.h1>

            <motion.p
              key={`desc-${index}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-4 text-lg opacity-90"
            >
              {slides[index].desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8"
            >
              <Link
                to={slides[index].btn}
                className="bg-white text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 hover:scale-105 transition-transform"
              >
                Get Started →
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ✅ Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === index ? "bg-white w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

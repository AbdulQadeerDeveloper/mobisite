import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code,
  Globe,
  BarChart,
  Cpu,
  Database,
  Zap,
  Layers,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      id: "mern-stack-development",
      title: "MERN Stack Development",
      desc: "End-to-end web application development using MongoDB, Express.js, React, and Node.js.",
      icon: Layers,
    },
    {
      id: "frontend-development",
      title: "Frontend Development",
      desc: "Modern UI development using ReactJS, Next.js, TypeScript, and JavaScript for fast, responsive, and SEO-optimized apps.",
      icon: Layers,
    },
    {
      id: "backend-development",
      title: "Backend Development",
      desc: "Server-side architecture using Node.js, Express.js, MongoDB, and MySQL with robust APIs and authentication.",
      icon: Layers,
    },
    {
      id: "web-scraping",
      title: "Web Scraping",
      desc: "Extract clean, structured data from websites for research, price monitoring, or lead generation.",
      icon: Globe,
    },
    {
      id: "browser-automation",
      title: "Browser Automation",
      desc: "Automate repetitive browser tasks like form submissions, data entry, and report generation.",
      icon: Zap,
    },
    {
      id: "ecommerce-development",
      title: "eCommerce Development",
      desc: "Launch scalable online stores with integrated payments, inventory management, and analytics.",
      icon: Cpu,
    },
    {
      id: "data-analysis",
      title: "Data Analysis",
      desc: "Convert complex datasets into actionable insights with dashboards and visual reports.",
      icon: BarChart,
    },
    {
      id: "custom-software",
      title: "Custom Software",
      desc: "Tailor-made software solutions that streamline workflows and improve efficiency.",
      icon: Code,
    },
    {
      id: "api-development",
      title: "API Development",
      desc: "Build and integrate secure APIs that connect systems and enable seamless data exchange.",
      icon: Database,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-50 via-white to-cyan-50">
      <h1 className="text-5xl font-bold text-center text-indigo-700 mb-12 bg-indigo-100 py-4 rounded-lg max-w-3xl mx-auto uppercase">
        Explore Our Services
      </h1>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {services.map((s) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.id}
              whileHover={{
                y: -5,
                background:
                  "linear-gradient(to top, rgba(79,70,229,0.95), rgba(59,130,246,0.85))",
                color: "#fff",
                transition: { duration: 0.4 },
              }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition relative border border-gray-200 group h-[290px] flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* ✅ Icon + Title + Description */}
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="p-3 rounded-xl bg-indigo-100 group-hover:bg-white/20 transition duration-300">
                  <Icon className="w-10 h-10 text-indigo-600 group-hover:text-white transition duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white transition">
                  {s.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed group-hover:text-indigo-100 transition">
                  {s.desc}
                </p>
              </div>

              {/* ✅ Read More Button */}
              <Link
                to={`/services/${s.id}`}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-block text-center bg-white text-indigo-700 font-semibold py-2 px-5 rounded-full mt-5 hover:bg-indigo-100"
              >
                Read More →
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

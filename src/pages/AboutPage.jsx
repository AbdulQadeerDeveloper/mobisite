import React from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import {
  Code,
  Database,
  Server,
  Globe,
  Layers,
  Cpu,
  ArrowRight,
} from "lucide-react";

const teamMembers = [
  {
    name: "Muhammad Qadeer",
    role: "Full Stack Developer",
    image: "images/converted_image.jpg",
    description:
      "Expert in Frontend (React.js, Next.js, Tailwind) and Backend (Node.js, Express.js, MongoDB, MySQL).",
  },
  {
    name: "Ayesha Khan",
    role: "Frontend Developer",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=500&auto=format&fit=crop&q=60",
    description:
      "Specialist in building responsive UI using React, TypeScript, and modern CSS frameworks.",
  },
  {
    name: "Ali Raza",
    role: "Backend Engineer",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&auto=format&fit=crop&q=60",
    description:
      "Focused on scalable backend systems using Node.js, Express, and databases like MongoDB.",
  },
  {
    name: "Sara Ahmed",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    description:
      "Designs intuitive user experiences and beautiful interfaces that drive user engagement.",
  },
];

export default function About() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div className="text-gray-800">
      {/* 1️⃣ Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-24 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          About Our Company
        </motion.h1>
        <p className="text-lg max-w-2xl mx-auto">
          We build modern, scalable, and efficient web applications using the
          latest technologies in the MERN stack.
        </p>
      </section>

      {/* 2️⃣ About Company */}
      <section className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-4"
          >
            Who We Are
          </motion.h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We are a team of passionate developers and designers dedicated to
            crafting exceptional digital experiences. From concept to
            deployment, we handle the entire lifecycle of your web applications.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to deliver performance-driven solutions using modern
            frameworks like React, Node.js, and MongoDB — empowering businesses
            to thrive in a digital-first world.
          </p>
        </div>
        <motion.img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=60"
          alt="Team collaboration"
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl shadow-lg"
        />
      </section>

      {/* 3️⃣ Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "End-to-End Web Apps" },
              { icon: Code, title: "Frontend Development" },
              { icon: Server, title: "Backend Development" },
              { icon: Layers, title: "Web Scraping & Automation" },
              { icon: Database, title: "Data Analysis" },
              { icon: Cpu, title: "Custom Software" },
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-white shadow-lg rounded-2xl"
              >
                <service.icon className="text-blue-600 w-10 h-10 mx-auto mb-4" />
                <h3 className="font-semibold text-lg">{service.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  Providing high-quality, efficient solutions tailored to your
                  needs using the latest MERN technologies.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ Our Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">Our Team</h2>
          <Slider {...sliderSettings}>
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="p-4"
              >
                <div className="bg-gray-50 rounded-2xl p-6 text-center shadow-md">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-blue-500"
                  />
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </section>

      {/* 5️⃣ Technologies Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-10">Technologies We Use</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              "https://cdn.worldvectorlogo.com/logos/react-2.svg",
              "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
              "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
              "https://cdn.worldvectorlogo.com/logos/express-109.svg",
              "https://cdn.worldvectorlogo.com/logos/javascript-1.svg",
              "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg",
            ].map((logo, i) => (
              <img key={i} src={logo} alt="tech logo" className="h-16 w-auto" />
            ))}
          </div>
        </div>
      </section>

      {/* 6️⃣ Call To Action Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-blue-600 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your Next Project?
        </h2>
        <p className="max-w-xl mx-auto mb-8 text-lg">
          Let’s collaborate to bring your vision to life with cutting-edge web
          technologies and a dedicated development team.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center bg-white text-blue-700 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition"
        >
          Contact Us <ArrowRight className="ml-2 w-5 h-5" />
        </a>
      </section>
    </div>
  );
}

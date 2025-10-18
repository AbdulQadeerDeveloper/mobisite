"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* 🌍 Left Side - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-indigo-700 mb-6">
            Let’s Connect
          </h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            I’m always excited to collaborate and discuss new opportunities.
            Whether you’re looking for a web developer, need a custom project,
            or just want to say hello — feel free to reach out!
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-xl">
                <Mail className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Email</p>
                <a
                  href="mailto:qadeer@example.com"
                  className="text-indigo-600 hover:underline"
                >
                  qadeer@example.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-xl">
                <Phone className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Phone</p>
                <a
                  href="tel:+923001234567"
                  className="text-indigo-600 hover:underline"
                >
                  +92 300 1234567
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-xl">
                <MapPin className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Location</p>
                <p className="text-gray-600">Lahore, Pakistan</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 📩 Right Side - Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-xl space-y-5 border border-gray-100"
        >
          <h3 className="text-2xl font-semibold text-gray-800 text-center mb-2">
            Send a Message
          </h3>
          <p className="text-center text-gray-500 mb-6">
            I’ll get back to you as soon as possible.
          </p>

          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Send Message →
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

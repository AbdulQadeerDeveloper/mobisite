import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h2 className="text-3xl font-extrabold mb-3">
            Mubi<span className="text-yellow-300">Soft</span>
          </h2>
          <p className="text-gray-100 mb-4">
            Building digital experiences with modern technologies. From web
            development to full-stack solutions, we deliver excellence.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              <Facebook size={22} />
            </a>
            <a
              href="#"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              <Twitter size={22} />
            </a>
            <a
              href="#"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              <Instagram size={22} />
            </a>
            <a
              href="#"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-100">
            <li>
              <Link to="/" className="hover:text-yellow-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-yellow-300 transition">
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/BlogsPage"
                className="hover:text-yellow-300 transition"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                to="/ProjectsPage"
                className="hover:text-yellow-300 transition"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-300 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-300 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-3 text-gray-100">
            <li className="flex items-center space-x-2">
              <Mail size={18} />
              <span>info@mubisoft.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={18} />
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin size={18} />
              <span>Lahore, Pakistan</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Newsletter</h3>
          <p className="text-gray-100 mb-4">
            Subscribe for updates and tech news from our team.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 rounded-l-md bg-white text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 font-semibold px-4 rounded-r-md hover:bg-yellow-300 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-white/30 pt-4 text-center text-gray-100 text-sm">
        © {new Date().getFullYear()} MubiSoft. All rights reserved.
        <span className="block md:inline ml-2">
          Designed & Developed by{" "}
          <span className="text-yellow-300 font-semibold">MubiSoft Team</span>.
        </span>
      </div>
    </footer>
  );
}

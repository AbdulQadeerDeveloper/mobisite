import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ServiceDetail() {
  const { serviceId } = useParams();

  // ✅ Match these IDs with those from your Home & Services pages
  const services = {
    "web-scraping": {
      title: "Web Scraping",
      description:
        "Our advanced web scraping solutions help you collect clean, structured, and real-time data from any website — ideal for market research, competitor monitoring, pricing intelligence, or lead generation. We handle logins, pagination, captchas, and dynamic content flawlessly.",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800",
    },
    "browser-automation": {
      title: "Browser Automation",
      description:
        "We automate repetitive browser tasks such as data entry, form submissions, and report downloads. Our solutions work with browsers like Chrome and Edge using tools like Selenium and Playwright, saving hours of manual effort.",
      image: "https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=800",
    },
    "ecommerce-development": {
      title: "eCommerce Development",
      description:
        "Build a robust, fast, and scalable eCommerce store. We offer custom online store development with payment gateways, product management, and analytics. Designed for conversion and smooth customer experience.",
      image: "https://images.unsplash.com/photo-1515169067865-5387ec356754?w=800",
    },
    "data-analysis": {
      title: "Data Analysis",
      description:
        "Turn your raw data into insights. We use modern tools like Python, Power BI, and Tableau to visualize and analyze data for better decision-making and business forecasting.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
    },
    "custom-software": {
      title: "Custom Software",
      description:
        "We develop tailored software solutions that improve your operations, automate processes, and help your business scale effectively. From ERP systems to automation dashboards — we deliver reliable, maintainable software.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
    },
    "api-development": {
      title: "API Development",
      description:
        "Our API development service connects your systems seamlessly. We design RESTful and GraphQL APIs that are secure, scalable, and easy to integrate with third-party services.",
      image: "https://images.unsplash.com/photo-1537432376769-00aabc872d81?w=800",
    },
  };

  const service = services[serviceId];

  if (!service) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">Service not found</h2>
        <Link
          to="/services"
          className="inline-block mt-5 text-blue-600 hover:underline"
        >
          ← Back to Services
        </Link>
      </div>
    );
  }

  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <img
        src={service.image}
        alt={service.title}
        className="rounded-2xl shadow-lg mb-8 w-full h-80 object-cover"
      />
      <h1 className="text-4xl font-extrabold text-indigo-700 mb-6">
        {service.title}
      </h1>
      <p className="text-gray-700 text-lg leading-relaxed">
        {service.description}
      </p>

      <div className="mt-8">
        <Link
          to="/services"
          className="inline-block text-white bg-indigo-600 px-6 py-3 rounded-full hover:bg-indigo-700 transition"
        >
          ← Back to Services
        </Link>
      </div>
    </section>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function HomeProjects() {
  const projects = [
    {
      id: "mern-stack-development",
      title: "MERN Stack Development",
      desc: "Full-stack web applications built using React, Node.js, Express, and MongoDB with TypeScript support.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "frontend-development",
      title: "Frontend Development",
      desc: "Modern, responsive UIs using ReactJS, Next.js, Tailwind CSS, and TypeScript for performance and SEO.",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "backend-development",
      title: "Backend Development",
      desc: "Scalable, secure backend architecture using Node.js, Express.js, MongoDB, and MySQL.",
      img: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "email-automation",
      title: "Email Automation",
      desc: "Automated email workflows to boost engagement and reduce manual work.",
      img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "website-development",
      title: "Website Development",
      desc: "Responsive, SEO-optimized websites built for conversions.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ecommerce-development",
      title: "eCommerce Platform",
      desc: "Full-featured eCommerce solution with payments and dashboards.",
      img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "amazon-scraping",
      title: "Amazon Web Scraping",
      desc: "Extracts live data from Amazon including prices and reviews.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "leads-scraping-usa",
      title: "Leads Scraping USA",
      desc: "Collects and validates leads from Google Maps and Yelp.",
      img: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "car-auction-automation",
      title: "Car Dealer Auction Automation",
      desc: "Automated car auction data and bidding system using Python.",
      img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // ✅ Show top 6 for homepage
  const topProjects = projects.slice(0, 6);

  return (
    <section className="py-16 bg-yellow-50 relative overflow-hidden">
      {/* Blue gradient stripe */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-blue-500"></div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 inline-block pb-3">
            Our Projects
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
          <p className="text-gray-700 mt-4 text-lg">
            Explore some of our top-performing automation and development
            projects.
          </p>
        </div>

        {/* ✅ Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topProjects.map((p, i) => (
            <Link
              to={`/projects/${p.id}`}
              key={i}
              className="group bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 text-center relative hover:-translate-y-1"
            >
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl"></div>

              {/* Image */}
              <div className="w-full h-40 mb-5 rounded-xl overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/400x250.png?text=Project+Image";
                  }}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title + Description */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-indigo-700 transition">
                {p.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>

        {/* ✅ View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/ProjectsPage"
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-all"
          >
            View All Projects →
          </Link>
        </div>
      </div>
    </section>
  );
}

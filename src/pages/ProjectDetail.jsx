import React from "react";
import { useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { projectId } = useParams();

  const projectData = {
    "email-automation": {
      title: "Email Automation",
      desc: "We automated complete email workflows using advanced triggers, segmentation, and analytics dashboards. This cut manual work by 80% and improved customer engagement significantly.",
    },
    "website-development": {
      title: "Website Development",
      desc: "Our team built a responsive, fast, and SEO-optimized website that aligned perfectly with the client’s branding, driving higher conversions and engagement.",
    },
    "ecommerce-development": {
      title: "eCommerce Platform",
      desc: "We developed a full-featured eCommerce system with custom product management, secure payments, and analytics dashboards — improving the client’s online revenue by 45%.",
    },
    "amazon-scraping": {
      title: "Amazon Web Scraping",
      desc: "We engineered a system that scrapes real-time data from Amazon, including product details, prices, reviews, and ratings, helping our client track competitors efficiently.",
    },
    "leads-scraping-usa": {
      title: "Leads Scraping USA",
      desc: "Collected thousands of verified leads from Google Maps, Yelp, and other directories. The leads were validated and segmented for targeted B2B marketing.",
    },
    "car-auction-automation": {
      title: "Car Dealer Auction Automation",
      desc: "Created a Python-based automation system for real-time vehicle data extraction and automated auction bidding. Saved over 30 hours per week in manual work.",
    },
  };

  const project = projectData[projectId];

  if (!project)
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-600">
          Project not found ❌
        </h2>
      </div>
    );

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 bg-white rounded-xl shadow-sm border border-gray-100">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        {project.title}
      </h1>
      <p className="text-gray-700 text-lg leading-relaxed text-center">
        {project.desc}
      </p>
    </section>
  );
}

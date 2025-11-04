"use client";
import { FaArrowRight, FaLinkedinIn, FaXTwitter, FaYoutube, FaInstagram } from "react-icons/fa6";
import { useState } from "react";

export default function Footer() {
  const [query, setQuery] = useState("");

  const footerLinks = [
    {
      title: "Products",
      links: [
        "Claude",
        "Claude Code",
        "Max plan",
        "Team plan",
        "Enterprise plan",
        "Download app",
        "Pricing",
        "Log in",
      ],
    },
    {
      title: "Solutions",
      links: [
        "AI agents",
        "Code modernization",
        "Coding",
        "Customer support",
        "Education",
        "Financial services",
        "Government",
        "Life sciences",
      ],
    },
    {
      title: "Learn",
      links: [
        "Blog",
        "Courses",
        "Connectors",
        "Customer stories",
        "Engineering at Anthropic",
        "Events",
        "Powered by Claude",
        "Service partners",
        "Startups program",
      ],
    },
    {
      title: "Help and security",
      links: ["Availability", "Status", "Support center"],
    },
    {
      title: "Terms and policies",
      links: [
        "Privacy choices",
        "Privacy policy",
        "Responsible disclosure policy",
        "Terms of service: Commercial",
        "Terms of service: Consumer",
        "Usage policy",
      ],
    },
    {
      title: "Company",
      links: [
        "Anthropic",
        "Careers",
        "Economic Futures",
        "Research",
        "News",
        "Responsible Scaling Policy",
        "Security and compliance",
        "Transparency",
      ],
    },
  ];

  return (
    <footer className="bg-[#1b1b1b] text-gray-300 py-16 px-6 md:px-12 lg:px-20 font-inter">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:justify-between gap-12 border-b border-gray-700 pb-12">
        {/* Left Section - Logo, Search, Buttons */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="text-[#E46B3E] text-2xl">✴</div>
            <span className="text-white font-semibold text-xl">Claude</span>
          </div>

          {/* Search Bar */}
          <div className="flex items-center w-full max-w-sm bg-[#2a2a2a] border border-gray-700 rounded-md overflow-hidden mb-4">
            <input
              type="text"
              placeholder="How can I help you today?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder-gray-400 text-white"
            />
            <button className="bg-[#E46B3E] hover:bg-[#d75e30] text-white p-2 rounded-r-md transition">
              <FaArrowRight size={14} />
            </button>
          </div>

          {/* Quick Buttons */}
          <div className="flex gap-3">
            {["✍️ Write", "📘 Learn", "</> Code"].map((label, i) => (
              <button
                key={i}
                className="text-sm bg-[#2a2a2a] border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 px-3 py-1.5 rounded-md transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Section - Link Columns */}
        <div className="flex-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-sm">
          {footerLinks.map((col, index) => (
            <div key={index} className="space-y-3">
              <h4 className="text-gray-400 font-semibold text-xs uppercase tracking-wide">
                {col.title}
              </h4>
              <ul className="space-y-1">
                {col.links.map((link, idx) => (
                  <li
                    key={idx}
                    className="text-gray-300 hover:text-white transition cursor-pointer"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto mt-10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
        <p className="mb-4 sm:mb-0">
          <span className="font-semibold text-gray-300">BY ANTHROPIC</span> <br />
          © 2025 ANTHROPIC PBC
        </p>

        {/* Social Icons */}
        <div className="flex gap-5 text-gray-400">
          <a href="#" className="hover:text-white">
            <FaXTwitter size={16} />
          </a>
          <a href="#" className="hover:text-white">
            <FaLinkedinIn size={16} />
          </a>
          <a href="#" className="hover:text-white">
            <FaYoutube size={16} />
          </a>
          <a href="#" className="hover:text-white">
            <FaInstagram size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

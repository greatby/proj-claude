"use client";
import { useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) =>
    setOpenSection(openSection === section ? null : section);

  const menuItems = [
    { title: "Meet Claude", links: ["Overview", "Capabilities", "Safety"] },
    { title: "Platform", links: ["API", "Integrations", "Security"] },
    { title: "Solutions", links: ["Enterprise", "Education", "Research"] },
    { title: "Pricing", links: ["Plans", "Compare", "FAQ"] },
    { title: "Learn", links: ["Blog", "Docs", "Updates"] },
  ];

  return (
    <nav className="w-full border-b border-gray-200 bg-[#faf9f5] z-9999 relative">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-lg font-semibold">
          Claude
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-800 relative">
          {menuItems.slice(0, 5).map((item) => (
            <div
              key={item.title}
              className="group relative cursor-pointer"
            >
              <div className="flex text-[#30302e] items-center gap-1">
                {item.title}
                {item.links.length > 0 && (
                  <FiChevronDown size={14} className="mt-0.5" />
                )}
              </div>

              {/* Dropdown */}
              {item.links.length > 0 && (
                <div
                  className="
                    fixed
                    bg-white
                    shadow-lg
                    rounded-lg
                    opacity-0
                    invisible
                    group-hover:opacity-100
                    group-hover:visible
                    transition-all
                    duration-200
                    min-w-[180px]
                    mt-2
                    border
                    border-gray-100
                    z-10000
                  "
                >
                  {item.links.map((link) => (
                    <div
                      key={link}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {link}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Buttons */}
          <div className="flex items-center gap-3 ml-4">
            <button className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-50">
              Contact sales
            </button>
            <button className="bg-black text-white rounded-md px-4 py-2 text-sm hover:bg-gray-800">
              Try Claude
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed top-0 left-0 w-full h-full bg-white z-99999 overflow-y-auto">
          <div className="p-6 flex items-center justify-between border-b border-gray-200">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span className="text-[#E46B3E] text-2xl">*</span>
              Claude
            </div>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <FiX size={24} />
            </button>
          </div>

          <div className="flex flex-col divide-y divide-gray-200">
            {menuItems.slice(0, 4).map((item) => (
              <div key={item.title} className="px-6 py-4">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleSection(item.title)}
                >
                  <span>{item.title}</span>
                  <span className="text-xl">
                    {openSection === item.title ? "−" : "+"}
                  </span>
                </div>
                {openSection === item.title && (
                  <div className="mt-2 pl-2 text-gray-600 space-y-2 text-sm">
                    {item.links.map((link) => (
                      <div
                        key={link}
                        className="cursor-pointer hover:text-black"
                      >
                        {link}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Buttons */}
          <div className="flex gap-3 px-6 py-6 border-t border-gray-200">
            <button className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-sm">
              Contact sales
            </button>
            <button className="flex-1 bg-black text-white rounded-md px-4 py-2 text-sm">
              Try Claude
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

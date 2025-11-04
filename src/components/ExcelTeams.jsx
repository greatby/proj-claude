"use client";
import { useEffect, useRef, useState } from "react";
import { FaTable } from "react-icons/fa";

export default function ClaudeExcelTeams() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // Animate only once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-[#FCFBF9] px-6 md:px-12 lg:px-24 py-20 flex flex-col items-center text-center transition-all duration-1200 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Icon */}
      <div className="text-4xl text-gray-800 mb-6">
        <FaTable />
      </div>

      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-[#1b1b1b]">
        How teams use Claude for Excel
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl mt-3 text-base md:text-lg">
        Claude listens carefully, follows instructions precisely, <br className="hidden sm:block" />
        and thinks through complex problems.
      </p>

      {/* Image */}
      <div className="mt-10 bg-[#5b6d4b] rounded-2xl overflow-hidden w-full max-w-4xl shadow-md">
        <img
          src="images/claude-excel.avif"
          alt="Claude for Excel Example"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}

"use client";
import { useState, useEffect } from "react";
import { FaCheck } from "react-icons/fa";

export default function ClaudeHelpSection() {
  const slides = [
    {
      title: "How can Claude help?",
      text: "Increase revenue growth by 2% and show the impact on terminal value.",
    },
    {
      title: "How can Claude assist?",
      text: "Identify redundant formulas and simplify financial model structures.",
    },
    {
      title: "How can Claude optimize?",
      text: "Generate sensitivity tables directly from historical data inputs.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(false);

  const nextSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setFade(false);
    }, 200);
  };

  const prevSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
      setFade(false);
    }, 200);
  };

  const features = [
    {
      title: "Transparency and visibility",
      desc: "See Claude’s changes in real time with explanations",
    },
    {
      title: "Formula integrity",
      desc: "Maintain Excel model structure and formatting",
    },
    {
      title: "Enterprise security",
      desc: "Works within your existing compliance framework",
    },
  ];

  return (
    <section className="bg-[#FCFBF9] py-24 px-6 md:px-12 lg:px-24">
      <h1 className="text-center mb-18 text-5xl font-semibold">
        The Claude you trust, right in Excel
      </h1>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left: Floating Card Slider */}
        <div className="flex flex-col items-center">
          <div
            className={`relative bg-white border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.05)] rounded-xl w-60 h-[130px] flex flex-col justify-center items-center text-center px-5 py-4 transition-opacity duration-300 ${
              fade ? "opacity-0" : "opacity-100"
            }`}
          >
            <h4 className="text-[14px] font-semibold text-[#1b1b1b] mb-1">
              {slides[current].title}
            </h4>
            <p className="text-[13px] text-gray-600 leading-snug">
              {slides[current].text}
            </p>
          </div>

          {/* Navigation controls */}
          <div className="flex items-center gap-6 mt-5">
            <button
              onClick={prevSlide}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            >
              <span className="text-gray-700 text-lg">←</span>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx === current ? "bg-gray-800" : "bg-gray-300"
                  }`}
                ></span>
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            >
              <span className="text-gray-700 text-lg">→</span>
            </button>
          </div>
        </div>

        {/* Right: Feature List */}
        <div className="flex-1 flex flex-col space-y-10 w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex justify-between items-start border-t border-gray-200 pt-6"
            >
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="100%"
                  viewBox="0 0 24 24"
                  fill="none"
                  class="w-8 h-8"
                >
                  <path
                    d="M12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3ZM15.975 8.53125C15.7162 8.32427 15.3382 8.36625 15.1313 8.625L10.7496 14.1012L8.82422 12.1758L8.73047 12.0984C8.49758 11.9447 8.18081 11.9708 7.97578 12.1758C7.77076 12.3808 7.74466 12.6976 7.89844 12.9305L7.97578 13.0242L10.3758 15.4242L10.4742 15.5039C10.5798 15.5722 10.7052 15.6058 10.8328 15.5988C11.0032 15.5894 11.1621 15.5083 11.2688 15.375L16.0688 9.375C16.2758 9.11624 16.2338 8.73826 15.975 8.53125Z"
                    fill="#141413"
                  ></path>
                </svg>
                <h3 className="text-[16px] font-semibold text-[#1b1b1b] leading-snug">
                  {feature.title}
                </h3>
              </div>
              <p className="text-[15px] text-gray-600 leading-relaxed text-right max-w-[280px]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

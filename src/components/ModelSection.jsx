"use client";
import { FaArrowRight } from "react-icons/fa";

export default function ClaudeModelsSection() {
  const models = [
    {
      name: "Opus 4.1",
      description:
        "Maximum reasoning power for your most complex challenges and strategic decisions",
      tags: ["Deep research", "Complex reasoning", "System architecture"],
      link: "#",
    },
    {
      name: "Sonnet 4.5",
      description:
        "Smartest model, designed for the work you do every day",
      tags: ["Writing tasks", "Fast analysis", "Task automation"],
      link: "#",
    },
    {
      name: "Haiku 4.5",
      description:
        "Fastest model, a lightweight version of our most powerful AI",
      tags: ["Quick answers", "Everyday tasks", "Web search"],
      link: "#",
    },
  ];

  return (
    <section className="bg-[#f5f4ed] py-20 text-gray-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Cloud icon */}
        <div className="flex justify-center mb-6">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            ☁️
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-serif mb-10">Claude models</h2>

        {/* Model cards */}
        <div className="flex flex-col gap-6">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-white rounded-2xl border border-gray-200 text-left p-8 md:flex  md:justify-between transition-all duration-300 hover:shadow-md"
            >
              {/* Model title */}
              <div className="md:w-1/3 mb-4 md:mb-0">
                <h3 className="text-3xl font-semibold">{model.name}</h3>
              </div>

              {/* Model description + tags + button */}
              <div className="md:w-2/3 space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {model.description}
                </p>

                <div className="flex flex-wrap gap-x-3 text-sm text-gray-500">
                  {model.tags.map((tag, i) => (
                    <span key={i} className="text-gray-600">
                      {tag}
                      {i < model.tags.length - 1 && <span className="mx-1">•</span>}
                    </span>
                  ))}
                </div>

                {/* Model details button */}
                <a
                  href={model.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium border border-gray-300 rounded-full px-3 py-1.5 bg-[#f9f7f3] hover:bg-white hover:shadow-sm transition-all duration-300"
                >
                  Model details <FaArrowRight className="text-xs mt-px" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

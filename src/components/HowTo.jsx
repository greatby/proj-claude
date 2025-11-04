"use client";
import { useState } from "react";
import { FaBookOpen, FaCode, FaSearch, FaChartBar, FaPen } from "react-icons/fa";

export default function ClaudeScrollExact() {
  const tabs = [
    { id: "learn", label: "Learn", icon: <FaBookOpen /> },
    { id: "code", label: "Code", icon: <FaCode /> },
    { id: "research", label: "Research", icon: <FaSearch /> },
    { id: "analyze", label: "Analyze", icon: <FaChartBar /> },
    { id: "create", label: "Create", icon: <FaPen /> },
  ];

  const data = {
    learn: {
      prompt:
        "Summarize this study guide with key points for Psychology 101.",
      attachments: [
        { name: "Psych Notes.docx", type: "DOCX" },
        { name: "Lecture Outline.pdf", type: "PDF" },
      ],
      documentTitle: "Psychology 101 Comprehensive Study Guide",
      content: [
        {
          title: "Course overview",
          text: "A complete breakdown of lectures, lab timings, exams, and evaluation criteria.",
        },
        {
          title: "Lecture 1: What is Psychology?",
          text: "An introduction to psychology as a scientific discipline. Understanding behavior and mental processes.",
        },
        {
          title: "Lecture 2: Research Methods",
          text: "Exploring observation, hypothesis testing, variables, and ethics in research.",
        },
      ],
    },
    code: {
      prompt: "Explain this code snippet step-by-step with performance tips.",
      attachments: [
        { name: "index.js", type: "JS" },
        { name: "package.json", type: "JSON" },
      ],
      documentTitle: "Refactoring React Component for Performance",
      content: [
        {
          title: "Code explanation",
          text: "The component uses React.memo to prevent unnecessary re-renders when props are unchanged.",
        },
        {
          title: "Performance improvements",
          text: "Use useCallback for event handlers and split heavy logic with lazy imports.",
        },
        {
          title: "Common mistakes",
          text: "Avoid mutating state directly and don’t overuse context for deeply nested components.",
        },
      ],
    },
    research: {
      prompt: "Summarize key findings from this research paper in bullet points.",
      attachments: [
        { name: "AI_Policy.pdf", type: "PDF" },
        { name: "Notes.txt", type: "TXT" },
      ],
      documentTitle: "AI and Policy: Research Summary",
      content: [
        {
          title: "Objective",
          text: "Study the socio-economic impact of generative AI on knowledge workers.",
        },
        {
          title: "Findings",
          text: "Productivity increased by 20% with generative AI assistance, but oversight and interpretability remain challenges.",
        },
        {
          title: "Conclusion",
          text: "Ethical deployment and continuous feedback loops are essential for safe AI integration.",
        },
      ],
    },
    analyze: {
      prompt: "Analyze this dataset and provide actionable insights.",
      attachments: [
        { name: "SalesData.csv", type: "CSV" },
        { name: "MonthlyReport.xlsx", type: "XLSX" },
      ],
      documentTitle: "Quarterly Sales Data Analysis",
      content: [
        {
          title: "Trend overview",
          text: "Q2 sales grew by 18% driven by digital campaigns, while in-store traffic declined by 5%.",
        },
        {
          title: "Regional breakdown",
          text: "North region outperformed expectations; South lagged due to logistics constraints.",
        },
        {
          title: "Recommendations",
          text: "Increase online ad spend in South and optimize warehouse-to-retail distribution.",
        },
      ],
    },
    create: {
      prompt:
        "Write a creative brief for an ad campaign targeting young professionals.",
      attachments: [
        { name: "CampaignBrief.docx", type: "DOCX" },
        { name: "AudienceInsights.pdf", type: "PDF" },
      ],
      documentTitle: "Creative Ad Campaign Brief",
      content: [
        {
          title: "Objective",
          text: "Create a relatable brand voice for young professionals in tech-driven industries.",
        },
        {
          title: "Concept",
          text: "‘Work Smart, Play Smarter’ — blending lifestyle, productivity, and self-expression.",
        },
        {
          title: "Channels",
          text: "Target through Instagram, LinkedIn, and YouTube Shorts with short narrative videos.",
        },
      ],
    },
  };

  const [active, setActive] = useState("learn");
  const activeData = data[active];

  return (
    <section className="bg-[#fffef9] py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Heading */}
        <h2 className="text-4xl font-serif text-center mb-10">
          How you can use Claude
        </h2>

        {/* Tabs */}
        <div className="flex justify-center md:justify-start mb-8">
          <div className="inline-flex gap-2 bg-[#f5f3ef] p-1.5 rounded-full shadow-sm">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-full transition ${
                  active === t.id
                    ? "bg-white text-black shadow-sm border border-gray-200"
                    : "text-gray-600 hover:bg-white/40"
                }`}
              >
                <span className="text-xs">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orange section */}
        <div className="relative bg-[#FF775A] rounded-2xl p-6 md:p-10 overflow-hidden h-[500px] flex flex-col lg:flex-row gap-10">
          {/* LEFT static */}
          <div className="w-full lg:w-1/3 flex flex-col gap-5">
            <div className="bg-black text-white rounded-md p-5">
              <p className="text-xs text-gray-400 mb-2">Prompt</p>
              <p className="text-sm leading-relaxed">{activeData.prompt}</p>
            </div>

            <div className="bg-black text-white rounded-md p-4">
              <p className="text-xs text-gray-400 mb-2">Attachments</p>
              <div className="grid grid-cols-2 gap-3">
                {activeData.attachments.map((a, i) => (
                  <div
                    key={i}
                    className="border border-gray-700 rounded p-3 text-xs bg-[#0f0f0f]"
                  >
                    <p className="font-medium">{a.name}</p>
                    <p className="text-gray-400 text-[11px] mt-1">{a.type}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT scrollable white card */}
          <div
            className="w-full lg:w-2/3 rounded-xl bg-white shadow-md border border-gray-200 p-8 overflow-y-scroll"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              height: "100%",
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {activeData.documentTitle}
              </h3>

              {activeData.content.map((sec, i) => (
                <div key={i}>
                  <h4 className="text-lg font-semibold mt-4 text-gray-900">
                    {sec.title}
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {sec.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

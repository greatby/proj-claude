"use client";
import Image from "next/image";

export default function CardsSection() {
  const cards = [
    {
      title: "Core Views on AI Safety",
      image: "https://cdn.prod.website-files.com/67ce28cfec624e2b733f8a52/67ed7bd686b6d20bb1cd568c_Hands-Build.svg",
      bg: "bg-[#f2e7d8]", // soft beige
      link: "https://www.anthropic.com/news/core-views-on-ai-safety",
    },
    {
      title: "Anthropic’s Responsible Scaling Policy",
      image: "https://cdn.prod.website-files.com/67ce28cfec624e2b733f8a52/67ed7bd72914c76f710d86fc_Hands-Stack.svg",
      bg: "bg-[#c8ded7]", // soft green
      link: "https://www.anthropic.com/rsp-updates",
    },
    {
      title: "Anthropic Academy: Learn to build with Claude",
      image: "https://cdn.prod.website-files.com/67ce28cfec624e2b733f8a52/67ed7b8d86b6d20bb1cd1292_Objects-Puzzle.svg",
      bg: "bg-[#d2cfe4]", // lavender
      link: "https://www.anthropic.com/learn",
    },
  ];

  return (
    <section className="bg-[#f9f7f3] py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Divider line */}
        <div className="h-px bg-gray-300 w-full mb-12" />

        {/* Intro text */}
        <div className="grid md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-4">
            <p className="text-xl md:text-2xl font-semibold leading-snug text-gray-900">
              At Anthropic, we build AI to serve humanity’s long-term well-being.
            </p>
          </div>
          <div className="md:col-span-7 text-gray-700 text-[15px] leading-relaxed space-y-4">
            <p>
              While no one can foresee every outcome AI will have on society, we do know
              that designing powerful technologies requires both bold steps forward and
              intentional pauses to consider the effects.
            </p>
            <p>
              That’s why we focus on building tools with human benefit at their foundation,
              like Claude. Through our daily research, policy work, and product design,
              we aim to show what responsible AI development looks like in practice.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <a
              key={i}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${card.bg} rounded-2xl p-8 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1`}
            >
              <div className="w-32 h-32 relative mb-6">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-base font-medium text-gray-900 leading-snug">
                {card.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

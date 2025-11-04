"use client";
import Image from "next/image";

export default function LearnSection() {
  const sections = [
    {
      title: "Build with Claude",
      description:
        "Start developing Claude-powered applications with our comprehensive API guides and best practices",
      bg: "bg-[#bcd1ca]", // cactus
      image:
        "https://www-cdn.anthropic.com/images/4zrzovbb/website/43abe7e54b56a891e74a8542944dfbd33f07f49c-1000x1000.svg",
      link: "/learn/build-with-claude",
    },
    {
      title: "Claude for Work",
      description:
        "Learn to implement Claude across your organization and maximize team productivity",
      bg: "bg-[#cbcadb]", // heather
      image:
        "https://www-cdn.anthropic.com/images/4zrzovbb/website/1576ae23eaf481f33bd36ab468171cc69d12361a-1000x1000.svg",
      link: "/learn/claude-for-work",
    },
    {
      title: "Claude for Personal",
      description:
        "Discover how to leverage Claude's capabilities for your individual projects and daily tasks",
      bg: "bg-[#6a9bcc]", // sky
      image:
        "https://www-cdn.anthropic.com/images/4zrzovbb/website/c1ef4c0b6882dfe985555b52999d370ea88a3c50-1000x1000.svg",
      link: "/learn/claude-for-you",
    },
  ];

  return (
    <section className="bg-[#f9f7f3] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 px-4 sm:px-6 lg:px-8">
        {sections.map((item, i) => (
          <div
            key={i}
            className={`${item.bg} rounded-2xl flex flex-col md:flex-row justify-between items-center p-6 sm:p-8 md:p-10 gap-8 transition-transform hover:-translate-y-1`}
          >
            {/* Left Text Section */}
            <div className="flex flex-col gap-6 md:gap-20 justify-between text-center md:text-left w-full md:w-2/3">
              <div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-semibold text-gray-900 mb-3">
                  {item.title}
                </h2>
                <p className="text-gray-800 text-[17px] sm:text-[17px] leading-relaxed mb-6 sm:w-[80%] md:w-[70%] mx-auto md:mx-0">
                  {item.description}
                </p>
              </div>

              <div>
                <a
                  href={item.link}
                  className="inline-block px-5 py-2.5 text-[14px] rounded-md text-gray-900  transition-all duration-300"
                  style={{
                    backgroundColor: "#141413",
                    background: "rgba(25,25,25,0.1)",
                  }}
                >
                  Learn more
                </a>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 relative">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

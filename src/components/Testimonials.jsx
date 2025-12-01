"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Testimonials() {
  const scrollRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const testimonials = [
    {
      logo: "https://cdn.prod.website-files.com/68a44d4040f98a4adf2207b6/68ba1577e91d8296653388ca_Group%202055245285.svg",
      text: "The partnership with Anthropic has been exceptional—their guidance and support have helped our engineering teams maximize the models.",
      author: "Joel Hron, CTO",
    },
    {
      logo: "https://cdn.prod.website-files.com/68a44d4040f98a4adf2207b6/68b5ab502bc6f647706fcb9f_Intercom_light.svg",
      text: "With Claude, we’re not just automating customer service—we’re elevating it to truly human quality.",
      author: "Fergal Reid, VP of AI",
    },
    {
      logo: "https://cdn.prod.website-files.com/68a44d4040f98a4adf2207b6/68dac4b37af604914e5d5227_logo_cursor-light.svg",
      text: "We’re seeing state-of-the-art coding performance from Claude Sonnet 4.5, with significant improvements on longer horizon tasks.",
      author: "Michael Truell, CEO",
    },
    {
      logo: "https://cdn.prod.website-files.com/68a44d4040f98a4adf2207b6/68ba17a186e44af7d97dae57_Frame.svg",
      text: "The platform’s prompt caching makes Notion AI faster and cheaper while maintaining top-tier quality.",
      author: "Simon Last, Co-founder",
    },
    {
      logo: "https://cdn.prod.website-files.com/68a44d4040f98a4adf2207b6/68b5ab502bc6f647706fcb9f_Intercom_light.svg",
      text: "Claude helps our customer support team deliver faster and smarter responses.",
      author: "Sarah Lee, Head of Ops",
    },
  ];

  // Detect number of visible cards for responsive layout
  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else if (window.innerWidth < 1280) setVisibleCards(3);
      else setVisibleCards(4);
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  // Update total pages whenever visibleCards or testimonials change
  useEffect(() => {
    setTotalPages(Math.ceil(testimonials.length / visibleCards));
  }, [visibleCards]);

  // Scroll one page at a time
  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.children[0].offsetWidth;
    const newPage =
      direction === "right"
        ? Math.min(activePage + 1, totalPages - 1)
        : Math.max(activePage - 1, 0);

    scrollRef.current.scrollTo({
      left: cardWidth * visibleCards * newPage,
      behavior: "smooth",
    });
    setActivePage(newPage);
  };

  // Drag scroll
  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const onMouseLeave = () => setIsDragging(false);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  // Track active page on scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handle = () => {
      const cardWidth = el.children[0].offsetWidth;
      const index = Math.round(el.scrollLeft / (cardWidth * visibleCards));
      setActivePage(index);
    };
    el.addEventListener("scroll", handle);
    return () => el.removeEventListener("scroll", handle);
  }, [visibleCards]);

  return (
    <section className="bg-[#fdfcf9] py-20 border-t border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-center mb-12">
          Trusted by Industry Leaders
        </h2>

        {/* Slider */}
        <div className="relative">
          <div
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            className="flex overflow-x-scroll scroll-smooth snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none gap-0"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {testimonials.map((t, i) => (
              <div
                key={i}
                className="min-w-[85%] sm:min-w-[50%] md:min-w-[33.33%] lg:min-w-[25%] border-l border-gray-200 px-6 py-8 flex flex-col justify-between snap-start shrink-0 bg-[#fffdf9] hover:bg-[#fcfbf8] transition-all duration-300"
              >
                <div className="mb-5">
                  <Image
                    src={t.logo}
                    alt={t.author}
                    width={110}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <p className="text-gray-800 text-[15px] leading-relaxed italic mb-6">
                  “{t.text}”
                </p>
                <p className="text-[13px] text-gray-500 mt-auto">{t.author}</p>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-5 mt-10">
            <button
              onClick={() => handleScroll("left")}
              disabled={activePage === 0}
              className="w-9 h-9 border border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-40"
            >
              <FaArrowLeft size={12} />
            </button>

            {/* Dots per page */}
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === activePage
                      ? "bg-gray-900 scale-110"
                      : "bg-gray-400 opacity-40"
                  }`}
                ></div>
              ))}
            </div>

            <button
              onClick={() => handleScroll("right")}
              disabled={activePage === totalPages - 1}
              className="w-9 h-9 border border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-40"
            >
              <FaArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

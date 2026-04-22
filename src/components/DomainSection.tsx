import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const domains = [
  { icon: "💡", title: "Product & Innovation Hub" },
  { icon: "🤖", title: "Gen AI Mastery" },
  { icon: "👑", title: "Leadership Elevation" },
  { icon: "📊", title: "Tech & Data Insights" },
  { icon: "⚙️", title: "Operations Excellence" },
  { icon: "🌍", title: "Digital Enterprise" },
  { icon: "💰", title: "Fintech Innovation Lab" },
];

export default function DomainSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Our <span className="text-blue-600">Domain</span> Expertise
          </h2>
          <p className="text-blue-500 mt-2 text-sm sm:text-base font-medium">
            Specialized Programs Designed to Fuel Innovation
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div
          ref={sectionRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {domains.map((domain, i) => (
            <div
              key={domain.title}
              ref={(el) => {
                if (el) itemsRef.current[i] = el;
              }}
              className={`group bg-white rounded-2xl p-5 flex flex-col items-center text-center border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all duration-300 cursor-default ${
                i === 6 ? "sm:col-start-2 lg:col-start-auto" : ""
              }`}
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors duration-200 text-xl">
                {domain.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-xs sm:text-sm leading-tight">
                {domain.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

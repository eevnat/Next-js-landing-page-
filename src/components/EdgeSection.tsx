import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const edgeFeatures = [
  {
    icon: "🎯",
    title: "Tailored Solutions",
    desc: "Programs customized to your organization's goals and challenges.",
  },
  {
    icon: "🔬",
    title: "Innovative Framework",
    desc: "Proprietary methods for impactful application-driven results.",
  },
  {
    icon: "🌐",
    title: "Diverse Offerings",
    desc: "Courses across industries, skill levels, and emerging fields.",
  },
  {
    icon: "⚡",
    title: "Flexible Delivery",
    desc: "Online and offline options tailored to your team's needs.",
  },
  {
    icon: "🧭",
    title: "Expert Guidance",
    desc: "Learn from industry leaders with real-world success stories.",
  },
  {
    icon: "💻",
    title: "Advanced Technology",
    desc: "State-of-the-art tools for seamless learning experiences.",
  },
  {
    icon: "📈",
    title: "Proven Impact",
    desc: "Trusted by leading organizations for measurable ROI.",
  },
];

export default function EdgeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="edge" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            The <span className="text-blue-600">Accredian</span> Edge
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Key Aspects of Our Strategic Training
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {edgeFeatures.map((feature, i) => (
            <div
              key={feature.title}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className="group bg-white border border-gray-200 rounded-2xl p-6 text-center hover:border-blue-400 hover:shadow-lg transition-all duration-300 cursor-default"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors duration-200 text-2xl">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

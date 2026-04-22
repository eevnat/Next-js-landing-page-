import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const catSteps = [
  {
    letter: "C",
    title: "Concept",
    desc: "Foundational knowledge for deep subject understanding.",
    color: "bg-blue-600",
    border: "border-blue-600",
    shadow: "shadow-blue-200",
  },
  {
    letter: "A",
    title: "Application",
    desc: "Hands-on implementation through real-world scenarios.",
    color: "bg-green-500",
    border: "border-green-500",
    shadow: "shadow-green-200",
  },
  {
    letter: "T",
    title: "Tools",
    desc: "Resources and techniques for effective mastery.",
    color: "bg-orange-500",
    border: "border-orange-500",
    shadow: "shadow-orange-200",
  },
];

export default function CATSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(
      stepsRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.18,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="cat" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            The <span className="text-blue-600">CAT</span> Framework
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Our Proven Approach to Learning Excellence
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Circular layout wrapper */}
        <div
          ref={sectionRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-4 relative"
        >
          {catSteps.map((step, i) => (
            <div key={step.letter} className="flex items-center gap-4">
              <div
                ref={(el) => {
                  if (el) stepsRef.current[i] = el;
                }}
                className={`group relative flex flex-col items-center text-center p-8 rounded-full border-4 ${step.border} bg-white w-48 h-48 sm:w-52 sm:h-52 justify-center shadow-lg ${step.shadow} hover:scale-105 transition-transform duration-300 cursor-default`}
              >
                <div
                  className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center mb-3 shadow-md`}
                >
                  <span className="text-white font-extrabold text-xl">
                    {step.letter}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-xs leading-snug px-2">
                  {step.desc}
                </p>
              </div>
              {/* Arrow connector */}
              {i < catSteps.length - 1 && (
                <div className="hidden sm:flex items-center text-gray-400 text-2xl font-bold select-none">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-gray-400 text-xs mt-10">
          A holistic, structured learning methodology proven across industries.
        </p>
      </div>
    </section>
  );
}

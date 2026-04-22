import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "Skill Gap Analysis",
    desc: "Assess current skill gaps and develop a structured developmental plan.",
    color: "bg-blue-600",
    light: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    number: "02",
    icon: "📋",
    title: "Customized Training Plan",
    desc: "Create a tailored learning and development organizational plan.",
    color: "bg-green-500",
    light: "bg-green-50",
    border: "border-green-200",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Flexible Program Delivery",
    desc: "Deliver adaptable programs aligned with industry and organizational needs.",
    color: "bg-orange-500",
    light: "bg-orange-50",
    border: "border-orange-200",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(
      stepsRef.current,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.65,
        stagger: 0.2,
        ease: "power3.out",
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
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            How We <span className="text-blue-600">Deliver Results</span> That
            Matter?
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            A Structured Three-Tier Approach to Skill Development
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div
          ref={sectionRef}
          className="flex flex-col lg:flex-row items-stretch gap-6"
        >
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(el) => {
                if (el) stepsRef.current[i] = el;
              }}
              className={`flex-1 ${step.light} border ${step.border} rounded-2xl p-7 flex flex-col gap-4 hover:shadow-lg transition-all duration-300 cursor-default group`}
            >
              {/* Step number badge */}
              <div className="flex items-center justify-between">
                <div
                  className={`w-10 h-10 ${step.color} rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-md`}
                >
                  {step.number}
                </div>
                <span className="text-3xl">{step.icon}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              {/* Progress bar accent */}
              <div className="mt-auto pt-3">
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${step.color} transition-all duration-500 group-hover:w-full`}
                    style={{ width: `${33 * (i + 1)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

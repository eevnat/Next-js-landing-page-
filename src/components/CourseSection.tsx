import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    type: "Program Specific",
    label: "Certify, Execute, Post-Graduate Certificates",
    color: "from-purple-500 to-purple-700",
    emoji: "🎓",
    bg: "bg-purple-50",
    border: "border-purple-200",
    accent: "text-purple-600",
  },
  {
    type: "Industry Specific",
    label: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    color: "from-blue-500 to-blue-700",
    emoji: "🏭",
    bg: "bg-blue-50",
    border: "border-blue-200",
    accent: "text-blue-600",
  },
  {
    type: "Topic Specific",
    label: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    color: "from-teal-500 to-teal-700",
    emoji: "📚",
    bg: "bg-teal-50",
    border: "border-teal-200",
    accent: "text-teal-600",
  },
  {
    type: "Level Specific",
    label: "Senior Leadership, Mid-Career Professionals, Freshers",
    color: "from-orange-500 to-orange-700",
    emoji: "🏆",
    bg: "bg-orange-50",
    border: "border-orange-200",
    accent: "text-orange-600",
  },
];

export default function CourseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Tailored <span className="text-blue-600">Course</span> Segmentation
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Explore Custom-fit Courses Designed to Address Every Professional Focus
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div
          ref={sectionRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {courses.map((course, i) => (
            <div
              key={course.type}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className={`group rounded-2xl border ${course.border} ${course.bg} p-6 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 cursor-default`}
            >
              {/* Image-like banner */}
              <div
                className={`w-full h-32 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4 shadow-inner text-5xl`}
              >
                {course.emoji}
              </div>
              <h3 className={`font-bold text-sm sm:text-base mb-1 ${course.accent}`}>
                {course.type}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">{course.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

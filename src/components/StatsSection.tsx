import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Professionals Trained For Exceptional Career Success",
    display: "10K+",
  },
  {
    value: 200,
    suffix: "+",
    label: "Sessions Delivered With Unmatched Learning Excellence",
    display: "200+",
  },
  {
    value: 6000,
    suffix: "+",
    label: "Active Learners Engaged In Dynamic Courses",
    display: "6K+",
  },
];

function StatCard({ stat }: { stat: (typeof stats)[0] }) {
  const [counted, setCounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCounted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center px-6 py-4 group"
    >
      <span
        className={`text-4xl sm:text-5xl font-extrabold text-blue-600 mb-2 transition-all duration-700 ${
          counted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {stat.display}
      </span>
      <p className="text-gray-600 text-sm sm:text-base max-w-[180px] leading-snug">
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            The Numbers Behind Our Success
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          {stats.map((stat) => (
            <StatCard key={stat.display} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

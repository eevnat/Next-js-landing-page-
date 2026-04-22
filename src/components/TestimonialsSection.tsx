import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    company: "ADP",
    companyColor: "#d50032",
    companyBg: "bg-red-50",
    companyBorder: "border-red-200",
    quote:
      "We'd like to thank Accredian for the wonderful support and the beautiful journey. The team helped our cross-tech skills with appreciated dedication, service, and expertise throughout the entire process.",
    author: "Learning & Development Head",
    role: "ADP India",
    initials: "ADP",
    rating: 5,
  },
  {
    company: "Bayer",
    companyColor: "#10a54a",
    companyBg: "bg-green-50",
    companyBorder: "border-green-200",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    author: "HR Director",
    role: "Bayer India",
    initials: "BA",
    rating: 5,
  },
  {
    company: "HCL",
    companyColor: "#005eb8",
    companyBg: "bg-blue-50",
    companyBorder: "border-blue-200",
    quote:
      "The training programs delivered by Accredian have significantly upskilled our teams. Their customized approach and expert trainers made the entire learning journey seamless and impactful.",
    author: "Talent Development Manager",
    role: "HCL Technologies",
    initials: "HCL",
    rating: 5,
  },
  {
    company: "Reliance",
    companyColor: "#1a237e",
    companyBg: "bg-indigo-50",
    companyBorder: "border-indigo-200",
    quote:
      "Partnering with Accredian was a game-changer for us. Their deep domain expertise and innovative learning methods have transformed how our professionals approach complex challenges.",
    author: "Chief People Officer",
    role: "Reliance Industries",
    initials: "RI",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const navigate = (dir: "prev" | "next") => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive((prev) =>
        dir === "next"
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 200);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => navigate("next"), 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Testimonials from{" "}
            <span className="text-blue-600">Our Partners</span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            What Our Clients Are Saying
          </p>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {testimonials.slice(0, 2).map((item, i) => (
            <div
              key={i}
              className={`${item.companyBg} border ${item.companyBorder} rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-lg cursor-default`}
            >
              {/* Company + Rating */}
              <div className="flex items-center justify-between">
                <span
                  className="font-extrabold text-lg"
                  style={{ color: item.companyColor }}
                >
                  {item.company}
                </span>
                <StarRating count={item.rating} />
              </div>
              {/* Quote icon */}
              <Quote size={24} className="text-gray-300" />
              {/* Quote text */}
              <p className="text-gray-700 text-sm leading-relaxed italic">
                "{item.quote}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-200">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: item.companyColor }}
                >
                  {item.initials.substring(0, 2)}
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-sm">{item.author}</p>
                  <p className="text-gray-500 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Testimonial (full width) */}
        <div className="relative">
          <div
            className={`bg-gray-50 border border-gray-200 rounded-2xl p-8 transition-all duration-300 ${
              animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
            }`}
          >
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-sm font-extrabold flex-shrink-0 shadow-md"
                style={{ backgroundColor: t.companyColor }}
              >
                {t.initials.substring(0, 2)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-bold text-lg" style={{ color: t.companyColor }}>
                    {t.company}
                  </span>
                  <StarRating count={t.rating} />
                </div>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed italic mb-4">
                  "{t.quote}"
                </p>
                <p className="text-gray-800 font-semibold text-sm">{t.author}</p>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => navigate("prev")}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    active === i
                      ? "w-6 h-2.5 bg-blue-600"
                      : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => navigate("next")}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

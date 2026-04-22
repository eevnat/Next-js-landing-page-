import { CheckCircle } from "lucide-react";

const highlights = [
  "Targeted Solutions",
  "Industry Insights",
  "Expert Guidance",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="pt-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-[520px] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Next-Gen{" "}
              <span className="text-green-500">Expertise</span>
              <br />
              For Your{" "}
              <span className="text-blue-600">Enterprise</span>
            </h1>
            <p className="text-gray-600 text-base sm:text-lg mb-6 max-w-xl mx-auto lg:mx-0">
              Cultivate high-performance teams through expert learning.
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                  <CheckCircle size={16} className="text-blue-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#faqs"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#faqs")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-md transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              aria-label="Enquire Now"
            >
              Enquire Now
            </a>
          </div>

          {/* Right Illustration */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Decorative background blob */}
              <div className="absolute inset-0 bg-blue-100 rounded-3xl opacity-40 blur-2xl transform scale-105" />
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-6">
                {/* Illustration placeholder — professional team graphic */}
                <div className="flex items-end justify-center gap-4">
                  {/* Person 1 */}
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-40 sm:w-28 sm:h-48 bg-gradient-to-b from-blue-200 to-blue-400 rounded-t-full relative overflow-hidden">
                      <div className="absolute bottom-0 left-0 right-0 h-20 bg-blue-700 rounded-t-lg" />
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-yellow-200 rounded-full border-2 border-yellow-300" />
                    </div>
                  </div>
                  {/* Center Laptop Icon */}
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-16 h-12 bg-gray-800 rounded-md flex items-center justify-center shadow-lg mb-1">
                      <div className="w-12 h-8 bg-blue-400 rounded-sm flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-0.5 p-1">
                          <div className="w-2 h-2 bg-white rounded-sm opacity-80" />
                          <div className="w-2 h-2 bg-white rounded-sm opacity-80" />
                          <div className="w-2 h-2 bg-white rounded-sm opacity-80" />
                          <div className="w-2 h-2 bg-white rounded-sm opacity-80" />
                        </div>
                      </div>
                    </div>
                    <div className="w-20 h-1.5 bg-gray-700 rounded-sm" />
                  </div>
                  {/* Person 2 */}
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-44 sm:w-28 sm:h-52 bg-gradient-to-b from-indigo-200 to-indigo-400 rounded-t-full relative overflow-hidden">
                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-blue-600 rounded-t-lg" />
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-amber-200 rounded-full border-2 border-amber-300" />
                    </div>
                  </div>
                </div>
                {/* Stats strip */}
                <div className="mt-4 flex justify-around border-t border-gray-100 pt-4">
                  <div className="text-center">
                    <p className="text-blue-600 font-bold text-lg">10K+</p>
                    <p className="text-gray-500 text-xs">Professionals</p>
                  </div>
                  <div className="text-center">
                    <p className="text-blue-600 font-bold text-lg">200+</p>
                    <p className="text-gray-500 text-xs">Sessions</p>
                  </div>
                  <div className="text-center">
                    <p className="text-blue-600 font-bold text-lg">6K+</p>
                    <p className="text-gray-500 text-xs">Learners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

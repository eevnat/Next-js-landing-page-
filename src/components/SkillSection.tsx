const audiences = [
  {
    icon: "💻",
    title: "Tech Professionals",
    desc: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    icon: "🌱",
    title: "Non-Tech Professionals",
    desc: "Adapt digitally, confidence in tech environments.",
  },
  {
    icon: "🚀",
    title: "Emerging Professionals",
    desc: "Develop portfolio skills for rapid career growth.",
  },
  {
    icon: "🎖️",
    title: "Senior Professionals",
    desc: "Strengthen leadership, sharpen strategic thinking.",
  },
];

export default function SkillSection() {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left */}
          <div className="flex-shrink-0 lg:w-72 text-center lg:text-left">
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">
              Who Should Join?
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Strategic Skill{" "}
              <span className="text-yellow-300">Enhancement</span>
            </h2>
            <div className="mt-4 flex justify-center lg:justify-start">
              <div className="w-16 h-1 bg-yellow-300 rounded-full" />
            </div>
            {/* Decorative person */}
            <div className="mt-6 hidden lg:flex justify-center">
              <div className="w-32 h-40 bg-blue-500 rounded-2xl flex items-end justify-center overflow-hidden border-2 border-blue-400">
                <div className="text-6xl mb-2 select-none">👩‍💼</div>
              </div>
            </div>
          </div>

          {/* Right: Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {audiences.map((item) => (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 flex gap-4 items-start hover:bg-white/20 transition-all duration-200 cursor-default"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Mail } from "lucide-react";

export default function CTASection() {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl overflow-hidden shadow-2xl">
          {/* Background decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 rounded-full" />
          <div className="absolute top-8 left-1/3 w-20 h-20 bg-white/5 rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 px-8 sm:px-12 py-12">
            {/* Icon */}
            <div className="flex-shrink-0 w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <Mail size={32} className="text-white" />
            </div>

            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-2">
                Want to Learn More About Our Training Solutions?
              </h2>
              <p className="text-blue-100 text-sm sm:text-base">
                Get Expert Guidance for Your Team's Success — Let's build something great together.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex-shrink-0">
              <a
                href="mailto:enterprise@accredian.com"
                className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-7 py-3.5 rounded-full hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group"
                aria-label="Contact Us"
              >
                Contact Us
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

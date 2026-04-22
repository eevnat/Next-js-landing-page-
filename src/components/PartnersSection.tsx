import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const partners = [
  { name: "Reliance", color: "#1a237e" },
  { name: "HCL", color: "#005eb8" },
  { name: "IBM", color: "#1F70C1" },
  { name: "DRF", color: "#c8102e" },
  { name: "ADP", color: "#d50032" },
  { name: "Bayer", color: "#10a54a" },
];

// SVG-based logo placeholders matching real brand feel
function PartnerLogo({ partner }: { partner: (typeof partners)[0] }) {
  return (
    <div className="flex-shrink-0 flex items-center justify-center mx-8 sm:mx-12">
      <div
        className="px-6 py-3 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[110px] flex items-center justify-center"
        style={{ minHeight: 56 }}
      >
        <span
          className="font-extrabold text-xl tracking-tight select-none"
          style={{ color: partner.color }}
        >
          {partner.name}
        </span>
      </div>
    </div>
  );
}

export default function PartnersSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Duplicate children for seamless loop
    const children = Array.from(track.children) as HTMLElement[];
    children.forEach((child) => {
      const clone = child.cloneNode(true) as HTMLElement;
      track.appendChild(clone);
    });

    const totalWidth = track.scrollWidth / 2;

    animRef.current = gsap.to(track, {
      x: -totalWidth,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) => parseFloat(x) % totalWidth),
      },
    });

    // Pause on hover
    const container = track.parentElement;
    const pause = () => animRef.current?.pause();
    const resume = () => animRef.current?.play();

    container?.addEventListener("mouseenter", pause);
    container?.addEventListener("mouseleave", resume);

    return () => {
      animRef.current?.kill();
      container?.removeEventListener("mouseenter", pause);
      container?.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section id="clients" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Our Proven <span className="text-blue-600">Partnerships</span>
        </h2>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Successful Collaborations With the Industry's Best
        </p>
        <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
      </div>

      {/* Scrolling marquee */}
      <div className="overflow-hidden relative w-full">
        {/* Left fade */}
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        <div ref={trackRef} className="flex items-center py-4" style={{ willChange: "transform" }}>
          {partners.map((partner, i) => (
            <PartnerLogo key={`${partner.name}-${i}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

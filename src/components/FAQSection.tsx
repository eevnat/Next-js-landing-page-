import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Tab = "course" | "delivery" | "misc";

const tabs: { id: Tab; label: string }[] = [
  { id: "course", label: "About the Course" },
  { id: "delivery", label: "About the Delivery" },
  { id: "misc", label: "Miscellaneous" },
];

const faqData: Record<Tab, { q: string; a: string }[]> = {
  course: [
    {
      q: "What types of corporate training programs does Accredian offer?",
      a: "Accredian offers a wide range of corporate training programs including technology, leadership, data science, AI/ML, product management, and domain-specific courses — all customized to your organization's needs.",
    },
    {
      q: "What domain specializations are available?",
      a: "We cover specializations across Product & Innovation, Gen AI, Leadership, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation Lab.",
    },
    {
      q: "Are the courses certified?",
      a: "Yes, all programs come with industry-recognized certifications that validate your team's expertise and contribute to professional development.",
    },
  ],
  delivery: [
    {
      q: "How are the training sessions delivered?",
      a: "Our programs are delivered through a flexible hybrid model — live online sessions, self-paced modules, in-person workshops, and blended formats to suit enterprise schedules.",
    },
    {
      q: "What is the typical duration of a training program?",
      a: "Program durations range from intensive 2-day workshops to comprehensive 6-month learning journeys depending on the depth of the curriculum.",
    },
    {
      q: "Can training be customized for our team size?",
      a: "Absolutely. We design programs for teams of all sizes — from small focused groups to large enterprise-wide rollouts with dedicated support.",
    },
  ],
  misc: [
    {
      q: "How do I get started with Accredian Enterprise?",
      a: "Simply click the 'Enquire Now' button and our enterprise solutions team will get in touch within 24 hours to understand your requirements.",
    },
    {
      q: "Do you provide post-training support?",
      a: "Yes, we offer ongoing mentorship, community access, and resource libraries to ensure sustained learning outcomes after program completion.",
    },
    {
      q: "Is there a minimum team size required?",
      a: "We accommodate teams of all sizes. Whether you have 5 or 5,000 employees, we tailor a solution that works for you.",
    },
  ],
};

function AccordionItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-3 transition-all duration-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200 gap-4"
        aria-expanded={open}
      >
        <span className="text-gray-800 font-medium text-sm sm:text-base">
          {item.q}
        </span>
        <span className="text-blue-600 flex-shrink-0">
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-5 pb-4 pt-1 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState<Tab>("course");

  return (
    <section id="faqs" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Frequently Asked{" "}
            <span className="text-blue-600">Questions</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tab Sidebar */}
          <div className="flex flex-row lg:flex-col gap-2 lg:w-52 flex-shrink-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-xl text-sm font-medium text-left whitespace-nowrap transition-all duration-200 border ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="flex-1">
            {faqData[activeTab].map((item, i) => (
              <AccordionItem key={i} item={item} />
            ))}

            {/* Enquire CTA */}
            <div className="mt-8 text-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

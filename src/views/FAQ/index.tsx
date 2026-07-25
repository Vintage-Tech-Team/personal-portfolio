"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What services do you offer?",
    answer:
      "I offer full-stack web development, AI/ML integration, custom software solutions, and technical consulting. This includes building responsive web applications with React/Next.js, developing REST APIs and microservices, implementing AI agents and chatbots, and cloud infrastructure setup with AWS.",
  },
  {
    id: 2,
    question: "What is your typical project timeline?",
    answer:
      "Project timelines vary based on complexity. A simple landing page takes 1-2 weeks, while a full-featured web application typically takes 4-8 weeks. For AI integrations and complex systems, expect 6-12 weeks. I provide detailed timelines after understanding your specific requirements.",
  },
  {
    id: 3,
    question: "Do you work with startups and small businesses?",
    answer:
      "Absolutely! I love working with startups and small businesses. I understand budget constraints and can offer flexible engagement models - from MVP development to full-scale applications. My goal is to help you build a solid technical foundation for growth.",
  },
  {
    id: 4,
    question: "What is your pricing structure?",
    answer:
      "I offer both hourly and project-based pricing depending on the scope. For ongoing work, I charge hourly rates. For well-defined projects, I provide fixed quotes. Every engagement starts with a free consultation to understand your needs and provide an accurate estimate.",
  },
  {
    id: 5,
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "Yes, I offer ongoing support and maintenance packages. This includes bug fixes, security updates, performance optimization, and feature enhancements. I can also provide training for your team to manage the application independently.",
  },
  {
    id: 6,
    question: "What technologies do you specialize in?",
    answer:
      "My core stack includes Next.js, React, TypeScript, Node.js, Python, and AWS. For AI/ML, I work with OpenAI, LangChain, and various LLM frameworks. I also have experience with PostgreSQL, MongoDB, Docker, and modern DevOps practices.",
  },
];

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div
      className="group opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
    >
      <div
        className={cn(
          "glass-card",
          isOpen
            ? "border-cyan-500/20 shadow-lg shadow-cyan-500/5"
            : "hover:border-white/15"
        )}
      >
        {/* Question Header */}
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-2xl"
        >
          <div className="flex items-center gap-4">
            {/* Number badge */}
            <div className="bg-white/[0.05] border border-white/10 text-cyan-400 font-mono text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
              {item.id}
            </div>
            <h3 id={`faq-question-${item.id}`} className="text-white font-medium text-base sm:text-lg transition-colors duration-300">
              {item.question}
            </h3>
          </div>
          <div
            className={cn(
              "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
              isOpen
                ? "bg-cyan-500/20 text-cyan-400"
                : "bg-white/5 text-gray-400 group-hover:text-white"
            )}
          >
            <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", isOpen && "rotate-180")} />
          </div>
        </button>

        {/* Answer Content — CSS grid accordion */}
        <div
          id={`faq-answer-${item.id}`}
          role="region"
          aria-labelledby={`faq-question-${item.id}`}
          className="grid transition-[grid-template-rows] duration-300 ease-in-out"
          style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
              <div className="pl-10 border-l-2 border-cyan-500/30">
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="relative overflow-hidden">
      <section className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="mb-10 lg:mb-12 opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">Common questions</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <FAQAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
              index={index}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="mt-12 text-center opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 glass-card">
            <MessageCircle className="w-8 h-8 text-cyan-400" />
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold">
                Still have questions?
              </p>
              <p className="text-gray-400 text-sm">
                Feel free to reach out directly
              </p>
            </div>
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-cyan-700 to-violet-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(FAQ);

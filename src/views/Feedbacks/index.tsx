import { Quote } from "lucide-react";
import Image from "next/image";
import { testimonials } from "@/utils";
import { SectionWrapper } from "@/hoc";

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  company: string;
  image: string;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) {
    return (parts[0]?.[0] ?? "").toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const TestimonialCard = ({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) => {
  const displayName = testimonial.author || "Anonymous";
  const metaLine = [testimonial.position, testimonial.company]
    .filter(Boolean)
    .join(" at ");
  const initials = getInitials(testimonial.author);

  return (
    <div
      className="break-inside-avoid mb-6 opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100"
      style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}
    >
      <div className="glass-card glass-card-hover p-6 group">
        {/* Quote section */}
        <div className="mb-4">
          <Quote className="w-6 h-6 text-cyan-400/30" />
        </div>
        <p className="text-gray-200 text-sm leading-relaxed font-light">
          {testimonial.quote}
        </p>

        {/* Author section */}
        <div className="mt-5 pt-4 flex items-center gap-3 border-t border-white/[0.06]">
          {testimonial.image ? (
            <Image
              src={testimonial.image}
              alt={displayName}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-300 font-semibold text-xs">
                {initials}
              </span>
            </div>
          )}
          <div className="min-w-0">
            <p className="text-white font-medium text-sm">{displayName}</p>
            {metaLine && (
              <p className="text-gray-400 text-xs truncate">{metaLine}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Feedbacks = () => {
  return (
    <div className="relative">
      <div className="relative z-10">
        <div className="mb-8 pt-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
            <p className="sectionSubText mb-0">What others say</p>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Testimonials
          </h2>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>

        <div className="columns-1 md:columns-2 gap-6 pb-10">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.author}-${index}`}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "feedbacks");

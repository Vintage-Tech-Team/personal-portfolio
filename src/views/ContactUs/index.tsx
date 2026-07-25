import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";

import ContactForm from "@/components/ContactForm";
import { SectionWrapper } from "@/hoc";
import { cn } from "@/lib/utils";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/hammad3912",
    icon: Github,
    color: "group-hover:text-white",
    bgHover: "group-hover:bg-white/10",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/hammad-ul-hasan-8ba346124/",
    icon: Linkedin,
    color: "group-hover:text-cyan-400",
    bgHover: "group-hover:bg-cyan-400/10",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/923049122003",
    icon: ({ className }: { className?: string }) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    color: "group-hover:text-cyan-400",
    bgHover: "group-hover:bg-cyan-400/10",
  },
] as const;

const Contact = () => {
  return (
    <div className="relative w-full">
      {/* Section Header */}
      <div className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500/50" />
          <p className="sectionSubText mb-0">Get in touch</p>
          <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
        </div>
      </div>
      <div className="opacity-0 animate-fade-in-up motion-reduce:animate-none motion-reduce:opacity-100" style={{ animationDelay: "0.05s", animationFillMode: "forwards" }}>
        <h2 className="sectionHeadText bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="mt-4 h-px w-32 bg-gradient-to-r from-cyan-500/50 to-transparent" />
      </div>

      <p className="mt-4 mb-10 text-gray-400 text-base sm:text-lg max-w-2xl">
        Have a project in mind or just want to say hello? Fill out the form or
        reach out through any of the channels below.
      </p>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Card -- spans 2 columns */}
        <div
          className="lg:col-span-2 glass-card glass-card-hover rounded-2xl p-6 lg:p-8 opacity-0 animate-fade-in-right motion-reduce:animate-none motion-reduce:opacity-100"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          <div className="mb-6">
            <h3 className="font-heading text-xl font-bold text-white">
              Send a Message
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Fill out the form below and I will get back to you within 24
              hours.
            </p>
          </div>
          <ContactForm />
        </div>

        {/* Right column -- stacked info cards */}
        <div className="flex flex-col gap-6">
          {/* Email Card */}
          <a
            href="mailto:hammad391200@gmail.com"
            className="glass-card glass-card-hover rounded-2xl p-6 lg:p-8 group cursor-pointer block opacity-0 animate-fade-in-left motion-reduce:animate-none motion-reduce:opacity-100"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Mail className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h4 className="font-heading text-sm font-semibold text-white">
                  Email
                </h4>
                <p className="text-xs text-gray-400">Drop me a line</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 font-mono group-hover:text-cyan-300 transition-colors truncate">
              hammad391200@gmail.com
            </p>
          </a>

          {/* Social Links Card */}
          <div
            className="glass-card glass-card-hover rounded-2xl p-6 lg:p-8 opacity-0 animate-fade-in-left motion-reduce:animate-none motion-reduce:opacity-100"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h4 className="font-heading text-sm font-semibold text-white">
                  Socials
                </h4>
                <p className="text-xs text-gray-400">Connect with me</p>
              </div>
            </div>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className={cn(
                      "group flex items-center justify-center w-11 h-11 rounded-xl",
                      "bg-white/5 border border-white/10 text-gray-400",
                      "hover:border-white/20 transition-all duration-300",
                      link.bgHover,
                      link.color
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Location Card */}
          <div
            className="glass-card glass-card-hover rounded-2xl p-6 lg:p-8 opacity-0 animate-fade-in-left motion-reduce:animate-none motion-reduce:opacity-100"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h4 className="font-heading text-sm font-semibold text-white">
                  Location
                </h4>
                <p className="text-sm text-gray-400">
                  Remote Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

import React from "react";
import ContactForm from "@/components/ContactForm";
import { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const BASE_URL = "https://hammadulhasan.com";

const CONTACT_TITLE = "Contact Hammad ul Hasan — Full Stack Engineer";
const CONTACT_DESCRIPTION =
  "Hiring a full-stack JavaScript engineer? Based in Lahore, working remotely worldwide. Get in touch about your project or position.";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    url: `${BASE_URL}/contact`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
  },
};

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "+92 304 912 2003",
    href: "tel:+923049122003",
    color: "cyan",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hammad391200@gmail.com",
    href: "mailto:hammad391200@gmail.com",
    color: "violet",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lahore · Remote Worldwide",
    href: null,
    color: "emerald",
  },
] as const;

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/hammad3912",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/hammad-ul-hasan-8ba346124/",
    icon: Linkedin,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/923049122003",
    icon: ({ className }: { className?: string }) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
] as const;

const colorStyles: Record<string, { iconBg: string; iconBorder: string; iconText: string }> = {
  cyan: {
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/20",
    iconText: "text-emerald-400",
  },
  violet: {
    iconBg: "bg-amber-500/10",
    iconBorder: "border-amber-500/20",
    iconText: "text-amber-400",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/20",
    iconText: "text-emerald-400",
  },
};

function ContactUs() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Hammad ul Hasan — Full Stack Engineer",
    description: CONTACT_DESCRIPTION,
    url: `${BASE_URL}/contact`,
    mainEntity: {
      "@id": `${BASE_URL}/#person`,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative min-h-screen overflow-hidden bg-black-200">
        {/* Background ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/[0.04] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/[0.04] rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 py-24 lg:py-32">
          {/* Page header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-emerald-500/50" />
              <p className="font-mono text-xs sm:text-sm text-gray-400 uppercase tracking-[0.2em]">
                Get in touch
              </p>
              <div className="h-px w-16 bg-gradient-to-r from-emerald-500/50 to-transparent" />
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-transparent">
              Contact Me
            </h1>
            <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
              Have a project in mind or want to collaborate? I&apos;d love to
              hear from you.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* Left: Contact info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact details */}
              <div className="space-y-3">
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon;
                  const colors = colorStyles[item.color];
                  const Wrapper = item.href ? "a" : "div";
                  const wrapperProps = item.href
                    ? { href: item.href, className: "group" }
                    : {};

                  return (
                    <Wrapper
                      key={item.label}
                      {...(wrapperProps as any)}
                    >
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300">
                        <div
                          className={`w-11 h-11 rounded-lg ${colors.iconBg} border ${colors.iconBorder} flex items-center justify-center shrink-0`}
                        >
                          <Icon className={`w-5 h-5 ${colors.iconText}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-gray-400 mb-0.5">
                            {item.label}
                          </p>
                          <p className="text-sm text-gray-300 font-mono truncate">
                            {item.value}
                          </p>
                        </div>
                        {item.href && (
                          <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0" />
                        )}
                      </div>
                    </Wrapper>
                  );
                })}
              </div>

              {/* Social links */}
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                  Find me online
                </p>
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
                        className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <Icon className="w-[18px] h-[18px]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="mb-8">
                  <h2 className="font-heading text-xl font-bold text-white">
                    Send a Message
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Fill out the form and I&apos;ll get back to you within 24
                    hours.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactUs;

import { Mail, Phone, Camera, X } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import ContactForm from "./contacts/ContactForm";

export default function Contact() {
  return (
    <section
      id="contact-section"
      className="relative w-full bg-background py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
          {/* Left: intro + details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
                Get In Touch
              </span>

              <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none">
                Let&apos;s build something worth shipping.
              </h2>

              <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-md">
                Tell us about your project and timeline. We reply within one
                business day — no automated runaround.
              </p>
            </div>

            <div className="mt-12 lg:mt-0 space-y-4">
              <a
                href="mailto:hello@nirmaanwebstudio.com"
                className="group flex items-center gap-3 text-base md:text-lg font-medium w-fit"
              >
                <Mail className="w-5 h-5 text-muted-foreground" />
                <span className="relative">
                  hello@nirmaanwebstudio.com
                  <span className="absolute left-0 -bottom-0.5 h-px w-full bg-foreground scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                </span>
              </a>

              <a
                href="tel:+910000000000"
                className="group flex items-center gap-3 text-base md:text-lg font-medium w-fit"
              >
                <Phone className="w-5 h-5 text-muted-foreground" />
                <span className="relative">
                  +91 00000 00000
                  <span className="absolute left-0 -bottom-0.5 h-px w-full bg-foreground scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                </span>
              </a>

              <div className="flex items-center gap-5 pt-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Camera className="w-5 h-5" />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

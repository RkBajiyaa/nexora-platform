import type { Metadata } from "next";
import { Mail, Phone, Send, MessageCircle, MapPin, type LucideIcon } from "lucide-react";
import { contactChannels, officeInfo } from "@/data/contact";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Contact | Nexora",
  description: "Get in touch with the Nexora support team.",
};

const icons: Record<string, LucideIcon> = { Mail, Phone, Send, MessageCircle };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-16">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Secure communication lines"
        description="Whether you have a question about a product or need account support, we're here to help."
      />

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {contactChannels.map((channel) => {
            const Icon = icons[channel.icon];
            return (
              <a
                key={channel.label}
                href={channel.href}
                className="glass-panel flex items-center gap-4 rounded-xl p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-label-sm uppercase tracking-wide text-on-surface-variant">
                    {channel.label}
                  </p>
                  <p className="text-body-md font-medium text-on-surface">{channel.value}</p>
                </div>
              </a>
            );
          })}

          <div className="glass-panel space-y-3 rounded-xl p-5">
            <p className="text-label-sm uppercase tracking-wide text-on-surface-variant">
              Support Hours
            </p>
            <p className="text-body-md text-on-surface">{officeInfo.hoursWeekday}</p>
            <p className="text-body-md text-on-surface-variant">
              Weekends: {officeInfo.hoursWeekend}
            </p>
          </div>

          <div className="glass-panel flex items-start gap-3 rounded-xl p-5">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <p className="text-body-md text-on-surface-variant">{officeInfo.address}</p>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

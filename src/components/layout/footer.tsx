import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { NewsletterForm } from "@/components/layout/newsletter-form";

const legalLinks = [
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Risk Disclaimer", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-container-lowest">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
                <TrendingUp className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold text-on-surface">Nexora</span>
            </Link>
            <p className="mt-4 text-body-md text-on-surface-variant">
              Managed digital asset yield products, built with clear terms and transparent reporting.
            </p>
          </div>

          <div>
            <h4 className="font-display text-label-md font-semibold uppercase tracking-wide text-on-surface">
              Platform
            </h4>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-label-md font-semibold uppercase tracking-wide text-on-surface">
              Legal
            </h4>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-body-md text-on-surface-variant transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-label-md font-semibold uppercase tracking-wide text-on-surface">
              Stay Updated
            </h4>
            <p className="mt-4 text-body-md text-on-surface-variant">
              Product updates and platform announcements, occasionally.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-label-md text-on-surface-variant md:flex-row">
          <p>&copy; {new Date().getFullYear()} Nexora. All rights reserved.</p>
          <p className="text-center md:text-right">
            Digital asset investments carry risk, including possible loss of principal. Review the Risk
            Disclaimer before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}

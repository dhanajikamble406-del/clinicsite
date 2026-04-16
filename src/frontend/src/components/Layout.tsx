import { Header } from "@/components/Header";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      {/* Spacer for fixed header */}
      <div className="h-16 md:h-18 flex-shrink-0" aria-hidden="true" />
      <main className="flex-1 w-full">{children}</main>
      <footer className="bg-card border-t border-border/50 pt-10 pb-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Clinic contact details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 pb-8 border-b border-border/40">
            <div>
              <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1.5">
                Address
              </div>
              <p className="text-sm text-foreground font-medium leading-snug">
                123 Medical Center Drive
              </p>
              <p className="text-sm text-muted-foreground">
                Healthcare City, HC 12345
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1.5">
                Phone
              </div>
              <a
                href="tel:+15551234567"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                +1 (555) 123-4567
              </a>
            </div>
            <div>
              <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1.5">
                Opening Hours
              </div>
              <p className="text-sm text-foreground font-medium">
                Mon – Fri: 8AM – 6PM
              </p>
              <p className="text-sm text-muted-foreground">Sat: 9AM – 4PM</p>
            </div>
          </div>
          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-foreground">
                MediCare Clinic
              </span>
              . All rights reserved.
            </span>
            <span>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck,
  Heart,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

const REASONS = [
  {
    icon: UserCheck,
    title: "Experienced Physician",
    description:
      "Dr. Carter brings 15+ years of clinical expertise across a broad range of medical conditions, ensuring confident, evidence-based care.",
  },
  {
    icon: Heart,
    title: "Patient-Focused Care",
    description:
      "Your health goals drive every decision we make. We take time to listen, explain, and involve you fully in your treatment.",
  },
  {
    icon: Sparkles,
    title: "Clean & Modern Facility",
    description:
      "Our clinic maintains the highest hygiene standards with modern equipment, creating a safe and comfortable environment.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted by Thousands",
    description:
      "Over 5,000 patients have chosen MediCare Clinic. Our strong reputation is built on consistent results and genuine care.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Appointments",
    description:
      "Book appointments via WhatsApp, phone, or walk-in. Minimal wait times and flexible scheduling make healthcare accessible.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="bg-muted/30 section-padding"
      data-ocid="why_choose_us.section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 font-medium">
            Why Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground mb-3">
            Why Choose MediCare Clinic?
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            We go beyond treating symptoms — we build long-term relationships
            grounded in trust, expertise, and genuine commitment to your health.
          </p>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="why_choose_us.list"
        >
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            const isLast = i === REASONS.length - 1 && REASONS.length % 3 !== 0;
            return (
              <div
                key={reason.title}
                className={`card-elevated flex flex-col gap-4 hover:shadow-md hover:-translate-y-0.5 transition-smooth group${
                  isLast ? " sm:col-span-2 lg:col-span-1" : ""
                }`}
                data-ocid={`why_choose_us.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-smooth">
                  <Icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-foreground text-lg mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

const HIGHLIGHTS = [
  "Board-certified general practitioner",
  "15+ years of clinical experience",
  "Compassionate, patient-focused approach",
  "Serving families across the metro area",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-muted/30 section-padding"
      data-ocid="about.section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative flex justify-center md:justify-start order-2 md:order-1">
            <div className="relative w-full max-w-sm">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border/40">
                <img
                  src="/assets/generated/about-clinic.dim_800x600.jpg"
                  alt="MediCare Clinic interior"
                  className="w-full aspect-[4/3] object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-card rounded-xl px-5 py-4 shadow-lg border border-border/50">
                <div className="text-2xl font-bold font-display text-primary">
                  15+
                </div>
                <div className="text-xs text-muted-foreground font-medium">
                  Years of Service
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 md:order-2">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 font-medium">
              About Us
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground mb-4 leading-tight">
              Meet Dr. James Carter,
              <br />
              <span className="text-primary">Your Trusted Physician</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              Dr. James Carter founded MediCare Clinic with a single mission: to
              deliver exceptional, personalized healthcare to every patient who
              walks through our doors. With over 15 years of clinical
              experience, Dr. Carter combines deep medical expertise with
              genuine compassion.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Our clinic is designed to make you feel at ease from the moment
              you arrive — clean, modern facilities, minimal wait times, and a
              warm, professional team dedicated to your well-being. Whether it's
              a routine checkup or a complex health concern, we're here for you.
            </p>
            <ul className="space-y-3" data-ocid="about.highlights_list">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-foreground"
                  data-ocid={`about.highlight.${HIGHLIGHTS.indexOf(item) + 1}`}
                >
                  <CheckCircle2
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

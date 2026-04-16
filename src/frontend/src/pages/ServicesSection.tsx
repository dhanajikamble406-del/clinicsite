import { Badge } from "@/components/ui/badge";
import { Activity, ClipboardList, Siren, Stethoscope } from "lucide-react";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Consultation",
    description:
      "Comprehensive one-on-one consultations for all ages. We listen carefully, diagnose accurately, and provide personalized treatment plans tailored to your health needs.",
  },
  {
    icon: ClipboardList,
    title: "Routine Checkups",
    description:
      "Preventive care and annual health screenings to keep you in optimal shape. Early detection is the best medicine — stay ahead of potential health issues.",
  },
  {
    icon: Activity,
    title: "Specialized Treatments",
    description:
      "Advanced treatment protocols for chronic conditions, minor procedures, and targeted therapies — all delivered in our fully equipped clinical setting.",
  },
  {
    icon: Siren,
    title: "Emergency Care",
    description:
      "Fast, responsive care for urgent medical situations during clinic hours. Walk-ins welcome — your safety is our top priority.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-background section-padding"
      data-ocid="services.section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 font-medium">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground mb-3">
            Comprehensive Care for Every Need
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            From preventive care to emergency services, MediCare Clinic offers a
            full spectrum of medical services to keep your family healthy.
          </p>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="services.list"
        >
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="card-elevated flex flex-col gap-4 hover:shadow-md hover:-translate-y-0.5 transition-smooth group"
                data-ocid={`services.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-smooth">
                  <Icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-foreground text-lg mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  className="mt-auto text-sm font-semibold text-primary hover:text-primary/80 transition-smooth text-left flex items-center gap-1 group/link"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  data-ocid={`services.learn_more.${i + 1}`}
                >
                  Book this service
                  <span className="group-hover/link:translate-x-1 transition-smooth">
                    →
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 Health Avenue, Suite 200\nMetro City, ST 12345",
    link: "https://maps.google.com/?q=123+Health+Avenue+Metro+City",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 987-6543",
    link: "tel:+15559876543",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@medicareclinic.com",
    link: "mailto:hello@medicareclinic.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 8am – 6pm\nSat: 9am – 2pm",
    link: null,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-background section-padding"
      data-ocid="contact.section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 font-medium">
            Contact Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground mb-3">
            Get in Touch
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Ready to take the next step in your health journey? Reach out and
            we'll get you scheduled at the earliest convenience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact info cards */}
          <div
            className="grid sm:grid-cols-2 gap-4"
            data-ocid="contact.info_list"
          >
            {CONTACT_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="card-elevated flex flex-col gap-3"
                  data-ocid={`contact.info.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      {item.label}
                    </div>
                    {item.link ? (
                      <a
                        href={item.link}
                        target={
                          item.link.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.link.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-sm font-medium text-foreground hover:text-primary transition-smooth whitespace-pre-line"
                        data-ocid={`contact.info_link.${i + 1}`}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-foreground whitespace-pre-line">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA card */}
          <div
            className="bg-gradient-to-br from-primary to-accent rounded-2xl p-8 text-white shadow-lg flex flex-col gap-6"
            data-ocid="contact.cta_card"
          >
            <div>
              <h3 className="text-2xl font-bold font-display mb-2">
                Book Your Appointment
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                The fastest way to reach us is via WhatsApp or phone. We
                typically respond within minutes during business hours.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold w-full transition-smooth"
                onClick={() =>
                  window.open(
                    "https://wa.me/15559876543?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment",
                    "_blank",
                  )
                }
                data-ocid="contact.whatsapp_button"
              >
                <MessageCircle size={18} className="mr-2" />
                Chat on WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-semibold w-full transition-smooth bg-transparent"
                onClick={() => {
                  window.location.href = "tel:+15559876543";
                }}
                data-ocid="contact.call_button"
              >
                <Phone size={18} className="mr-2" />
                Call +1 555 987 6543
              </Button>
            </div>

            <div className="border-t border-white/20 pt-4 text-white/60 text-xs">
              Emergency? Please call or visit the nearest emergency room
              immediately.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

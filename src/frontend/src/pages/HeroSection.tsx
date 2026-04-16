import { Button } from "@/components/ui/button";
import { ArrowDown, MessageCircle, Phone } from "lucide-react";

export function HeroSection() {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-primary to-accent min-h-[92vh] flex items-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Decorative background shapes */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
        {/* Text content */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
            Accepting New Patients
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-5">
            Trusted Healthcare
            <br />
            <span className="text-white/80">for You and</span>{" "}
            <span className="text-white">Your Family</span>
          </h1>

          <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
            Compassionate, expert medical care delivered in a clean, comfortable
            environment. Dr. James Carter and our team are here for every step
            of your health journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-7 py-3 shadow-lg transition-smooth"
              onClick={() =>
                window.open(
                  "https://wa.me/15559876543?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment",
                  "_blank",
                )
              }
              data-ocid="hero.book_whatsapp_button"
            >
              <MessageCircle size={18} className="mr-2" />
              Book via WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/50 text-white hover:bg-white/10 font-semibold text-base px-7 py-3 transition-smooth bg-transparent"
              onClick={() => {
                window.location.href = "tel:+15559876543";
              }}
              data-ocid="hero.call_now_button"
            >
              <Phone size={18} className="mr-2" />
              Call Now
            </Button>
          </div>

          {/* Stats row */}
          <div className="mt-12 flex flex-wrap gap-8 justify-center md:justify-start">
            {[
              { value: "15+", label: "Years Experience" },
              { value: "5,000+", label: "Patients Served" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="text-2xl font-bold font-display text-white">
                  {stat.value}
                </div>
                <div className="text-white/65 text-xs font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="flex-shrink-0 hidden md:flex items-center justify-center">
          <div className="relative w-72 lg:w-80 xl:w-96 aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
            <img
              src="/assets/generated/hero-doctor.dim_600x600.jpg"
              alt="Dr. James Carter, MediCare Clinic"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
            <div className="absolute -bottom-4 -right-4 bg-card rounded-xl px-4 py-3 shadow-lg border border-border/50 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone size={14} className="text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">
                  Call us anytime
                </div>
                <div className="text-sm font-semibold text-foreground">
                  +1 555 987 6543
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-smooth animate-bounce"
        onClick={scrollToServices}
        aria-label="Scroll to services"
        data-ocid="hero.scroll_down_button"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
}

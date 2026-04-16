import { Layout } from "@/components/Layout";
import { AboutSection } from "@/pages/AboutSection";
import { ContactSection } from "@/pages/ContactSection";
import { HeroSection } from "@/pages/HeroSection";
import { ServicesSection } from "@/pages/ServicesSection";
import { WhyChooseUsSection } from "@/pages/WhyChooseUsSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ContactSection />
    </Layout>
  );
}

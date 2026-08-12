import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { ContactForm } from "@/components/sections/contact-form";
import { CtaBand } from "@/components/sections/cta-band";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Reviews } from "@/components/sections/reviews";
import { ServiceArea } from "@/components/sections/service-area";
import { Services } from "@/components/sections/services";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <Gallery />
        <WhyChooseUs />
        <Reviews />
        <About />
        <Process />
        <ServiceArea />
        <CtaBand />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

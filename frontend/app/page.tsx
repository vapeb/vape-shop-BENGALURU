import { Header } from "@/components/sections/Header";
import { HeroBannerAndIntro } from "@/components/sections/HeroBannerAndIntro";
import { DeliveryZones } from "@/components/sections/DeliveryZones";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { AboutAndTrust } from "@/components/sections/AboutAndTrust";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqAndContact } from "@/components/sections/FaqAndContact";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Header />
      <main className="flex-1">
        <HeroBannerAndIntro />
        <DeliveryZones />
        <ProductCatalog />
        <AboutAndTrust />
        <Testimonials />
        <FaqAndContact />
      </main>
      <Footer />
    </div>
  );
}

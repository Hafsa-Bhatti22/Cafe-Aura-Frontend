import AnimatedHero from "./components/AnimatedHero";
import OurStory from "./components/OurStory";
import ProductCarousel from "./components/ProductCarousel";
import ReservationForm from "./components/ReservationForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-espresso overflow-hidden">
      {/* The Hero is immediately visible at the top, so we let it stay static */}
      <AnimatedHero />
      
      {/* These subsequent sections will fade and slide up gracefully when scrolled into view */}
      <div className="animate-on-scroll">
        <OurStory />
      </div>
      
      <div className="animate-on-scroll">
        <ProductCarousel />
      </div>
      
      <div className="animate-on-scroll">
        <ReservationForm />
      </div>
    </main>
  );
}

import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import MenuSection from "@/components/menu/MenuSection";
import Reservation from "@/components/reservation/Reservation";
import Offers from "@/components/offers/Offers";
import Catering from "@/components/catering/Catering";
import Reviews from "@/components/reviews/Reviews";
import Gallery from "@/components/gallery/Gallery";
import BranchFinder from "@/components/contact/BranchFinder";
import Contact from "@/components/contact/Contact";
import Careers from "@/components/careers/Careers";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 3D Hero Scene & Intro overlays */}
      <Hero />

      {/* About Us section */}
      <About />

      {/* Digital Menu tabs and filtering system */}
      <MenuSection />

      {/* Booking and reservations */}
      <Reservation />

      {/* Animated deals and promos */}
      <Offers />

      {/* Catering and private events bookings */}
      <Catering />

      {/* Testimonial slider reviews */}
      <Reviews />

      {/* Grid photography gallery */}
      <Gallery />

      {/* Interactive locations directory card */}
      <BranchFinder />

      {/* Office contact card details and feedback forms */}
      <Contact />

      {/* Recruitment hiring banner */}
      <Careers />
    </div>
  );
}

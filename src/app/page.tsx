import HeroSection from '@/components/HeroSection/HeroSection';
import Footer from '@/components/Footer/Footer';
import Header from "@/components/Header/Header";
import ReviewsSlider from "@/components/ReviewsSlider/ReviewsSlider";

export default function Home() {
  return (

    <main className="main-content">
      <section className="page-section header-hero-section">
        <Header />
        <HeroSection />
      </section>
      <section className="ReviewsSlider">
        <ReviewsSlider />
        <Footer />
      </section>
      
    </main>

  );
}
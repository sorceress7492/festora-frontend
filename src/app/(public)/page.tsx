import HeroSection from "@/components/home/HeroSection";
import SearchBanner from "@/components/common/SearchBanner";
import CategorySection from "@/components/home/CategorySection";
import VenueSection from "@/components/home/VenueSection";

import MediaBannerSection from "@/components/home/MediaBannerSection";
import FeaturedVideoSection from "@/components/home/FeaturedVideoSection";
import ReviewSection from "@/components/home/ReviewSection";
import LatestMediaSection from "@/components/home/LatestMediaSection";

import Footer from "@/components/layouts/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <SearchBanner
        title="Your Wedding, Your Way"
        backgroundImage="/searchbanner3.jpg"
      />

      <CategorySection />

      <MediaBannerSection />
      <FeaturedVideoSection />
      <ReviewSection />
      <LatestMediaSection />

      <Footer />
    </>
  );
}

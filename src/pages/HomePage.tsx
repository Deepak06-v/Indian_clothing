import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySection } from '../components/home/CategorySection';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { HeritageStorySection } from '../components/home/HeritageStorySection';
import { CraftSection } from '../components/home/CraftSection';
import { NewArrivalsSection } from '../components/home/NewArrivalsSection';
import { EditorialLookbookSection } from '../components/home/EditorialLookbookSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Visually striking editorial hero */}
      <HeroSection />

      {/* 2. Shop by category with Indian architectural arches */}
      <CategorySection />

      {/* 3. Featured collection (4-6 heritage creations) */}
      <FeaturedSection />

      {/* 4. Heritage Story Section - The Soul of Rajalaxmi Showroom */}
      <HeritageStorySection />

      {/* 5. Shop by Craft traditions (Banarasi, Chikankari, etc.) */}
      <CraftSection />

      {/* 6. New arrivals */}
      <NewArrivalsSection />

      {/* 7. Fashion Editorial lookbook */}
      <EditorialLookbookSection />

      {/* 8. Worn with love testimonials */}
      <TestimonialsSection />

      {/* 9. Gazette Newsletter */}
      <NewsletterSection />
    </div>
  );
};

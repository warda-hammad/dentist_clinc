import Hero from '@/components/sections/Hero';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ServicesGrid from '@/components/sections/ServicesGrid';
import SmileGallery from '@/components/sections/SmileGallery';
import ReviewsCarousel from '@/components/sections/ReviewsCarousel';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <WhyChooseUs />

      {/* Quick CTA Stripe */}
      <section className="bg-teal-600 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-2">Emergency Dental Care</h3>
            <p className="text-teal-100">Same-day appointments available for urgent cases.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/contact" className="px-8 py-3 bg-white text-teal-700 font-bold rounded-full hover:bg-gray-100 transition-colors">
              Call Now
            </Link>
          </div>
        </div>
      </section>

      <ServicesGrid />
      <SmileGallery />

      <ReviewsCarousel />
    </div>
  );
}

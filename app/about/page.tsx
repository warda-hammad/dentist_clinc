import TeamGrid from '@/components/sections/TeamGrid';
import ReviewsCarousel from '@/components/sections/ReviewsCarousel';
import Image from 'next/image';

export const metadata = {
    title: 'About Us | DentalCare',
    description: 'Learn about our history and meet our expert dental team.',
};

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Clinic History / Intro */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/hero-1.png"
                                alt="Clinic Interior"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="lg:w-1/2">
                            <h4 className="text-teal-600 font-bold uppercase tracking-widest mb-2">Our Story</h4>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">Redefining Dental Care</h1>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Established in 2010, DentalCare was founded with a simple mission: to provide world-class dental services in an environment that feels more like a wellness center than a clinic.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                We have grown from a small practice to a state-of-the-art facility, serving thousands of happy patients. Our commitment to technology and patient comfort remains unchanged.
                            </p>

                            <div className="grid grid-cols-3 gap-8 text-center border-t border-gray-100 pt-8">
                                <div>
                                    <span className="block text-3xl font-bold text-navy-900">15+</span>
                                    <span className="text-sm text-gray-500">Years Experience</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-navy-900">5k+</span>
                                    <span className="text-sm text-gray-500">Happy Patients</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-navy-900">20+</span>
                                    <span className="text-sm text-gray-500">Awards Won</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <TeamGrid />
            <ReviewsCarousel />
        </div>
    );
}

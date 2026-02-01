import SmileGallery from '@/components/sections/SmileGallery';
import Image from 'next/image';

export const metadata = {
    title: 'Smile Gallery | DentalCare',
    description: 'See the amazing transformations of our patients.',
};

const galleryImages = [
    '/images/hero-3.png',
    '/images/after.png',
    '/images/hero-2.png',
    '/images/hero-1.png',
    // Reusing existing images as placeholders for the grid
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen pt-20">
            <div className="bg-navy-900 py-20 text-center text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Smile Gallery</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto">
                        We take pride in every smile we transform. Browse our gallery to see real results from real patients.
                    </p>
                </div>
            </div>

            <SmileGallery />

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-navy-900 mb-12 text-center">More Transformations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {galleryImages.map((src, index) => (
                            <div key={index} className="aspect-square relative rounded-xl overflow-hidden group bg-gray-100">
                                <Image
                                    src={src}
                                    alt={`Gallery Image ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white font-bold tracking-widest uppercase text-sm border border-white px-4 py-2">View Case</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

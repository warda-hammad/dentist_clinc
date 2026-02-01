import { ShieldCheck, Sparkles, Smile, Hammer, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata = {
    title: 'Our Services | DentalCare',
    description: 'Comprehensive dental treatments including implants, veneers, and orthodontics.',
};

const detailedServices = [
    {
        id: 'general',
        title: 'General Dentistry',
        icon: HeartPulse,
        content: 'Our general dentistry services are the foundation of good oral health. We provide comprehensive exams, professional cleanings, fluoride treatments, and oral cancer screenings. Regular visits help detect issues early, saving you time and money in the long run.'
    },
    {
        id: 'cosmetic',
        title: 'Cosmetic Dentistry',
        icon: Sparkles,
        content: 'Transform your smile with our cosmetic solutions. We offer professional teeth whitening, porcelain veneers, and composite bonding. Our goal is to give you a smile that boosts your confidence and looks naturally beautiful.'
    },
    {
        id: 'orthodontics',
        title: 'Orthodontics',
        icon: Smile,
        content: 'Straighten your teeth with our modern orthodontic options. We offer traditional braces as well as clear aligners like Invisalign for both teens and adults. Correcting your bite not only improves appearance but also overall oral function.'
    },
    {
        id: 'implants',
        title: 'Dental Implants',
        icon: Hammer,
        content: 'Restore your smile with permanent dental implants. Implants are the gold standard for replacing missing teeth, offering stability and preventing bone loss. Our specialists use guided surgery for precise and comfortable placement.'
    }
];

export default function ServicesPage() {
    return (
        <div className="bg-medical-50 min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">Our Services</h1>
                    <p className="text-lg text-gray-600">
                        We offer a full range of dental treatments under one roof, using the latest technology to ensure your comfort and safety.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    {detailedServices.map((service, index) => (
                        <div key={service.id} id={service.id} className="bg-white rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-start">
                            <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                                <service.icon className="w-8 h-8" />
                            </div>
                            <div className="flex-grow space-y-4">
                                <h2 className="text-3xl font-serif font-bold text-navy-900">{service.title}</h2>
                                <p className="text-gray-600 leading-relaxed text-lg">{service.content}</p>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-500 text-sm mt-4">
                                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal-500" /> Advanced Technology</li>
                                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal-500" /> Expert Specialists</li>
                                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal-500" /> Comfortable Care</li>
                                    <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal-500" /> Follow-up Support</li>
                                </ul>
                                <div className="pt-4">
                                    <Link href="/contact">
                                        <Button>Book Consultation</Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

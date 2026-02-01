import { ArrowRight, Sparkles, Hammer, Smile, HeartPulse } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const services = [
    {
        title: 'General Dentistry',
        description: 'Routine check-ups, cleanings, and fillings to maintain your oral health.',
        icon: HeartPulse,
        link: '/services/general',
        bg: 'bg-blue-50',
        iconColor: 'text-blue-600'
    },
    {
        title: 'Cosmetic Dentistry',
        description: 'Veneers, whitening, and bonding to create your perfect smile.',
        icon: Sparkles,
        link: '/services/cosmetic',
        bg: 'bg-teal-50',
        iconColor: 'text-teal-600'
    },
    {
        title: 'Orthodontics',
        description: 'Braces and clear aligners to straighten teeth and correct bites.',
        icon: Smile,
        link: '/services/orthodontics',
        bg: 'bg-purple-50',
        iconColor: 'text-purple-600'
    },
    {
        title: 'Dental Implants',
        description: 'Permanent solutions for restoring missing teeth and function.',
        icon: Hammer, // Using Hammer as a placeholder for sturdy/construction
        link: '/services/implants',
        bg: 'bg-orange-50',
        iconColor: 'text-orange-600'
    }
];

export default function ServicesGrid() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h4 className="text-teal-600 font-bold uppercase tracking-widest mb-2">Our Services</h4>
                        <h2 className="text-4xl font-serif font-bold text-navy-900">Comprehensive Dental Care</h2>
                    </div>
                    <Link href="/services">
                        <Button variant="outline" className="gap-2">View All Services <ArrowRight className="w-4 h-4" /></Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div key={index} className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-teal-100 flex flex-col h-full">
                            <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.iconColor} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">{service.title}</h3>
                            <p className="text-gray-500 mb-6 flex-grow">{service.description}</p>
                            <div className="mt-auto">
                                <Link href={service.link} className="inline-flex items-center text-teal-600 font-semibold group-hover:gap-2 transition-all">
                                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

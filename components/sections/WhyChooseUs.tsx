import { ShieldCheck, Stethoscope, Clock, Award } from 'lucide-react';

const features = [
    {
        icon: Stethoscope,
        title: 'Expert Doctors',
        description: 'Our team comprises highly capable specialists with years of international experience.'
    },
    {
        icon: ShieldCheck,
        title: 'Modern Tech',
        description: 'We utilize the latest dental technology for precise diagnostics and safe treatments.'
    },
    {
        icon: Award,
        title: 'Certified Clinic',
        description: 'Recognized by ADA and ISO for maintaining the highest standards of hygiene.'
    },
    {
        icon: Clock,
        title: 'Painless Treatment',
        description: 'Advanced anesthesia techniques ensuring a comfortable and anxiety-free experience.'
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-4">Why Choose DentalCare?</h2>
                    <p className="text-gray-600">
                        We combine art and science to create healthy, beautiful smiles in a relaxing environment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl bg-medical-50 border border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-300 text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-50 text-teal-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

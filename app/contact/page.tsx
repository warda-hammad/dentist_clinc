import ContactForm from '@/components/sections/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = {
    title: 'Contact Us | DentalCare',
    description: 'Book your appointment today at DentalCare.',
};

export default function ContactPage() {
    return (
        <div className="bg-medical-50 min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">Get in Touch</h1>
                    <p className="text-lg text-gray-600">
                        Ready to transform your smile? Schedule your visit or contact us for any inquiries.
                        Accepting new patients.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
                                <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-navy-900">Phone</h3>
                                    <p className="text-gray-500">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
                                <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-navy-900">Email</h3>
                                    <p className="text-gray-500">contact@dentalcare.com</p>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4 md:col-span-2">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-navy-900 mb-1">Our Location</h3>
                                        <p className="text-gray-500">123 Dental Avenue, Medical District, NY 10001</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Embed */}
                        <div className="bg-gray-200 rounded-2xl overflow-hidden h-80 shadow-md relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sca!4v1652300000000!5m2!1sen!2sca"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0"
                            />
                        </div>
                    </div>

                    {/* Form */}
                    <div>
                        <div className="bg-navy-900 text-white p-6 rounded-t-2xl">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <Clock className="w-5 h-5 text-teal-400" /> Book Appointment
                            </h3>
                        </div>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
}

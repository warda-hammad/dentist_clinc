import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-navy-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                {/* About */}
                <div>
                    <h3 className="text-2xl font-serif font-bold mb-6">Dental<span className="text-teal-400">Care</span></h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        Providing world-class dental care with a focus on patient comfort and advanced technology. Your smile is our priority.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-navy-800 rounded-full hover:bg-teal-600 transition-colors"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="p-2 bg-navy-800 rounded-full hover:bg-teal-600 transition-colors"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="p-2 bg-navy-800 rounded-full hover:bg-teal-600 transition-colors"><Twitter className="w-5 h-5" /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-4">
                        <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                        <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Our Services</Link></li>
                        <li><Link href="/gallery" className="text-gray-400 hover:text-white transition-colors">Smile Gallery</Link></li>
                        <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Book Appointment</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Contact Us</h4>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3 text-gray-400">
                            <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-1" />
                            <span>123 Dental Avenue,<br />Medical District, NY 10001</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-400">
                            <Phone className="w-5 h-5 text-teal-400 shrink-0" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-400">
                            <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                            <span>contact@dentalcare.com</span>
                        </li>
                    </ul>
                </div>

                {/* Map / Hours */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Opening Hours</h4>
                    <ul className="space-y-2 text-gray-400 mb-6">
                        <li className="flex justify-between"><span>Mon - Fri</span><span>9:00 AM - 7:00 PM</span></li>
                        <li className="flex justify-between"><span>Saturday</span><span>10:00 AM - 4:00 PM</span></li>
                        <li className="flex justify-between"><span>Sunday</span><span className="text-red-400">Closed</span></li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar / Certifications */}
            <div className="border-t border-navy-800 pt-8 mt-8">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2024 Dental Care Clinic. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        {/* Certifications Placeholders */}
                        <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">ADA Member</div>
                        <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">ISO 9001</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export default function ContactForm() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate generic submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        setLoading(false);
        alert('Appointment requested successfully!');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-900">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-900">Phone Number</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none" placeholder="(555) 123-4567" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-900">Service Needed</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none text-navy-800">
                        <option>General Checkup</option>
                        <option>Cosmetic Consultation</option>
                        <option>Orthodontics</option>
                        <option>Implants</option>
                        <option>Emergency</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-900">Preferred Date</label>
                    <input type="date" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none text-navy-800" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-semibold text-navy-900">Message (Optional)</label>
                <textarea className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all outline-none h-32 resize-none" placeholder="Tell us about your dental needs..." />
            </div>

            <Button type="submit" size="lg" className="w-full font-bold text-lg" isLoading={loading}>
                Request Appointment
            </Button>
        </form>
    );
}

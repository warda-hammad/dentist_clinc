'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Smile Gallery', href: '/gallery' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-serif font-bold text-navy-900 tracking-tight">
                            Dental<span className="text-teal-600">Care</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors uppercase tracking-wider"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* CTAs */}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="flex items-center gap-2 text-navy-700">
                            <Phone className="w-4 h-4 text-teal-600" />
                            <span className="text-sm font-semibold">+1 (555) 123-4567</span>
                        </div>
                        <Link href="/contact" className="hidden lg:block">
                            <Button variant="primary" size="sm">
                                Book Appointment
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-navy-900"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-navy-800 hover:text-teal-600"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <hr className="border-gray-100" />
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-navy-700">
                            <Phone className="w-4 h-4 text-teal-600" />
                            <span className="font-semibold">+1 (555) 123-4567</span>
                        </div>
                        <Link href="/contact">
                            <Button className="w-full">Book Now</Button>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

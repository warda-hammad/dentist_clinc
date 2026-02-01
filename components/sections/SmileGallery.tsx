'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowLeftRight } from 'lucide-react';

export default function SmileGallery() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
        if (!isDragging && event.type !== 'click') return; // Only move if dragging or clicking

        // For click-to-move usage or verified dragging
        // Actually simplicity: use range input on top OR calculate position
        // Let's stick to range input overlay for accessibility and simplicity
    };

    const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSliderPosition(Number(e.target.value));
    };

    return (
        <section className="py-20 bg-navy-900 overflow-hidden relative">
            {/* Background decorative blob */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-900/20 blur-3xl rounded-full" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 text-white max-w-2xl mx-auto">
                    <h2 className="text-4xl font-serif font-bold mb-4">Real Results</h2>
                    <p className="text-gray-300">Use the slider to see the transformative power of our cosmetic dentistry treatments.</p>
                </div>

                <div className="max-w-4xl mx-auto bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border-4 border-navy-700 relative aspect-[4/3] md:aspect-[16/9] group">
                    {/* After Image (Background) */}
                    <div className="absolute inset-0">
                        <Image
                            src="/images/after.png"
                            alt="After Treatment"
                            fill
                            className="object-cover"
                        />
                        <span className="absolute top-4 right-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">AFTER</span>
                    </div>

                    {/* Before Image (Foreground - Clipped) */}
                    <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                        <Image
                            src="/images/before.png"
                            alt="Before Treatment"
                            fill
                            className="object-cover"
                        />
                        <span className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">BEFORE</span>
                    </div>

                    {/* Slider Handle Line */}
                    <div
                        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-teal-600">
                            <ArrowLeftRight className="w-4 h-4" />
                        </div>
                    </div>

                    {/* Range Input Trigger */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={sliderPosition}
                        onChange={handleRangeChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                        aria-label="Compare before and after images"
                    />
                </div>
            </div>
        </section>
    );
}

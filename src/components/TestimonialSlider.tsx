import { AnimatePresence, motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { testimonials } from '../data/siteData';

const TestimonialSlider: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [isPaused, nextSlide]);

    return (
        <div
            className="relative max-w-3xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="min-h-[280px] md:min-h-[240px] flex items-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-brand shadow-card p-8 md:p-10 w-full"
                    >
                        {/* Stars */}
                        <div className="flex gap-1 mb-4 justify-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} size={18} className="text-gold fill-gold" />
                            ))}
                        </div>

                        {/* Quote */}
                        <p className="font-heading text-navy text-lg md:text-[22px] italic text-center leading-relaxed mb-6">
                            &ldquo;{testimonials[currentIndex].quote}&rdquo;
                        </p>

                        {/* Client Info */}
                        <div className="text-center">
                            <p className="font-body font-semibold text-navy text-sm">
                                {testimonials[currentIndex].name}
                            </p>
                            <p className="font-body text-charcoal/50 text-xs mt-1">
                                {testimonials[currentIndex].matter}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300
                       ${i === currentIndex ? 'bg-gold w-8' : 'bg-navy/20 hover:bg-navy/40'}`}
                        aria-label={`Go to testimonial ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default TestimonialSlider;

import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import StatCard from '../components/StatCard';
import TestimonialSlider from '../components/TestimonialSlider';
import {
    services,
    stats,
    teamMembers,
    valuePropositions,
} from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

/* ─── Animation Variants ─── */
const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' as const },
    }),
};

const containerVariant = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const Home: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Split h1 into words and animate
            if (h1Ref.current) {
                const text = h1Ref.current.textContent || '';
                const words = text.split(' ');
                h1Ref.current.innerHTML = words
                    .map((word) => `<span class="inline-block overflow-hidden"><span class="hero-word inline-block">${word}</span></span>`)
                    .join(' ');

                gsap.fromTo(
                    '.hero-word',
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.08,
                        ease: 'power3.out',
                    }
                );
            }

            // Subtitle fade in
            if (subtitleRef.current) {
                gsap.fromTo(
                    subtitleRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, delay: 0.6, ease: 'power3.out' }
                );
            }

            // CTA buttons fade in
            if (ctaRef.current) {
                gsap.fromTo(
                    ctaRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, delay: 0.9, ease: 'power3.out' }
                );
            }
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            {/* ─── Hero Section ─── */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80)',
                    }}
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-navy/80" />

                {/* Content */}
                <div className="relative z-10 max-w-content mx-auto px-5 md:px-8 text-center">
                    <span className="font-body text-gold text-xs md:text-sm tracking-[0.25em] uppercase font-semibold mb-6 block">
                        Kuala Lumpur · Established 2006
                    </span>
                    <h1
                        ref={h1Ref}
                        className="font-heading text-h1 text-white font-bold leading-tight mb-6"
                    >
                        Trusted Legal Solutions Since 2006
                    </h1>
                    <p
                        ref={subtitleRef}
                        className="font-body text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-body mb-10 opacity-0"
                    >
                        Expert legal counsel in conveyancing, corporate law, and litigation.
                        Donny Wong & Co. delivers strategic, results-driven representation
                        for individuals and businesses across Malaysia.
                    </p>
                    <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center opacity-0">
                        <Link to="/contact" className="btn-gold text-base">
                            Book a Consultation
                        </Link>
                        <Link to="/contact" className="btn-outline text-base">
                            Contact Our Team
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                    <ChevronDown size={28} className="text-white/50 animate-bounce-slow" />
                </div>
            </section>

            {/* ─── About Snapshot Section ─── */}
            <section className="section-padding bg-cream">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="About the Firm"
                        subtitle="For nearly two decades, Donny Wong & Co. has provided trusted legal services to clients across Malaysia. Our team of dedicated advocates and solicitors brings a wealth of experience in property law, corporate advisory, litigation, and intellectual property."
                    />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="bg-white rounded-brand p-6 md:p-8 shadow-card"
                            >
                                <StatCard stat={stat} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Practice Areas Section ─── */}
            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        label="What We Do"
                        title="Our Practice Areas"
                        subtitle="Comprehensive legal solutions tailored to your needs across all major areas of Malaysian law."
                    />
                    <motion.div
                        variants={containerVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {services.map((service, i) => {
                            const Icon = service.icon;
                            return (
                                <motion.div
                                    key={service.id}
                                    custom={i}
                                    variants={fadeUpVariant}
                                >
                                    <Link to="/services">
                                        <motion.div
                                            whileHover={{
                                                y: -6,
                                                boxShadow: '0 8px 30px rgba(11, 31, 58, 0.15)',
                                            }}
                                            className="bg-white rounded-brand p-8 shadow-card border-l-4 border-transparent
                                 hover:border-gold transition-colors duration-300 h-full group"
                                        >
                                            <Icon size={32} className="text-gold mb-4" />
                                            <h3 className="font-heading text-navy text-xl font-bold mb-3">
                                                {service.title}
                                            </h3>
                                            <p className="font-body text-charcoal/70 text-sm leading-relaxed mb-4">
                                                {service.shortDescription}
                                            </p>
                                            <span className="font-body text-gold text-sm font-semibold inline-flex items-center gap-1
                                       group-hover:gap-2 transition-all duration-300">
                                                Learn More <ArrowRight size={14} />
                                            </span>
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ─── Why Choose Us Section ─── */}
            <section className="section-padding bg-navy">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="Why Clients Choose Us"
                        subtitle="We combine legal expertise with a client-first philosophy to deliver results that matter."
                        light
                    />
                    <motion.div
                        variants={containerVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        {valuePropositions.map((vp, i) => {
                            const Icon = vp.icon;
                            return (
                                <motion.div
                                    key={vp.title}
                                    custom={i}
                                    variants={fadeUpVariant}
                                    className="flex gap-5"
                                >
                                    <div className="flex-shrink-0">
                                        <div className="w-14 h-14 rounded-brand bg-gold/10 flex items-center justify-center">
                                            <Icon size={28} className="text-gold" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-white text-xl font-bold mb-2">
                                            {vp.title}
                                        </h3>
                                        <p className="font-body text-white/60 text-sm leading-relaxed">
                                            {vp.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ─── Team Preview Section ─── */}
            <section className="section-padding bg-cream">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="Meet Our Family"
                        subtitle="Our family of experienced advocates and solicitors is committed to delivering exceptional results."
                    />
                    <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-3 md:overflow-visible md:snap-none">
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="snap-center flex-shrink-0 w-[280px] md:w-auto"
                            >
                                <Link to="/our-family">
                                    <motion.div
                                        whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(11, 31, 58, 0.15)' }}
                                        className="bg-white rounded-brand p-8 shadow-card text-center h-full"
                                    >
                                        <div className="w-[120px] h-[120px] rounded-full overflow-hidden mx-auto mb-5">
                                            <img
                                                src={member.imageUrl}
                                                alt={member.name}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <h3 className="font-heading text-navy text-xl font-bold">
                                            {member.name}
                                        </h3>
                                        <p className="font-body text-gold text-sm font-semibold mt-1">
                                            {member.title}
                                        </p>
                                        <p className="font-body text-charcoal/50 text-xs mt-0.5">
                                            {member.designation}
                                        </p>
                                        <p className="font-body text-charcoal/60 text-sm mt-3 leading-relaxed line-clamp-2">
                                            {member.shortBio}
                                        </p>
                                        <span className="font-body text-gold text-sm font-semibold mt-4 inline-flex items-center gap-1">
                                            View Full Profile <ArrowRight size={14} />
                                        </span>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Testimonials Section ─── */}
            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="What Our Clients Say"
                        subtitle="Hear from clients who have experienced our commitment to exceptional legal service."
                    />
                    <TestimonialSlider />
                </div>
            </section>

            {/* ─── Closing CTA Section ─── */}
            <section className="py-20 md:py-28 bg-gold relative overflow-hidden">
                {/* Decorative */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-navy rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy rounded-full blur-[120px]" />
                </div>

                <div className="max-w-content mx-auto px-5 md:px-8 text-center relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-heading text-h2 text-navy font-bold mb-4"
                    >
                        Need Legal Assistance?
                        <br />
                        Speak With Our Lawyers Today.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-navy/70 text-lg mb-8 max-w-xl mx-auto"
                    >
                        Get expert legal advice tailored to your needs. Our team is ready to
                        help you navigate your legal challenges with confidence.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link
                            to="/contact"
                            className="btn-navy text-base text-lg px-10 py-4"
                        >
                            Schedule a Consultation
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Home;

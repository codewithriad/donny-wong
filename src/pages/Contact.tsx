import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import PageHero from '../components/PageHero';
import { services } from '../data/siteData';

const contactSchema = z.object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().min(8, 'Please enter a valid phone number'),
    service: z.string().min(1, 'Please select a service'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (_data: ContactFormData) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitted(true);
        reset();
        // Reset after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <>
            <PageHero
                title="Contact Us"
                subtitle="Get in touch with our team for expert legal advice tailored to your needs."
            />

            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* ─── Contact Form ─── */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="font-heading text-navy text-2xl md:text-3xl font-bold mb-2">
                                Send Us a Message
                            </h2>
                            <p className="font-body text-charcoal/60 text-sm mb-8">
                                Fill out the form below and our team will respond within one business day.
                            </p>

                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="bg-cream rounded-brand p-10 text-center"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                                        >
                                            <CheckCircle2 size={64} className="text-gold mx-auto mb-4" />
                                        </motion.div>
                                        <h3 className="font-heading text-navy text-2xl font-bold mb-2">
                                            Thank You!
                                        </h3>
                                        <p className="font-body text-charcoal/60">
                                            Your message has been received. Our team will respond within
                                            one business day.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit(onSubmit)}
                                        className="space-y-5"
                                    >
                                        {/* Full Name */}
                                        <div>
                                            <label
                                                htmlFor="fullName"
                                                className="font-body text-navy text-sm font-semibold mb-1.5 block"
                                            >
                                                Full Name *
                                            </label>
                                            <input
                                                id="fullName"
                                                type="text"
                                                {...register('fullName')}
                                                className={`w-full px-4 py-3 rounded-brand border font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold
                                   transition-all duration-300
                                   ${errors.fullName ? 'border-red-400' : 'border-navy/15'}`}
                                                placeholder="Enter your full name"
                                            />
                                            {errors.fullName && (
                                                <p className="font-body text-red-500 text-xs mt-1">
                                                    {errors.fullName.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="font-body text-navy text-sm font-semibold mb-1.5 block"
                                            >
                                                Email Address *
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                {...register('email')}
                                                className={`w-full px-4 py-3 rounded-brand border font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold
                                   transition-all duration-300
                                   ${errors.email ? 'border-red-400' : 'border-navy/15'}`}
                                                placeholder="Enter your email address"
                                            />
                                            {errors.email && (
                                                <p className="font-body text-red-500 text-xs mt-1">
                                                    {errors.email.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className="font-body text-navy text-sm font-semibold mb-1.5 block"
                                            >
                                                Phone Number *
                                            </label>
                                            <input
                                                id="phone"
                                                type="tel"
                                                {...register('phone')}
                                                className={`w-full px-4 py-3 rounded-brand border font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold
                                   transition-all duration-300
                                   ${errors.phone ? 'border-red-400' : 'border-navy/15'}`}
                                                placeholder="Enter your phone number"
                                            />
                                            {errors.phone && (
                                                <p className="font-body text-red-500 text-xs mt-1">
                                                    {errors.phone.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Service dropdown */}
                                        <div>
                                            <label
                                                htmlFor="service"
                                                className="font-body text-navy text-sm font-semibold mb-1.5 block"
                                            >
                                                Service Required *
                                            </label>
                                            <select
                                                id="service"
                                                {...register('service')}
                                                className={`w-full px-4 py-3 rounded-brand border font-body text-sm
                                   focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold
                                   transition-all duration-300 bg-white
                                   ${errors.service ? 'border-red-400' : 'border-navy/15'}`}
                                            >
                                                <option value="">Select a service</option>
                                                {services.map((s) => (
                                                    <option key={s.id} value={s.id}>
                                                        {s.title}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.service && (
                                                <p className="font-body text-red-500 text-xs mt-1">
                                                    {errors.service.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label
                                                htmlFor="message"
                                                className="font-body text-navy text-sm font-semibold mb-1.5 block"
                                            >
                                                Message *
                                            </label>
                                            <textarea
                                                id="message"
                                                rows={5}
                                                {...register('message')}
                                                className={`w-full px-4 py-3 rounded-brand border font-body text-sm resize-none
                                   focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold
                                   transition-all duration-300
                                   ${errors.message ? 'border-red-400' : 'border-navy/15'}`}
                                                placeholder="Tell us about your legal matter"
                                            />
                                            {errors.message && (
                                                <p className="font-body text-red-500 text-xs mt-1">
                                                    {errors.message.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="btn-gold w-full justify-center text-base disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? 'Sending...' : 'Send Message'}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* ─── Contact Details ─── */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="font-heading text-navy text-2xl md:text-3xl font-bold mb-2">
                                Contact Details
                            </h2>
                            <p className="font-body text-charcoal/60 text-sm mb-8">
                                Visit our office or reach out through any of the channels below.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-brand bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin size={22} className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-body text-navy font-semibold text-sm mb-1">Office Address</h4>
                                        <p className="font-body text-charcoal/60 text-sm leading-relaxed">
                                            A-3A-03, Block A, Publika Solaris Dutamas,
                                            <br />
                                            No. 1, Jalan Dutamas 1,
                                            <br />
                                            50480 Kuala Lumpur, Malaysia
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-brand bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <Phone size={22} className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-body text-navy font-semibold text-sm mb-1">Phone</h4>
                                        <a
                                            href="tel:+60362118328"
                                            className="font-body text-charcoal/60 text-sm hover:text-gold transition-colors duration-300"
                                        >
                                            +603-6211 8328
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-brand bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <Mail size={22} className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-body text-navy font-semibold text-sm mb-1">Email</h4>
                                        <a
                                            href="mailto:info@dwc.com.my"
                                            className="font-body text-charcoal/60 text-sm hover:text-gold transition-colors duration-300"
                                        >
                                            info@dwc.com.my
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-brand bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <Clock size={22} className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-body text-navy font-semibold text-sm mb-1">Office Hours</h4>
                                        <div className="font-body text-charcoal/60 text-sm">
                                            <p>Monday – Friday: 9:00am – 6:00pm</p>
                                            <p>Saturday: 9:00am – 1:00pm</p>
                                            <p>Sunday & Public Holidays: Closed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Google Map */}
                            <div className="mt-10 rounded-brand overflow-hidden shadow-card h-[300px]">
                                <iframe
                                    title="Donny Wong & Co. Office Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7607!2d101.6598!3d3.1715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc484e7e8!2sPublika!5e0!3m2!1sen!2smy!4v1700000000000!5m2!1sen!2smy"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ─── Bottom CTA ─── */}
            <section className="py-16 md:py-20 bg-navy">
                <div className="max-w-content mx-auto px-5 md:px-8 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-heading text-2xl md:text-3xl text-white font-bold mb-4"
                    >
                        Prefer to Speak Directly?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-white/60 mb-6"
                    >
                        Call us at{' '}
                        <a href="tel:+60362118328" className="text-gold hover:text-gold-light transition-colors">
                            +603-6211 8328
                        </a>{' '}
                        during office hours for immediate assistance.
                    </motion.p>
                </div>
            </section>
        </>
    );
};

export default Contact;

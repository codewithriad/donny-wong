import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FAQAccordion from '../components/FAQAccordion';
import PageHero from '../components/PageHero';
import { services } from '../data/siteData';

const Services: React.FC = () => {
    return (
        <>
            <PageHero
                title="Our Legal Services"
                subtitle="Comprehensive legal solutions across all major areas of Malaysian law, delivered with precision and dedication."
            />

            {services.map((service, index) => {
                const Icon = service.icon;
                const isOdd = index % 2 !== 0;

                return (
                    <section
                        key={service.id}
                        id={service.id}
                        className={`section-padding ${isOdd ? 'bg-cream' : 'bg-white'}`}
                    >
                        <div className="max-w-content mx-auto px-5 md:px-8">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.6 }}
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-brand bg-gold/10 flex items-center justify-center flex-shrink-0">
                                        <Icon size={28} className="text-gold" />
                                    </div>
                                    <div>
                                        <h2 className="font-heading text-navy text-h2 font-bold">
                                            {service.seoHeading}
                                        </h2>
                                    </div>
                                </div>
                                <div className="gold-line !mx-0 mb-8" />

                                {/* Problem & Solution */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                                    <div>
                                        <h3 className="font-heading text-navy text-xl font-bold mb-3">
                                            The Challenge
                                        </h3>
                                        <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                                            {service.problemStatement}
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-navy text-xl font-bold mb-3">
                                            How We Help
                                        </h3>
                                        <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                                            {service.solutionStatement}
                                        </p>
                                    </div>
                                </div>

                                {/* Process Steps */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="mb-12"
                                >
                                    <h3 className="font-heading text-navy text-xl font-bold mb-6 text-center">
                                        Our Process
                                    </h3>
                                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                                        {service.steps.map((step, stepIndex) => (
                                            <div key={step} className="flex items-center gap-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 rounded-full bg-gold text-navy flex items-center justify-center font-body font-bold text-lg">
                                                        {stepIndex + 1}
                                                    </div>
                                                    <span className="font-body text-navy font-semibold text-sm whitespace-nowrap">
                                                        {step}
                                                    </span>
                                                </div>
                                                {stepIndex < service.steps.length - 1 && (
                                                    <div className="hidden md:block w-16 lg:w-24 h-px bg-gold/30 mx-2" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* FAQs */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="mb-10"
                                >
                                    <h3 className="font-heading text-navy text-xl font-bold mb-6">
                                        Frequently Asked Questions
                                    </h3>
                                    <FAQAccordion faqs={service.faqs} />
                                </motion.div>

                                {/* CTA */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    className="text-center"
                                >
                                    <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                                        Enquire About {service.shortTitle} <ArrowRight size={16} />
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </div>
                    </section>
                );
            })}

            {/* ─── Closing CTA ─── */}
            <section className="py-20 md:py-28 bg-navy">
                <div className="max-w-content mx-auto px-5 md:px-8 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-heading text-h2 text-white font-bold mb-4"
                    >
                        Not Sure Which Service You Need?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-white/70 text-lg mb-8 max-w-xl mx-auto"
                    >
                        Contact us for a free initial consultation and we will guide you to
                        the right legal solution.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link to="/contact" className="btn-gold text-lg px-10 py-4">
                            Get in Touch
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Services;

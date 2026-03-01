import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { teamMembers } from '../data/siteData';

const OurFamily: React.FC = () => {
    return (
        <>
            <PageHero
                title="Our Family"
                subtitle="Meet the experienced advocates and solicitors dedicated to delivering exceptional legal outcomes for our clients."
            />

            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <div className="space-y-16 md:space-y-24">
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.7 }}
                                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                    } gap-10 lg:gap-16 items-center`}
                            >
                                {/* Photo */}
                                <div className="flex-shrink-0">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-[280px] h-[340px] md:w-[300px] md:h-[360px] rounded-brand overflow-hidden shadow-card-hover"
                                    >
                                        <img
                                            src={member.imageUrl}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </motion.div>
                                </div>

                                {/* Info */}
                                <div className="flex-grow text-center lg:text-left">
                                    <h2 className="font-heading text-navy text-3xl md:text-4xl font-bold">
                                        {member.name}
                                    </h2>
                                    <p className="font-body text-gold font-semibold text-lg mt-1">
                                        {member.title}
                                    </p>
                                    <p className="font-body text-charcoal/50 text-sm mt-0.5">
                                        {member.designation}
                                    </p>

                                    {/* Qualifications */}
                                    <div className="mt-5 space-y-1.5">
                                        {member.qualifications.map((q) => (
                                            <p
                                                key={q}
                                                className="font-body text-charcoal/60 text-sm flex items-center gap-2 justify-center lg:justify-start"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                                                {q}
                                            </p>
                                        ))}
                                        <p className="font-body text-charcoal/60 text-sm flex items-center gap-2 justify-center lg:justify-start">
                                            <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                                            {member.yearsExperience} years of experience
                                        </p>
                                    </div>

                                    {/* Focus Areas */}
                                    <div className="flex flex-wrap gap-2 mt-5 justify-center lg:justify-start">
                                        {member.focusAreas.map((area) => (
                                            <span
                                                key={area}
                                                className="font-body text-xs bg-gold/10 text-gold px-3 py-1.5 rounded-full font-semibold tracking-wide"
                                            >
                                                {area}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Bio */}
                                    <p className="font-body text-charcoal/70 text-sm leading-relaxed mt-6">
                                        {member.bio}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="py-20 md:py-28 bg-gold">
                <div className="max-w-content mx-auto px-5 md:px-8 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-heading text-h2 text-navy font-bold mb-4"
                    >
                        Work With Our Family
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-navy/70 text-lg mb-8 max-w-xl mx-auto"
                    >
                        Schedule a consultation with one of our experienced lawyers today.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link to="/contact" className="btn-navy text-lg px-10 py-4">
                            Book a Consultation
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default OurFamily;

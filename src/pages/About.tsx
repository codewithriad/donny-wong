import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import StatCard from '../components/StatCard';
import {
    coreValues,
    stats,
    teamMembers,
    timelineItems,
} from '../data/siteData';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' as const },
    }),
};

const About: React.FC = () => {
    return (
        <>
            <PageHero
                title="About Donny Wong & Co."
                subtitle="A trusted Kuala Lumpur law firm with nearly two decades of experience delivering exceptional legal outcomes for individuals and businesses across Malaysia."
            />

            {/* ─── Firm History Timeline ─── */}
            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        label="Our Journey"
                        title="Firm History"
                        subtitle="From a small conveyancing practice to a full-service law firm, our growth reflects our commitment to excellence."
                    />

                    <div className="relative">
                        {/* Center line */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-navy/10 -translate-x-1/2" />

                        {timelineItems.map((item, i) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className={`relative md:w-1/2 mb-12 last:mb-0
                           ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}
                            >
                                {/* Dot on the timeline */}
                                <div
                                    className={`hidden md:block absolute top-2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-sm
                             ${i % 2 === 0 ? '-right-2' : '-left-2'}`}
                                />

                                <div className="bg-cream rounded-brand p-6 md:p-8 shadow-card">
                                    <span className="font-heading text-gold text-3xl font-bold">{item.year}</span>
                                    <h3 className="font-heading text-navy text-xl font-bold mt-2 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Stats Section ─── */}
            <section className="py-16 md:py-20 bg-navy">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="text-center"
                            >
                                <StatCard stat={stat} />
                                <span className="font-body text-white/50 text-sm mt-2 block">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Mission & Vision ─── */}
            <section className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-navy p-12 md:p-16 lg:p-20 flex items-center"
                    >
                        <div>
                            <span className="font-body text-gold text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
                                Our Mission
                            </span>
                            <h2 className="font-heading text-white text-2xl md:text-3xl font-bold mb-6">
                                Delivering Justice With Integrity
                            </h2>
                            <p className="font-body text-white/70 leading-body">
                                Our mission is to provide accessible, high-quality legal services that empower our
                                clients to make informed decisions and achieve favourable outcomes. We are committed
                                to upholding the rule of law, acting with integrity in every engagement, and building
                                lasting relationships based on trust, transparency, and results.
                            </p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-cream p-12 md:p-16 lg:p-20 flex items-center"
                    >
                        <div>
                            <span className="font-body text-gold text-xs tracking-[0.2em] uppercase font-semibold mb-4 block">
                                Our Vision
                            </span>
                            <h2 className="font-heading text-navy text-2xl md:text-3xl font-bold mb-6">
                                Setting the Standard in Malaysian Law
                            </h2>
                            <p className="font-body text-charcoal/70 leading-body">
                                We aspire to be recognised as one of Malaysia's most trusted law firms — known not
                                only for our legal expertise, but for our unwavering commitment to client satisfaction,
                                ethical practice, and innovation in legal service delivery. We envision a firm where
                                every client, regardless of the scale of their matter, receives the same exceptional
                                standard of care and attention.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ─── Core Values ─── */}
            <section className="section-padding bg-cream">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="Our Core Values"
                        subtitle="The principles that guide everything we do."
                    />
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {coreValues.map((value, i) => {
                            const Icon = value.icon;
                            return (
                                <motion.div
                                    key={value.title}
                                    custom={i}
                                    variants={fadeUp}
                                    className="bg-white rounded-brand p-8 shadow-card text-center"
                                >
                                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                        <Icon size={28} className="text-gold" />
                                    </div>
                                    <h3 className="font-heading text-navy text-xl font-bold mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ─── Our Family Profiles ─── */}
            <section className="section-padding bg-white">
                <div className="max-w-content mx-auto px-5 md:px-8">
                    <SectionHeading
                        title="Our Family"
                        subtitle="Meet our family of experienced advocates and solicitors at Donny Wong & Co."
                    />
                    <div className="space-y-12">
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className={`flex flex-col md:flex-row gap-8 items-center
                           ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="w-full md:w-[300px] flex-shrink-0">
                                    <div className="w-[300px] h-[360px] rounded-brand overflow-hidden shadow-card mx-auto">
                                        <img
                                            src={member.imageUrl}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="font-heading text-navy text-2xl md:text-3xl font-bold">
                                        {member.name}
                                    </h2>
                                    <p className="font-body text-gold font-semibold mt-1">{member.title}</p>
                                    <p className="font-body text-charcoal/50 text-sm">{member.designation}</p>
                                    <div className="mt-4 space-y-1">
                                        {member.qualifications.map((q) => (
                                            <p key={q} className="font-body text-charcoal/60 text-sm">• {q}</p>
                                        ))}
                                        <p className="font-body text-charcoal/60 text-sm">
                                            • {member.yearsExperience} years of experience
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {member.focusAreas.map((area) => (
                                            <span
                                                key={area}
                                                className="font-body text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-semibold"
                                            >
                                                {area}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="font-body text-charcoal/70 text-sm leading-relaxed mt-4">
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
                        Ready to Work With Us?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-navy/70 text-lg mb-8 max-w-xl mx-auto"
                    >
                        Schedule a consultation with our team to discuss your legal needs.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link to="/contact" className="btn-navy text-lg px-10 py-4">
                            Contact Us Today
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default About;

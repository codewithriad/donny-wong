import { motion } from 'framer-motion';

interface PageHeroProps {
    title: string;
    subtitle?: string;
}

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle }) => {
    return (
        <section className="bg-navy pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold rounded-full blur-[100px]" />
            </div>

            <div className="max-w-content mx-auto px-5 md:px-8 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="font-heading text-h1 text-white font-bold text-center"
                >
                    {title}
                </motion.h1>
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="gold-line mt-6 mx-auto"
                />
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="font-body text-white/70 text-center text-lg max-w-2xl mx-auto mt-6 leading-body"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
};

export default PageHero;

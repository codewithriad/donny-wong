import { motion } from 'framer-motion';

interface SectionHeadingProps {
    label?: string;
    title: string;
    subtitle?: string;
    light?: boolean;
    className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
    label,
    title,
    subtitle,
    light = false,
    className = '',
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className={`text-center mb-12 md:mb-16 ${className}`}
        >
            {label && (
                <span
                    className={`font-body text-xs tracking-[0.2em] uppercase font-semibold mb-3 inline-block
                      ${light ? 'text-gold/80' : 'text-gold'}`}
                >
                    {label}
                </span>
            )}
            <h2
                className={`font-heading text-h2 font-bold
                    ${light ? 'text-white' : 'text-navy'}`}
            >
                {title}
            </h2>
            <div className="gold-line mt-4" />
            {subtitle && (
                <p
                    className={`font-body text-base md:text-lg mt-4 max-w-2xl mx-auto leading-body
                      ${light ? 'text-white/70' : 'text-charcoal/70'}`}
                >
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};

export default SectionHeading;

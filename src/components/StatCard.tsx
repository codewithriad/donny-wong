import type { Stat } from '../data/siteData';
import { useGSAPCounter } from '../hooks/useGSAPCounter';

interface StatCardProps {
    stat: Stat;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
    const counterRef = useGSAPCounter({
        end: stat.value,
        duration: stat.value > 100 ? 2.5 : 2,
        suffix: stat.suffix,
    });

    return (
        <div className="text-center">
            <span
                ref={counterRef}
                className="font-heading text-gold text-4xl md:text-5xl lg:text-6xl font-bold block"
            >
                0{stat.suffix}
            </span>
            <span className="font-body text-charcoal/60 text-sm md:text-base mt-2 block">
                {stat.label}
            </span>
        </div>
    );
};

export default StatCard;

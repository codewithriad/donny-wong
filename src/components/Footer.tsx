import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navLinks, services } from '../data/siteData';

const Footer: React.FC = () => {
    return (
        <footer className="bg-charcoal text-white/70">
            <div className="max-w-content mx-auto px-5 md:px-8 py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: Firm Info */}
                    <div>
                        <Link to="/" className="inline-block mb-4">
                            <span className="font-heading text-gold text-2xl font-bold tracking-wide block leading-tight">
                                Donny Wong & Co.
                            </span>
                            <span className="font-body text-white/40 text-xs tracking-[0.15em] uppercase">
                                Advocates & Solicitors
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6">
                            A trusted Kuala Lumpur law firm delivering exceptional legal services in conveyancing,
                            corporate law, litigation, and intellectual property since 2006.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                           hover:bg-gold hover:text-navy transition-all duration-300"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                           hover:bg-gold hover:text-navy transition-all duration-300"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                           hover:bg-gold hover:text-navy transition-all duration-300"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="font-heading text-white text-lg font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Practice Areas */}
                    <div>
                        <h4 className="font-heading text-white text-lg font-semibold mb-6">Practice Areas</h4>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.id}>
                                    <Link
                                        to="/services"
                                        className="text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {service.shortTitle}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Details */}
                    <div>
                        <h4 className="font-heading text-white text-lg font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-gold flex-shrink-0 mt-0.5" />
                                <span className="text-sm">
                                    A-3A-03, Block A, Publika Solaris Dutamas,
                                    <br />
                                    No. 1, Jalan Dutamas 1,
                                    <br />
                                    50480 Kuala Lumpur, Malaysia
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-gold flex-shrink-0" />
                                <a href="tel:+60362118328" className="text-sm hover:text-gold transition-colors duration-300">
                                    +603-6211 8328
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-gold flex-shrink-0" />
                                <a href="mailto:info@dwc.com.my" className="text-sm hover:text-gold transition-colors duration-300">
                                    info@dwc.com.my
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={18} className="text-gold flex-shrink-0 mt-0.5" />
                                <div className="text-sm">
                                    <p>Mon – Fri: 9:00am – 6:00pm</p>
                                    <p>Sat: 9:00am – 1:00pm</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-content mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/40">
                        © 2024 Donny Wong & Co. All Rights Reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-white/40 hover:text-gold transition-colors duration-300">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-xs text-white/40 hover:text-gold transition-colors duration-300">
                            Disclaimer
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

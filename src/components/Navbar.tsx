import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../data/siteData';
import { useNavScroll } from '../hooks/useNavScroll';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useNavScroll({ threshold: 80 });
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            <nav
                ref={navRef}
                className="fixed top-0 left-0 w-full z-50 transition-all duration-500
                   [&.nav-transparent]:bg-transparent
                   [&.nav-scrolled]:bg-navy [&.nav-scrolled]:shadow-nav"
            >
                <div className="max-w-content mx-auto px-5 md:px-8 flex items-center justify-between h-20 md:h-24">
                    {/* Logo */}
                    <Link to="/" className="flex flex-col">
                        <span className="font-heading text-gold text-xl md:text-2xl font-bold tracking-wide leading-tight">
                            Donny Wong & Co.
                        </span>
                        <span className="font-body text-white/60 text-[10px] md:text-xs tracking-[0.15em] uppercase">
                            Advocates & Solicitors
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `font-body text-sm tracking-wide uppercase transition-colors duration-300 relative pb-1
                   ${isActive ? 'text-gold' : 'text-white/80 hover:text-gold'}
                   ${isActive ? 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gold' : ''}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:block">
                        <Link
                            to="/contact"
                            className="bg-gold text-navy font-body font-semibold text-sm px-6 py-2.5 rounded-brand
                         hover:bg-gold-light transition-all duration-300 tracking-wide uppercase"
                        >
                            Book Consultation
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-white p-2"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: '-100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="fixed inset-0 z-40 bg-navy flex flex-col items-center justify-center"
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setIsOpen(false);
                        }}
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) =>
                                            `font-heading text-3xl tracking-wide transition-colors duration-300
                       ${isActive ? 'text-gold' : 'text-white hover:text-gold'}`
                                        }
                                    >
                                        {link.label}
                                    </NavLink>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + navLinks.length * 0.08, duration: 0.4 }}
                            >
                                <Link
                                    to="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="btn-gold mt-4 text-lg"
                                >
                                    Book Consultation
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

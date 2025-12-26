import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { href: '#accueil', label: 'Accueil' },
        { href: '#apropos', label: 'À Propos' },
        { href: '#formation', label: 'Formation' },
        { href: '#experience', label: 'Expérience' },
        { href: '#projets', label: 'Projets' },
        { href: '#competences', label: 'Compétences' },
        { href: '#contact', label: 'Contact' },
    ]

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container navbar-container">
                <a href="#accueil" className="navbar-logo">
                    Majda<span style={{ color: 'var(--secondary)' }}>.</span>
                </a>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {navLinks.map((link, index) => (
                        <motion.li
                            key={link.href}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <a
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        </motion.li>
                    ))}
                </ul>

                <div
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </motion.nav>
    )
}

export default Navbar

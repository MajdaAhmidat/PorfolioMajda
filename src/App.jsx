import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import CertificationsSection from './components/CertificationsSection'
import ContactSection from './components/ContactSection'
import './App.css'

function App() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <AnimatePresence>
                {loading && (
                    <motion.div
                        className="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="loader-content"
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <span className="loader-text">M</span>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="app">
                <div className="bg-gradient-blur" />
                <Navbar />
                <main>
                    <HeroSection />
                    <AboutSection />
                    <EducationSection />
                    <ExperienceSection />
                    <ProjectsSection />
                    <SkillsSection />
                    <CertificationsSection />
                    <ContactSection />
                </main>
                <footer className="footer">
                    <div className="container">
                        <p>© 2024 Majda AHMIDAT. Tous droits réservés.</p>
                    </div>
                </footer>
            </div>
        </>
    )
}

export default App

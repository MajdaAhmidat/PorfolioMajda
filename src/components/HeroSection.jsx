import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaDownload, FaEnvelope, FaRobot, FaCode } from 'react-icons/fa'
import majdaPhoto from '../assets/majda-photo.png'
import cvPdf from '../assets/Cv-MAJDA-AHMIDAT.pdf.pdf'

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)

  const titles = [
    'Développeuse Fullstack',
    'Passionnée par l\'IA',
    'Étudiante en 5ème année',
    'DevOps Enthusiast'
  ]

  useEffect(() => {
    const currentTitle = titles[loopNum % titles.length]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1))
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1))
        if (displayText === '') {
          setIsDeleting(false)
          setLoopNum(loopNum + 1)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, loopNum])

  return (
    <section id="accueil" className="hero">
      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            👋 Bienvenue sur mon portfolio
          </motion.span>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Je suis <span>Majda AHMIDAT</span>
          </motion.h1>

          <motion.h2
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="typing-text">{displayText}</span>
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Étudiante dynamique en 3ème année du cycle d'ingénierie en Informatique et Réseaux
            à l'EMSI, passionnée par l'intelligence artificielle et le DevOps. Je me distingue
            par une forte capacité d'analyse et une curiosité technologique constante.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#contact" className="btn btn-primary">
              <FaEnvelope /> Me Contacter
            </a>
            <a href={cvPdf} className="btn btn-outline" download="CV-Majda-AHMIDAT.pdf">
              <FaDownload /> Télécharger CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-image-wrapper">
            <img
              src={majdaPhoto}
              alt="Majda AHMIDAT"
            />
            <motion.div
              className="hero-floating-badge top"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: 'spring' }}
            >
              <FaRobot className="icon" style={{ color: 'var(--primary)' }} />
              <span>IA & ML</span>
            </motion.div>
            <motion.div
              className="hero-floating-badge bottom"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            >
              <FaCode className="icon" style={{ color: 'var(--secondary)' }} />
              <span>Fullstack</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

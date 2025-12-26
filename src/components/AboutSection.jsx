import { motion } from 'framer-motion'
import { FaBrain, FaServer, FaDatabase, FaDocker } from 'react-icons/fa'

const AboutSection = () => {
    const highlights = [
        { icon: <FaBrain />, text: 'Intelligence Artificielle' },
        { icon: <FaServer />, text: 'Développement Backend' },
        { icon: <FaDatabase />, text: 'Bases de Données' },
        { icon: <FaDocker />, text: 'DevOps & Docker' },
    ]

    const stats = [
        { number: '5+', label: 'Projets réalisés' },
        { number: '6', label: 'Certifications' },
        { number: '2', label: 'Stages' },
        { number: '10+', label: 'Technologies' },
    ]

    return (
        <section id="apropos" className="about">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>À Propos de Moi</h2>
                    <p>Découvrez mon parcours et mes passions dans le domaine du développement</p>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-image"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="about-image-card">
                            <img
                                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=500&fit=crop"
                                alt="Coding"
                            />
                        </div>
                        <div className="about-stats">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="about-stat"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="about-stat-number">{stat.number}</div>
                                    <div className="about-stat-label">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            Étudiante dynamique en 3ème année du cycle d'ingénierie en Informatique et Réseaux
                            à l'École Marocaine des Sciences de l'Ingénieur (EMSI), je suis passionnée par
                            l'intelligence artificielle et le DevOps.
                        </p>
                        <p>
                            Je me distingue par une forte capacité d'analyse, un esprit de synthèse et une
                            curiosité technologique qui m'amène à approfondir continuellement mes connaissances
                            dans les domaines du développement logiciel, de la sécurité des systèmes, de la
                            gestion et l'analyse de données, ainsi que de l'automatisation et de l'intégration
                            continue dans les environnements DevOps.
                        </p>
                        <p>
                            Mon objectif est de contribuer à des projets innovants qui allient technologie
                            et intelligence artificielle pour créer des solutions impactantes.
                        </p>

                        <div className="about-highlights">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="about-highlight"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <span className="icon">{item.icon}</span>
                                    <span>{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection

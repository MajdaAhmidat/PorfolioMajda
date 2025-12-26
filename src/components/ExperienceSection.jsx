import { motion } from 'framer-motion'
import { FaBriefcase, FaCode, FaDatabase, FaMobile } from 'react-icons/fa'

const ExperienceSection = () => {
    const experiences = [
        {
            id: 1,
            year: 'Juillet - Août 2024',
            title: 'Développeuse Web - Stage',
            company: 'Radium Digital',
            description: 'Conception, analyse et développement d\'un site e-commerce de vente d\'outils de peinture avec Symfony. Création d\'une base de données relationnelle pour le site avec MySQL.',
            icon: <FaCode />,
            tags: ['Symfony', 'PHP', 'MySQL', 'E-commerce']
        },
        {
            id: 2,
            year: 'Juillet - Septembre 2025',
            title: 'Développeuse Fullstack - Stage',
            company: 'Eleven Media',
            description: 'Conception et développement d\'un tableau de bord pour la gestion des constats d\'accidents avec Angular et Spring Boot. Développement d\'une application mobile de gestion des constats avec React Native et Spring Boot.',
            icon: <FaMobile />,
            tags: ['Angular', 'Spring Boot', 'React Native', 'Java']
        }
    ]

    return (
        <section id="experience">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Expérience Professionnelle</h2>
                    <p>Mes stages et expériences dans le monde professionnel</p>
                </motion.div>

                <div className="education-grid">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="education-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="education-card-header">
                                <div className="education-card-icon">
                                    {exp.icon}
                                </div>
                                <div className="education-card-info">
                                    <h3>{exp.title}</h3>
                                    <p>{exp.company}</p>
                                </div>
                            </div>
                            <span className="education-card-date">{exp.year}</span>
                            <p className="education-card-description">{exp.description}</p>
                            <div className="experience-tags">
                                {exp.tags.map((tag, i) => (
                                    <span key={i} className="badge">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ExperienceSection

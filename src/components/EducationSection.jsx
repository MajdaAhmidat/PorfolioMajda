import { motion } from 'framer-motion'
import { FaGraduationCap, FaUniversity, FaSchool } from 'react-icons/fa'

const EducationSection = () => {
    const education = [
        {
            id: 1,
            year: '2024 - 2025',
            title: '5ème année du cycle ingénieur informatique et réseaux',
            institution: 'École Marocaine des Sciences de l\'Ingénieur (EMSI)',
            description: 'Spécialisation en développement logiciel, IA et DevOps. Formation approfondie en génie logiciel et systèmes d\'information.',
            icon: <FaGraduationCap />
        },
        {
            id: 2,
            year: '2020 - 2021',
            title: '1ère année du cycle licence',
            institution: 'Faculté des Sciences et Technologies, Mohammadia',
            description: 'Formation scientifique de base en mathématiques, physique et introduction à l\'informatique.',
            icon: <FaUniversity />
        },
        {
            id: 3,
            year: '2019 - 2020',
            title: 'Baccalauréat Sciences de la Vie et de la Terre',
            institution: 'Lycée Ibn Al Khatib, Casablanca',
            description: 'Obtention du baccalauréat avec une solide base scientifique.',
            icon: <FaSchool />
        }
    ]

    return (
        <section id="formation" style={{ background: 'rgba(15, 15, 26, 0.5)' }}>
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Formation Académique</h2>
                    <p>Mon parcours éducatif et mes qualifications</p>
                </motion.div>

                <div className="education-grid">
                    {education.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="education-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="education-card-header">
                                <div className="education-card-icon">
                                    {item.icon}
                                </div>
                                <div className="education-card-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.institution}</p>
                                </div>
                            </div>
                            <span className="education-card-date">{item.year}</span>
                            <p className="education-card-description">{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default EducationSection

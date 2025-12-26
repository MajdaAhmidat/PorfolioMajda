import { motion } from 'framer-motion'
import { FaMobileAlt, FaHospital, FaUniversity, FaUsers, FaProjectDiagram } from 'react-icons/fa'

const ProjectsSection = () => {
    const projects = [
        {
            id: 1,
            title: 'Application Mobile de Ventes de Tickets',
            description: 'Application mobile intelligente de vente de tickets avec fonctionnalités d\'IA pour la recommandation et géolocalisation pour trouver les événements proches.',
            icon: <FaMobileAlt />,
            tags: ['React Native', 'Node.js', 'AI', 'Géolocalisation'],
            color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        },
        {
            id: 2,
            title: 'Télémédecine Intelligente',
            description: 'Application web de télémédecine utilisant l\'intelligence artificielle pour le diagnostic préliminaire et la géolocalisation pour trouver les médecins à proximité.',
            icon: <FaHospital />,
            tags: ['Angular', 'Spring Boot', 'AI', 'Géolocalisation'],
            color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
        },
        {
            id: 3,
            title: 'Banque en Ligne',
            description: 'Application web complète de gestion bancaire permettant aux utilisateurs de gérer leurs comptes, effectuer des transferts et consulter leur historique.',
            icon: <FaUniversity />,
            tags: ['Angular', 'Spring Boot', 'MySQL'],
            color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        },
        {
            id: 4,
            title: 'Gestion des Visiteurs',
            description: 'Application web de gestion des visiteurs pour les entreprises, permettant l\'enregistrement et le suivi des entrées/sorties.',
            icon: <FaUsers />,
            tags: ['ASP.NET', 'C#', 'SQL Server'],
            color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        },
        {
            id: 5,
            title: 'Algorithme de Kruskal',
            description: 'Implémentation de l\'algorithme de Kruskal pour la recherche d\'arbres couvrants minimaux dans les graphes.',
            icon: <FaProjectDiagram />,
            tags: ['Python', 'Algorithmes', 'Graphes'],
            color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        }
    ]

    return (
        <section id="projets" style={{ background: 'rgba(15, 15, 26, 0.5)' }}>
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Projets Académiques</h2>
                    <p>Découvrez les projets sur lesquels j'ai travaillé durant ma formation</p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div
                                className="project-image"
                                style={{ background: project.color }}
                            >
                                {project.icon}
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="experience-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="badge">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProjectsSection

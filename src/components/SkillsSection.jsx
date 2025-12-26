import { motion } from 'framer-motion'
import {
    FaHtml5, FaCss3Alt, FaJs, FaAngular, FaReact,
    FaPhp, FaPython, FaJava, FaDatabase, FaGitAlt, FaDocker,
    FaServer, FaBrain, FaChartBar, FaCode, FaTerminal
} from 'react-icons/fa'
import {
    SiTypescript, SiSpringboot, SiDotnet, SiMysql,
    SiOracle, SiDjango, SiSymfony
} from 'react-icons/si'

const SkillsSection = () => {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: <FaCode />,
            skills: [
                { name: 'HTML5', icon: <FaHtml5 /> },
                { name: 'CSS3', icon: <FaCss3Alt /> },
                { name: 'JavaScript', icon: <FaJs /> },
                { name: 'Angular', icon: <FaAngular /> },
                { name: 'React', icon: <FaReact /> },
            ]
        },
        {
            title: 'Backend',
            icon: <FaServer />,
            skills: [
                { name: 'PHP', icon: <FaPhp /> },
                { name: 'Symfony', icon: <SiSymfony /> },
                { name: 'Python', icon: <FaPython /> },
                { name: 'Django', icon: <SiDjango /> },
                { name: 'Java', icon: <FaJava /> },
                { name: 'Spring Boot', icon: <SiSpringboot /> },
                { name: 'C#', icon: <FaTerminal /> },
                { name: 'ASP.NET', icon: <SiDotnet /> },
                { name: 'C/C++', icon: <FaCode /> },
            ]
        },
        {
            title: 'Bases de Données',
            icon: <FaDatabase />,
            skills: [
                { name: 'MySQL', icon: <SiMysql /> },
                { name: 'SQL Server', icon: <FaDatabase /> },
                { name: 'Oracle', icon: <SiOracle /> },
                { name: 'SQL Developer', icon: <FaDatabase /> },
            ]
        },
        {
            title: 'Outils & DevOps',
            icon: <FaDocker />,
            skills: [
                { name: 'Git', icon: <FaGitAlt /> },
                { name: 'Docker', icon: <FaDocker /> },
                { name: 'Power BI', icon: <FaChartBar /> },
                { name: 'Machine Learning', icon: <FaBrain /> },
            ]
        }
    ]

    return (
        <section id="competences">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Compétences Techniques</h2>
                    <p>Technologies et langages que je maîtrise</p>
                </motion.div>

                <div className="skills-container">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.title}
                            className="skills-category"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <div className="skills-category-header">
                                <span className="icon">{category.icon}</span>
                                <h3>{category.title}</h3>
                            </div>
                            <div className="skills-grid">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-tag"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: skillIndex * 0.05 }}
                                        whileHover={{ scale: 1.05, y: -3 }}
                                    >
                                        <span className="icon">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SkillsSection

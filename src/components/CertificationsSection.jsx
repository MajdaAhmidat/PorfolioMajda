import { motion } from 'framer-motion'
import { FaCertificate, FaAward, FaCloud, FaReact, FaJava, FaDocker, FaDatabase, FaCode } from 'react-icons/fa'

const CertificationsSection = () => {
    const certifications = [
        {
            id: 1,
            title: 'Introduction to Object-Oriented Programming (C++)',
            issuer: 'EPFL (École Polytechnique Fédérale de Lausanne)',
            year: '2024',
            icon: <FaCode />
        },
        {
            id: 2,
            title: 'The Structured Query Language (SQL)',
            issuer: 'University of Colorado Boulder',
            year: '2023',
            icon: <FaDatabase />
        },
        {
            id: 3,
            title: 'Virtual Networks in Azure',
            issuer: 'Whizlabs',
            year: '2024',
            icon: <FaCloud />
        },
        {
            id: 4,
            title: 'Introduction to Java and Object-Oriented Programming',
            issuer: 'Johns Hopkins University',
            year: '2024',
            icon: <FaJava />
        },
        {
            id: 5,
            title: 'React Basics',
            issuer: 'Meta',
            year: '2024',
            icon: <FaReact />
        },
        {
            id: 6,
            title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
            issuer: 'IBM',
            year: '2024',
            icon: <FaDocker />
        }
    ]

    return (
        <section id="certifications" style={{ background: 'rgba(15, 15, 26, 0.5)' }}>
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Certifications</h2>
                    <p>Mes certifications professionnelles et académiques</p>
                </motion.div>

                <div className="certifications-grid">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            className="certification-card"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ x: 10 }}
                        >
                            <div className="certification-icon">
                                {cert.icon}
                            </div>
                            <div className="certification-info">
                                <h3>{cert.title}</h3>
                                <p>{cert.issuer}</p>
                                <span className="certification-year">{cert.year}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CertificationsSection

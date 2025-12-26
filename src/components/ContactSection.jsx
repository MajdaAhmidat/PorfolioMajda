import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane, FaCheck, FaExclamationTriangle } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

// ⚠️ IMPORTANT: Remplacez ces valeurs par vos identifiants EmailJS
// Créez un compte gratuit sur https://www.emailjs.com/
const EMAILJS_SERVICE_ID = 'service_abc123'      // Ex: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_xyz789'    // Ex: 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'L08udyI0SinaBVyfm'      // Ex: 'AbCdEfGhIjKlMnOp'

const ContactSection = () => {
    const formRef = useRef()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [status, setStatus] = useState({ type: '', message: '' })
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setStatus({ type: '', message: '' })

        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            )
            
            setStatus({ 
                type: 'success', 
                message: '✅ Message envoyé avec succès ! Je vous répondrai bientôt.' 
            })
            setFormData({ name: '', email: '', subject: '', message: '' })
        } catch (error) {
            console.error('EmailJS Error:', error)
            setStatus({ 
                type: 'error', 
                message: '❌ Erreur lors de l\'envoi. Veuillez réessayer ou m\'écrire directement à majdahafid60@gmail.com' 
            })
        } finally {
            setIsLoading(false)
        }
    }

    const contactInfo = [
        {
            icon: <FaEnvelope />,
            label: 'Email',
            value: 'majdahafid60@gmail.com',
            link: 'mailto:majdahafid60@gmail.com'
        },
        {
            icon: <FaPhone />,
            label: 'Téléphone',
            value: '+212 610-107056',
            link: 'tel:+212610107056'
        },
        {
            icon: <FaMapMarkerAlt />,
            label: 'Localisation',
            value: 'Dar Bouazza, Casablanca, Maroc',
            link: null
        }
    ]

    return (
        <section id="contact">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Contactez-Moi</h2>
                    <p>N'hésitez pas à me contacter pour toute opportunité ou question</p>
                </motion.div>

                <div className="contact-container">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                className="contact-info-item"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="contact-info-icon">
                                    {info.icon}
                                </div>
                                <div className="contact-info-text">
                                    <h4>{info.label}</h4>
                                    {info.link ? (
                                        <a href={info.link}>{info.value}</a>
                                    ) : (
                                        <p>{info.value}</p>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        <div style={{ marginTop: '30px' }}>
                            <h4 style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>Réseaux Sociaux</h4>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <motion.a
                                    href="https://www.linkedin.com/in/majda-ahmidat-92430a354/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-info-icon"
                                    style={{ width: '50px', height: '50px' }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                >
                                    <FaLinkedin />
                                </motion.a>
                                <motion.a
                                    href="https://github.com/MajdaAhmidat"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-info-icon"
                                    style={{ width: '50px', height: '50px' }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                >
                                    <FaGithub />
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Envoyez-moi un message</h3>
                        <form ref={formRef} onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Votre Nom</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Jean Dupont"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Votre Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="jean@exemple.com"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Sujet</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Opportunité de stage..."
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Votre message..."
                                    required
                                />
                            </div>

                            {status.message && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    style={{
                                        padding: '15px',
                                        borderRadius: '12px',
                                        marginBottom: '20px',
                                        background: status.type === 'success' 
                                            ? 'rgba(34, 197, 94, 0.15)' 
                                            : 'rgba(239, 68, 68, 0.15)',
                                        border: `1px solid ${status.type === 'success' 
                                            ? 'rgba(34, 197, 94, 0.3)' 
                                            : 'rgba(239, 68, 68, 0.3)'}`,
                                        color: status.type === 'success' ? '#22c55e' : '#ef4444'
                                    }}
                                >
                                    {status.message}
                                </motion.div>
                            )}

                            <motion.button
                                type="submit"
                                className="btn btn-primary"
                                style={{ width: '100%', justifyContent: 'center' }}
                                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="spinner" style={{
                                            width: '18px',
                                            height: '18px',
                                            border: '2px solid rgba(255,255,255,0.3)',
                                            borderTopColor: 'white',
                                            borderRadius: '50%',
                                            animation: 'spin 0.8s linear infinite'
                                        }} />
                                        Envoi en cours...
                                    </>
                                ) : (
                                    <>
                                        <FaPaperPlane /> Envoyer le Message
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection

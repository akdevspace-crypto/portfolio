import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../UI/SectionHeader';
import './About.css';

const About = () => {
    const certifications = [
        "American Board of Surgery",
        "Fellow, American College of Surgeons (FACS)",
        "Indian Association of Surgeons",
        "Society of Thoracic Surgeons"
    ];

    return (
        <section className="about" id="about">
            <div className="about__container">
                <div className="about__grid">
                    <motion.div
                        className="about__image-block"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                    >
                        <div className="about__image-frame">
                            <img src="./public/op.png" alt="Clinical Excellence" />
                        </div>
                        <div className="experience-badge">
                            <span className="experience-badge__years">22+</span>
                            <span className="experience-badge__text">Years of Clinical Excellence</span>
                        </div>
                    </motion.div>

                    <div className="about__content">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                        >
                            <SectionHeader
                                label="Professional Profile"
                                title="Clinical Excellence Backed by <em>Experience</em>"
                                subtitle="Dr. Alexander Mercer provides world-class surgical expertise with a deep commitment to the local community's health and well-being."
                            />
                        </motion.div>

                        <motion.div
                            className="about__text"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            <p>
                                With over two decades of experience, Dr. Mercer has established himself as a
                                leading voice in advanced surgical procedures. His approach combines
                                <strong> technical mastery</strong> with a <strong>calm, patient-centric
                                    methodology</strong> that ensures every individual feels heard and supported.
                            </p>
                            <p>
                                Having trained at world-renowned institutions, he brought his expertise back
                                to Coimbatore to serve the region's complex surgical needs, currently leading
                                teams at PSG Hospitals and maintaining a private practice focused on
                                minimally invasive and cardiothoracic interventions.
                            </p>
                        </motion.div>

                        <motion.div
                            className="about__certs"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <p className="about__certs-label">Board Certifications & Fellowships</p>
                            <div className="cert-chips">
                                {certifications.map((cert, index) => (
                                    <span key={index} className="cert-chip">{cert}</span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

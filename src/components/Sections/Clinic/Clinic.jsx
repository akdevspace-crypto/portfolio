import React from 'react';
import { useScrollObserver } from '../../../hooks/useScrollObserver';
import SectionHeader from '../../UI/SectionHeader';
import Card from '../../UI/Card';
import { motion } from 'framer-motion';
import './Clinic.css';

const Clinic = () => {
    const addToRefs = useScrollObserver();

    return (
        <section className="clinic" id="clinic">
            <div className="clinic__container">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <SectionHeader
                        label="Visit Us"
                        title="The <em>Clinic</em>"
                    />
                </motion.div>

                <div className="clinic__grid">
                    <div className="clinic__map fade-up" ref={addToRefs}>
                        <iframe
                            title="Clinic Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62661.42398555909!2d76.92443658514936!3d11.012117565355604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb3%3A0x295a30ef1cad1977!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: 'var(--radius-md)', minHeight: '400px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                    <div className="clinic__details">
                        <div className="fade-up" ref={addToRefs}>
                            <Card className="clinic__info-card interactive-card">
                                <h3 className="clinic__info-title">Visiting Hours</h3>
                                <ul className="clinic__hours">
                                    <li><span>Monday – Friday</span><span>8:00 AM – 6:00 PM</span></li>
                                    <li><span>Saturday</span><span>9:00 AM – 2:00 PM</span></li>
                                    <li><span>Sunday</span><span>Closed</span></li>
                                </ul>
                            </Card>
                        </div>

                        <div className="fade-up" ref={addToRefs}>
                            <Card className="clinic__info-card interactive-card">
                                <h3 className="clinic__info-title">Contact Information</h3>
                                <ul className="clinic__contact">
                                    <li>
                                        <span className="clinic__contact-label">Appointment Desk</span>
                                        <a href="tel:+919876543210">+91 98765 43210</a>
                                    </li>
                                    <li>
                                        <span className="clinic__contact-label">Emergency Line</span>
                                        <a href="tel:+919876543211">+91 98765 43211</a>
                                    </li>
                                    <li>
                                        <span className="clinic__contact-label">Email</span>
                                        <a href="mailto:consult@surgeoncoimbatore.com">consult@surgeoncoimbatore.com</a>
                                    </li>
                                </ul>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clinic;

import React from 'react';
import { motion } from "framer-motion";
import { ArrowRight, Award, Phone } from "lucide-react";
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero__background-ecg">
                <svg className="heartbeat" viewBox="0 0 1000 200" preserveAspectRatio="none">
                    <path d="M0,100 L100,100 L120,60 L140,140 L160,100 L250,100 L270,40 L290,160 L310,100 L400,100 L420,80 L440,120 L460,100 L600,100 L620,20 L640,180 L660,100 L800,100 L820,70 L840,130 L860,100 L1000,100" />
                </svg>
            </div>

            <div className="hero__container">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="hero__content"
                >
                    <p className="hero__label">Senior Consultant Surgeon · Coimbatore</p>

                    <h1 className="hero__title">
                        Advanced Surgical Precision.
                        <span className="hero__title-accent"> Compassionate Healing.</span>
                    </h1>

                    <p className="hero__subtitle">
                        Delivering evidence-based surgical care with modern minimally invasive techniques,
                        focused on safety, faster recovery, and long-term patient outcomes.
                    </p>

                    <div className="hero__emergency">
                        <div className="emergency-tag">
                            <Phone size={16} />
                            Emergency: +91 98765 43210
                        </div>
                    </div>

                    <div className="hero__actions">
                        <a href="#booking" className="btn-premium">
                            Book Consultation <ArrowRight size={18} />
                        </a>

                        <a href="#about" className="btn-outline-premium">
                            View Credentials
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero__portrait"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="hero__portrait-frame">
                        <img src="./public/hero.png" alt="Doctor Portrait" className="hero__portrait-img" />
                    </div>

                    <div className="hero__portrait-badge hospital-badge">
                        <Award size={18} />
                        Board Certified
                    </div>

                    <div className="hero__trust">
                        <div className="hero__trust-item">
                            <span className="hero__trust-number">15,000+</span>
                            <span className="hero__trust-label">Surgeries</span>
                        </div>
                        <div className="hero__trust-item">
                            <span className="hero__trust-number">99.2%</span>
                            <span className="hero__trust-label">Success Rate</span>
                        </div>
                        <div className="hero__trust-item">
                            <span className="hero__trust-number">22 Yrs</span>
                            <span className="hero__trust-label">Experience</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

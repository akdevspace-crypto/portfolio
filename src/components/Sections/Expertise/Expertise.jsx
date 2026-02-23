import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Activity, Scissors, Stethoscope, Cpu } from "lucide-react";
import SectionHeader from '../../UI/SectionHeader';
import Card from '../../UI/Card';
import './Expertise.css';

const Expertise = () => {
    const specs = [
        {
            title: 'Cardiothoracic Surgery',
            desc: 'Advanced heart and chest surgical procedures including bypass grafting, valve repair, and thoracic oncologic resections.',
            tag: '2,400+ Procedures',
            icon: <HeartPulse size={36} className="icon" />
        },
        {
            title: 'Minimally Invasive Surgery',
            desc: 'Laparoscopic and robotic-assisted procedures that minimize tissue trauma and accelerate patient recovery timelines.',
            tag: '5,800+ Procedures',
            icon: <Activity size={36} className="icon" />
        },
        {
            title: 'Reconstructive Surgery',
            desc: 'Complex tissue reconstruction following trauma, oncologic resection, or congenital anomalies, restoring form and function.',
            tag: '3,200+ Procedures',
            icon: <Scissors size={36} className="icon" />
        },
        {
            title: 'Surgical Oncology',
            desc: 'Curative and palliative cancer surgery with emphasis on margin-negative resections and organ preservation.',
            tag: '2,100+ Procedures',
            icon: <Stethoscope size={36} className="icon" />
        }
    ];

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -10;
        const rotateY = ((x / rect.width) - 0.5) * 10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const resetTilt = (e) => {
        e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
    };

    return (
        <section className="expertise" id="expertise">
            <div className="expertise__container">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <SectionHeader
                        label="Areas of Expertise"
                        title="Clinical <em>Specializations</em>"
                        subtitle="Every procedure is executed with meticulous precision, leveraging decades of surgical experience to ensure optimal patient outcomes."
                    />
                </motion.div>

                <div className="expertise__grid card-container">
                    {specs.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{
                                y: -12,
                                scale: 1.02,
                                transition: { type: "spring", stiffness: 400, damping: 17 }
                            }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            style={{ zIndex: 1 }}
                        >
                            <Card
                                className="spec-card tilt-card"
                                onMouseMove={handleMouseMove}
                                onMouseLeave={resetTilt}
                            >
                                <div className="spec-card__content">
                                    <div className="spec-card__icon-wrapper">
                                        {spec.icon}
                                    </div>
                                    <h3 className="spec-card__title">{spec.title}</h3>
                                    <p className="spec-card__desc">{spec.desc}</p>
                                    <div className="spec-card__meta">
                                        <span className="spec-card__tag">{spec.tag}</span>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Expertise;

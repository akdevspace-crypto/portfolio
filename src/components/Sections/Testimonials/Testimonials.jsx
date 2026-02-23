import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../UI/SectionHeader';
import Card from '../../UI/Card';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            quote: "Dr. Mercer performed a complex cardiac procedure on my father. From the first consultation to post-operative care, his attentiveness and expertise gave our entire family confidence.",
            author: "Sarah Mitchell",
            role: "Patient's Family",
            location: "Coimbatore",
        },
        {
            quote: "After being told by three surgeons that my condition was inoperable, Dr. Mercer took the time to find a way. He didn't just operate — he restored my quality of life.",
            author: "James Richardson",
            role: "Patient",
            location: "Ganga Hospital",
        },
        {
            quote: "As a fellow physician, I hold Dr. Mercer in the highest regard. His technical mastery is matched only by his bedside manner. I referred my own mother to him.",
            author: "Dr. Karen Liu",
            role: "Referring Physician",
            location: "PSG Hospitals",
        }
    ];

    return (
        <section className="testimonials" id="testimonials">
            <div className="testimonials__container">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <SectionHeader
                        label="Patient Success Stories"
                        title="Patient Experiences & <em>Outcomes</em>"
                        align="center"
                    />
                </motion.div>

                <div className="testimonials__grid">
                    {testimonials.map((test, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            viewport={{ once: true }}
                        >
                            <Card className="testimonial-card interactive-card">
                                <blockquote className="testimonial-card__quote">
                                    "{test.quote}"
                                </blockquote>
                                <div className="testimonial-card__author">
                                    <div className="testimonial-card__info">
                                        <p className="testimonial-card__name">{test.author}</p>
                                        <p className="testimonial-card__role">
                                            {test.role} · <span className="testimonial-card__loc">{test.location}</span>
                                        </p>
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

export default Testimonials;

import React from 'react';
import { ShieldCheck, GraduationCap, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import './CertificationsStrip.css';

export default function CertificationsStrip() {
    return (
        <section className="cert-strip">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="cert-strip__container"
            >
                <div className="cert-item">
                    <ShieldCheck size={28} />
                    <span>Board Certified Surgeon</span>
                </div>

                <div className="cert-item">
                    <GraduationCap size={28} />
                    <span>Fellowship Trained</span>
                </div>

                <div className="cert-item">
                    <Building2 size={28} />
                    <span>20+ Years Experience</span>
                </div>
            </motion.div>
        </section>
    );
}

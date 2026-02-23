import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import SectionHeader from '../../UI/SectionHeader';
import Card from '../../UI/Card';
import './Stats.css';

const StatCard = ({ target, label, suffix, isDecimal }) => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.5 });

    const count = useMotionValue(0);
    const rounded = useTransform(count, latest => {
        if (isDecimal) {
            return latest.toFixed(1);
        }
        return Math.floor(latest).toLocaleString();
    });

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, target, {
                duration: 2,
                ease: "easeOut"
            });
            return controls.stop;
        }
    }, [isInView, target, count]);

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Card className="stat-card interactive-card">
                <span className="stat-card__number">
                    <motion.span>{rounded}</motion.span>{suffix}
                </span>
                <p className="stat-card__label">{label}</p>
            </Card>
        </motion.div>
    );
};


const Stats = () => {
    const stats = [
        { target: 15000, label: 'Surgeries Completed', suffix: '+' },
        { target: 99.2, label: 'Success Rate', suffix: '%', isDecimal: true },
        { target: 22, label: 'Years of Experience', suffix: '' },
        { target: 14, label: 'International Awards', suffix: '' }
    ];

    return (
        <section className="stats" id="stats">
            <div className="stats__container">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <SectionHeader
                        label="By the Numbers"
                        title="Proven Surgical <em>Outcomes</em>"
                        align="center"
                    />
                </motion.div>

                <div className="stats__grid">
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;

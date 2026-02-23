import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FeatureCards.css';

const FeatureCards = () => {
    useScrollReveal();

    return (
        <section className="feature-cards">
            <div className="container feature-cards__container">
                <div className="feature-card reveal stagger-1">
                    <span className="card-tag">Advanced Technology</span>
                    <h3>Robotic Precision</h3>
                    <p>Leveraging state-of-the-art da Vinci systems for microscopic surgical accuracy.</p>
                </div>

                <div className="feature-card feature-card--featured reveal">
                    <span className="card-tag">Experience</span>
                    <h3>8,000+ Successes</h3>
                    <p>A legacy of surgical excellence across international cardiothoracic institutes.</p>
                </div>

                <div className="feature-card reveal stagger-2">
                    <span className="card-tag">Global Standards</span>
                    <h3>Clinical Empathy</h3>
                    <p>Merging high-rigor medical science with sovereign patient understanding.</p>
                </div>
            </div>
        </section>
    );
};

export default FeatureCards;

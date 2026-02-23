import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CredentialsStrip.css';

const CredentialsStrip = () => {
    useScrollReveal();

    const credentials = [
        { number: '20+', label: 'Years Experience' },
        { number: '15,000+', label: 'Successful Cases' },
        { number: '99%', label: 'Precision Rate' },
        { number: '12', label: 'Academic Publications' },
    ];

    return (
        <div className="credentials-strip section--white">
            <div className="container credentials-strip__container">
                {credentials.map((item, index) => (
                    <React.Fragment key={index}>
                        <div className="credentials-strip__item reveal stagger-1">
                            <div className="credentials-strip__number">{item.number}</div>
                            <div className="credentials-strip__label">{item.label}</div>
                        </div>
                        {index < credentials.length - 1 && (
                            <div className="credentials-strip__divider reveal"></div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default CredentialsStrip;

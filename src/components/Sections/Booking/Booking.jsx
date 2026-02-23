import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollObserver } from '../../../hooks/useScrollObserver';
import SectionHeader from '../../UI/SectionHeader';
import Card from '../../UI/Card';
import Button from '../../UI/Button';
import './Booking.css';

const Booking = () => {
    const addToRefs = useScrollObserver();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        specialization: '',
        message: ''
    });
    const [status, setStatus] = useState('idle');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            // Placeholder for real API
            setTimeout(() => setStatus('success'), 1500);
        } catch (err) {
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <section className="booking" id="booking">
                <div className="booking__container">
                    <Card className="booking__success fade-up revealed">
                        <div className="booking__success-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>
                        <h3>Request Received</h3>
                        <p>Our patient coordinator in Coimbatore will contact you within 4 business hours to confirm your private consultation.</p>
                        <Button onClick={() => setStatus('idle')} variant="outline">Back to Form</Button>
                    </Card>
                </div>
            </section>
        );
    }

    return (
        <section className="booking" id="booking">
            <div className="booking__container">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <div className="booking__grid">
                        <div className="booking__info">
                            <div className="clinic-badge">Main Clinic · Coimbatore</div>
                            <SectionHeader
                                label="Get Started"
                                title="Request a <em>Consultation</em>"
                                subtitle="Take the first step toward specialized care. Our team will guide you through the appointment process with absolute confidentiality."
                            />

                            <div className="whatsapp-prompt">
                                <p>Need a quicker response?</p>
                                <Button
                                    href="https://wa.me/919876543210"
                                    variant="outline"
                                    className="whatsapp-btn"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.433 5.626 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    WhatsApp Quick Book
                                </Button>
                            </div>
                        </div>

                        <div className="booking__form-side">
                            <Card className="booking__form-card">
                                <form onSubmit={handleSubmit} className="booking-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>First Name</label>
                                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Arun" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name</label>
                                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Kumar" required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98XXX XXXXX" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Specialization</label>
                                        <select name="specialization" value={formData.specialization} onChange={handleChange} required>
                                            <option value="">Select a service</option>
                                            <option value="cardiothoracic">Cardiothoracic Surgery</option>
                                            <option value="minimally-invasive">Minimally Invasive Surgery</option>
                                            <option value="reconstructive">Reconstructive Surgery</option>
                                            <option value="oncology">Surgical Oncology</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Additional Details (Optional)</label>
                                        <textarea name="message" value={formData.message} onChange={handleChange} rows="3" placeholder="Briefly describe your concern..."></textarea>
                                    </div>
                                    <Button type="submit" variant="primary" className="btn--full" disabled={status === 'loading'}>
                                        {status === 'loading' ? 'Processing...' : 'Request Appointment'}
                                    </Button>
                                    <p className="form-disclaimer">Privacy guaranteed. Response within 4 business hours.</p>
                                </form>
                            </Card>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Booking;

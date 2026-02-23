import React from 'react';
import MainLayout from './components/Layout/MainLayout';
import Hero from './components/Sections/Hero/Hero';
import CertificationsStrip from './components/Sections/CertificationsStrip/CertificationsStrip';
import About from './components/Sections/About/About';
import Expertise from './components/Sections/Expertise/Expertise';
import Stats from './components/Sections/Stats/Stats';
import Testimonials from './components/Sections/Testimonials/Testimonials';
import Clinic from './components/Sections/Clinic/Clinic';
import Booking from './components/Sections/Booking/Booking';
function App() {
    return (
        <MainLayout>
            <Hero />
            <CertificationsStrip />
            <About />
            <Expertise />
            <Stats />
            <Testimonials />
            <Clinic />
            <Booking />
        </MainLayout>
    );
}

export default App;

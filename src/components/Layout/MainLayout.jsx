import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import WhatsAppFloat from '../UI/WhatsAppFloat';

const MainLayout = ({ children }) => {
    return (
        <div className="app">
            <Navbar />
            <main>
                {children}
            </main>
            <Footer />
            <WhatsAppFloat />
        </div>
    );
};

export default MainLayout;

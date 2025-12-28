import React from 'react';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import AboutSection from '../components/AboutSection';
import CoursesSection from '../components/CoursesSection';
import AppDownload from '../components/AppDownload';
import SuccessStories from '../components/SuccessStories';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const HomePage = () => {
    return (
        <>
            <Navbar />
            <HeroSlider />
            <AboutSection />
            <CoursesSection />
            <AppDownload />
            <SuccessStories />
            <ContactSection />
            <WhatsAppButton />
            <Footer />
        </>
    );
};

export default HomePage;

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Phone, Globe } from 'lucide-react';
import student from '../assets/hero.png';
import bgTexture from '../assets/bg_texture.png';
import logo from '../assets/logo.jpg';
import EnrollmentPopup from './EnrollmentPopup';

const HeroSlider = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);


    const contactInfo = [
        { icon: <Phone className="h-5 w-5" />, text: "Friends Academy - The Best Coaching Centre for TRB Botany Exams | Admissions Open | Contact: +91 744 904 4970" }
    ];

    // We can still use a slider structure if desired, 
    // but for now, we'll implement the single detailed hero conceptualized by the user.
    // Ideally, we can have multiple slides with similar structure but different content.

    return (
        <div id="home" className="relative w-full overflow-hidden bg-[#e6f0e6] pt-[120px]">
            {/* Background Texture - Absolute to cover full area */}
            <div className="absolute inset-0 z-0">
                <img
                    src={bgTexture}
                    alt="Background"
                    className="w-full h-full object-cover opacity-60"
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0 md:pt-12 md:pb-0 flex flex-col md:flex-row items-center">

                {/* Left Content */}
                <div className="w-full md:w-1/2 flex flex-col items-start text-left space-y-4 md:space-y-6">
                    {/* Top Logo centered above text for mobile, or start for desktop? 
                        Reference shows logo at top center/right. Let's keep it clean.
                        Maybe just text here.
                    */}

                    <div className="bg-white/80 backdrop-blur-sm p-2 rounded-lg inline-block md:hidden mb-4 self-center shadow-sm">
                        <img src={logo} alt="Logo" className="h-12 md:h-20 w-auto" />
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1e4d2b] leading-tight drop-shadow-sm">
                        ACE YOUR <br />
                        <span className="text-[#d97706]">BOTANY EXAMS!</span>
                    </h1>

                    <div className="space-y-3">
                        <div className="flex items-center space-x-3 text-lg md:text-xl font-semibold text-gray-800">
                            <CheckCircle className="text-red-600 h-6 w-6" fill="transparent" strokeWidth={3} />
                            <span>Expert Faculty</span>
                        </div>
                        <div className="flex items-center space-x-3 text-lg md:text-xl font-semibold text-gray-800">
                            <CheckCircle className="text-red-600 h-6 w-6" fill="transparent" strokeWidth={3} />
                            <span>Comprehensive Study Material</span>
                        </div>
                        <div className="flex items-center space-x-3 text-lg md:text-xl font-semibold text-gray-800">
                            <CheckCircle className="text-red-600 h-6 w-6" fill="transparent" strokeWidth={3} />
                            <span>Regular Mock Tests</span>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            onClick={() => setIsPopupOpen(true)}
                            className="bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold text-xl py-3 px-8 rounded-md shadow-lg transform transition hover:scale-105 uppercase tracking-wide border-2 border-white/20"
                        >
                            Enroll Now!
                        </button>
                    </div>
                </div>

                {/* Right Content - Student Image */}
                <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center md:justify-end relative">
                    {/* Center Logo for Desktop in a badge style if needed, or just let the navbar handle it.
                        User ref image has logo in center top. 
                        Let's add a floating logo badge near student?
                    */}
                    <div className="hidden md:flex absolute -top-10 left-0 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-green-100 z-20">
                        <img src={logo} alt="Logo" className="h-16 w-auto" />
                    </div>

                    <img
                        src={student}
                        alt="Student"
                        className="w-full max-w-sm md:max-w-md lg:max-w-lg object-contain drop-shadow-2xl z-10"
                    />
                </div>
            </div>

            {/* Bottom Contact Bar - Horizontal Marquee */}
            <div className="w-full bg-[#1e4d2b] py-3 relative z-20 overflow-hidden h-12 flex items-center">
                <div className="w-full overflow-hidden flex items-center">
                    <div className="animate-marquee flex items-center space-x-12 w-full">
                        {/* Repeat content to ensure continuous feel or just loop once depending on CSS */}
                        {[...contactInfo, ...contactInfo, ...contactInfo, ...contactInfo, ...contactInfo, ...contactInfo].map((item, index) => (
                            <div key={index} className="flex items-center space-x-3 text-white font-medium shrink-0">
                                {item.icon}
                                <span className="text-sm md:text-lg tracking-wide whitespace-nowrap">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <EnrollmentPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
        </div>
    );
};

export default HeroSlider;

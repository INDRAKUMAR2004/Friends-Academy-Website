import React, { useState } from 'react';
import { Award, BookOpen, TrendingUp, Users, Target, Clock, ArrowRight } from 'lucide-react';
import EnrollmentPopup from './EnrollmentPopup';

const AboutSection = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const features = [
        {
            icon: <Award className="w-8 h-8 text-[#d97706]" />,
            title: "Expert Faculty",
            description: "Learn from the best minds with years of experience in TRB Botany coaching."
        },
        {
            icon: <BookOpen className="w-8 h-8 text-[#d97706]" />,
            title: "Comprehensive Material",
            description: "Meticulously crafted study materials covering the entire syllabus in depth."
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-[#d97706]" />,
            title: "Proven Results",
            description: "Consistently producing top rankers and successful candidates every year."
        },
        {
            icon: <Users className="w-8 h-8 text-[#d97706]" />,
            title: "Personalized Attention",
            description: "Small batch sizes to ensure every student gets individual guidance."
        },
        {
            icon: <Target className="w-8 h-8 text-[#d97706]" />,
            title: "Mock Tests",
            description: "Regular tests to assess performance and improve exam readiness."
        },
        {
            icon: <Clock className="w-8 h-8 text-[#d97706]" />,
            title: "Efficient Time Management",
            description: "Strategies to maximize scoring within the exam duration."
        }
    ];

    return (
        <section id="about" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* About Us Header */}
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-[#d97706] tracking-wide uppercase mb-2">Who We Are</h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-[#1e4d2b] mb-4">
                        Review Friends Academy
                    </h3>
                    <div className="w-20 h-1 bg-[#d97706] mx-auto rounded-full mb-6"></div>
                    <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                        Dedicated to empowering aspiring educators, Friends Academy stands as a beacon of excellence in TRB Botany coaching.
                        With a focus on conceptual clarity and exam-oriented strategies, we help you transform your dreams into reality.
                    </p>
                </div>

                {/* Why Choose Us Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
                            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-100">
                                {feature.icon}
                            </div>
                            <h4 className="text-xl font-bold text-[#1e4d2b] mb-3 group-hover:text-[#d97706] transition-colors">
                                {feature.title}
                            </h4>
                            <p className="text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Stats Section (Optional but looks good) */}
                <div className="mt-20 bg-[#1e4d2b] rounded-2xl p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row justify-around items-center text-center space-y-8 md:space-y-0 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>
                    </div>

                    <div className="relative z-10">
                        <div className="text-4xl md:text-5xl font-extrabold text-[#f59e0b] mb-2">15+</div>
                        <div className="text-gray-200 font-medium tracking-wide">Years of Excellence</div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-4xl md:text-5xl font-extrabold text-[#f59e0b] mb-2">100+</div>
                        <div className="text-gray-200 font-medium tracking-wide">Selections</div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-4xl md:text-5xl font-extrabold text-[#f59e0b] mb-2">100%</div>
                        <div className="text-gray-200 font-medium tracking-wide">Commitment</div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-16 text-center">
                    <button
                        onClick={() => setIsPopupOpen(true)}
                        className="inline-flex items-center space-x-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xl py-4 px-10 rounded-full shadow-lg transform transition hover:scale-105"
                    >
                        <span>Join Our Success Story</span>
                        <ArrowRight className="w-6 h-6" />
                    </button>
                </div>

                <EnrollmentPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />

            </div>
        </section>
    );
};

export default AboutSection;

import React from 'react';
import { Quote, Star } from 'lucide-react';

const SuccessStories = () => {
    const testimonials = [
        {
            name: "Priya S.",
            quote: "The test series was the game changer for me. The questions were exactly on par with the actual exam standards, covering every corner of the syllabus.",
            stars: 5
        },
        {
            name: "Karthik R.",
            quote: "I never expected such detailed feedback. It helped me identify my weak areas immediately. The simplified notes were a huge bonus for last-minute revision.",
            stars: 5
        },
        {
            name: "Anitha M.",
            quote: "Friends Academy offers the most comprehensive material. I highly recommend it to anyone serious about clearing the TRB Botany exam.",
            stars: 5
        },
        {
            name: "Suresh K.",
            quote: "The mock tests gave me the confidence I needed. Real-time ranking helped me push my limits. Thank you for the constant support!",
            stars: 5
        },
        {
            name: "Divya B.",
            quote: "Excellent coaching! The concepts were explained so clearly. The online portal is very user-friendly and reliable.",
            stars: 5
        },
        {
            name: "Rajesh T.",
            quote: "A perfectly structured course. Time management tips shared by the faculty were incredibly useful during the main exam.",
            stars: 5
        }
    ];

    return (
        <section id="success-stories" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[#d97706]/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1e4d2b]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-[#1e4d2b]/10 text-[#1e4d2b] text-sm font-bold tracking-wider uppercase mb-4">
                        Student Voices
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
                        Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e4d2b] to-[#d97706]">Success</span>
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Hear from the aspirants who transformed their preparation journey with us and achieved their teaching dreams.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((story, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group">

                            {/* Quote Icon */}
                            <div className="absolute top-6 right-8 text-[#d97706]/20 group-hover:text-[#d97706]/40 transition-colors">
                                <Quote className="w-10 h-10 fill-current" />
                            </div>

                            {/* Stars */}
                            <div className="flex text-[#d97706] mb-6">
                                {[...Array(story.stars)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>

                            {/* Content */}
                            <blockquote className="text-gray-600 leading-relaxed mb-8 font-medium relative z-10">
                                "{story.quote}"
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1e4d2b] to-[#143d20] flex items-center justify-center text-white font-bold text-lg shadow-md">
                                    {story.name.charAt(0)}
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-base font-bold text-gray-900">{story.name}</h4>
                                    <span className="text-xs text-gray-400 uppercase tracking-wide">Aspirant</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default SuccessStories;

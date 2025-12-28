import React from 'react';
import playstoreBtn from '../assets/playstore.png';

const AppDownload = () => {
    return (
        <section className="py-16 bg-white relative overflow-hidden">

            {/* Abstract Glow Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d97706] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4ade80] rounded-full mix-blend-screen filter blur-[100px] opacity-10 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="relative overflow-hidden bg-gradient-to-br from-[#1e4d2b] via-[#143d20] to-[#0b2913] rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10 group transition-all duration-500 hover:shadow-green-900/20">

                    {/* Shimmer Effect on Card */}
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-0 pointer-events-none"></div>

                    {/* Text Content */}
                    <div className="text-center md:text-left relative z-10 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200 mb-4 tracking-tight">
                            Download the Friends Academy App
                        </h2>
                        <p className="text-gray-300 text-lg font-light leading-relaxed">
                            Unlock your potential with on-the-go access to premium test series, expert materials, and real-time performance analytics.
                        </p>
                    </div>

                    {/* CTA Button */}
                    <div className="shrink-0 relative z-10 transform transition-transform hover:scale-105 active:scale-95 duration-300">
                        <div className="absolute -inset-4 bg-[#d97706]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <a href="#" className="relative block">
                            <img src={playstoreBtn} alt="Get it on Google Play" className="h-20 w-auto" />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AppDownload;

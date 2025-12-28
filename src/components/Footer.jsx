import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Footer = () => {
    return (
        <footer className="bg-[#0b2913] text-white pt-20 pb-10 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="footer-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M0 0h40v40H0z" fill="none" />
                        <path d="M20 20l20 20M20 20L0 40" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#footer-pattern)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div>
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="bg-white p-2 rounded-xl shadow-lg inline-block">
                                <img src={logo} alt="Friends Academy Logo" className="h-24 w-auto rounded-lg" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight mb-4 hidden">Friends Academy</h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Empowering future educators with top-tier coaching for TRB Botany exams. Join us to turn your teaching dreams into reality.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#d97706] transition-colors duration-300">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#d97706]">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', link: '#home' },
                                { name: 'About Us', link: '#about' },
                                { name: 'Courses', link: '#courses' },
                                { name: 'Success Stories', link: '#success-stories' },
                                { name: 'Contact', link: '#contact' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <a href={item.link} className="text-gray-400 hover:text-white transition-colors flex items-center group">
                                        <ChevronRight className="w-4 h-4 mr-2 text-[#d97706] opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Courses */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#d97706]">Our Courses</h4>
                        <ul className="space-y-4">
                            {['School Book Test Series', 'Topic Wise Tests', 'Full Syllabus Mock', 'Study Materials'].map((item) => (
                                <li key={item}>
                                    <a href="#courses" className="text-gray-400 hover:text-white transition-colors flex items-center group">
                                        <ChevronRight className="w-4 h-4 mr-2 text-[#d97706] opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter / Contact Summary */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#d97706]">Stay Updated</h4>
                        <p className="text-gray-400 mb-4">Subscribe to get the latest exam updates and study tips.</p>
                        <form className="mb-6">
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#d97706] transition-colors"
                                />
                                <button className="absolute right-2 top-2 bottom-2 bg-[#d97706] hover:bg-[#b45309] text-white px-4 rounded-md text-sm font-bold transition-colors">
                                    Join
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col items-center justify-center">
                    <p className="text-gray-500 text-sm text-center mb-2">
                        © {new Date().getFullYear()} Friends Academy. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <span>Designed & Developed by</span>
                        <a href="#" className="text-[#d97706] font-bold hover:underline">Tekno Spot</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

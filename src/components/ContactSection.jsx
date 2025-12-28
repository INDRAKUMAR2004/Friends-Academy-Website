import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000); // Reset after 3 seconds
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <section id="contact" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">

            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#d97706]/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#1e4d2b]/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-[#d97706] tracking-wide uppercase mb-2">Connect With Us</h2>
                    <h3 className="text-4xl md:text-5xl font-black text-[#1e4d2b] mb-4 tracking-tight">
                        Get in Touch
                    </h3>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-[#1e4d2b] to-[#d97706] mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">

                    {/* Contact Information */}
                    <div className="w-full lg:w-5/12 space-y-8 flex flex-col justify-center">
                        <div className="prose prose-lg text-gray-500 mb-8">
                            <p>We're here to help you achieve your teaching dreams. Reach out to us for any queries about admissions, courses, or materials.</p>
                        </div>

                        {/* Info Cards */}
                        <div className="space-y-6">
                            {[
                                { icon: MapPin, title: "Visit Us", content: "Friends Academy, 3rd Street, Gandhipuram, Coimbatore - 641012.", color: "text-[#1e4d2b]", bg: "bg-[#1e4d2b]/10" },
                                { icon: Phone, title: "Call Priority Support", content: <>+91 744 904 4970<br />+91 962 138 3875</>, color: "text-[#d97706]", bg: "bg-[#d97706]/10" },
                                { icon: Mail, title: "Email Us", content: "admissions@friendsacademy.com", color: "text-[#1e4d2b]", bg: "bg-[#1e4d2b]/10" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start space-x-6 p-6 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#d97706]/20 transition-all duration-300 group">
                                    <div className={`w-14 h-14 ${item.bg} rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                        <item.icon className={`w-7 h-7 ${item.color}`} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>
                                        <p className="text-gray-600 leading-relaxed font-medium">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="w-full lg:w-7/12">
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
                            {/* Decorative Form Header */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#1e4d2b] via-[#d97706] to-[#1e4d2b]"></div>

                            <div className="p-8 md:p-12">
                                <h4 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h4>
                                <p className="text-gray-500 mb-8">Fill out the form and our team will get back to you within 24 hours.</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#1e4d2b] focus:border-transparent outline-none transition-all placeholder-gray-400 font-medium"
                                                placeholder="Your Name"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="phone" className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#1e4d2b] focus:border-transparent outline-none transition-all placeholder-gray-400 font-medium"
                                                placeholder="Mobile Number"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#1e4d2b] focus:border-transparent outline-none transition-all placeholder-gray-400 font-medium"
                                            placeholder="you@email.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-semibold text-gray-700 ml-1">Your Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="4"
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-[#1e4d2b] focus:border-transparent outline-none transition-all placeholder-gray-400 font-medium resize-none"
                                            placeholder="Write your query here..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center space-x-3 transition-all duration-300 shadow-lg ${isSubmitted
                                            ? 'bg-green-600 text-white cursor-default'
                                            : 'bg-gradient-to-r from-[#d97706] to-[#b45309] text-white hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]'
                                            }`}
                                        disabled={isSubmitted}
                                    >
                                        {isSubmitted ? (
                                            <>
                                                <CheckCircle className="w-6 h-6" />
                                                <span>Message Sent Successfully!</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Message Now</span>
                                                <Send className="w-5 h-5" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;

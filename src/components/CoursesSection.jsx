import React, { useState } from 'react';
import { Book, FileText, Layers, CheckCircle } from 'lucide-react';
import EnrollmentPopup from './EnrollmentPopup';

const CoursesSection = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const courses = [
        {
            id: 1,
            title: "School Book Test",
            icon: <Book className="w-12 h-12 text-white" />,
            description: "Thorough coverage of all school textbooks to build a strong foundation.",
            features: ["Chapter-wise coverage", "Line-by-line questions", " Foundation strengthening"]
        },
        {
            id: 2,
            title: "Topic Wise Test",
            icon: <Layers className="w-12 h-12 text-white" />,
            description: "In-depth testing of specific botany topics to master every concept.",
            features: ["Targeted practice", "Weakness identification", "Detailed analysis"]
        },
        {
            id: 3,
            title: "Full Test",
            icon: <FileText className="w-12 h-12 text-white" />,
            description: "Complete syllabus mock exams simulating the actual TRB pattern.",
            features: ["Exam simulation", "Time management check", "All-India ranking"]
        }
    ];

    return (
        <section id="courses" className="py-20 bg-[#f9fafb]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-[#d97706] tracking-wide uppercase mb-2">Our Programs</h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-[#1e4d2b] mb-4">
                        Specialized Test Series
                    </h3>
                    <div className="w-20 h-1 bg-[#d97706] mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col">

                            {/* Card Header with Icon */}
                            <div className="bg-[#1e4d2b] p-8 flex justify-center items-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[#d97706] opacity-10 rounded-full scale-150 translate-x-10 translate-y-10"></div>
                                <div className="relative z-10 bg-white/20 p-4 rounded-full backdrop-blur-sm">
                                    {course.icon}
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-8 flex-1 flex flex-col">
                                <h4 className="text-2xl font-bold text-gray-900 mb-3 text-center">{course.title}</h4>
                                <p className="text-gray-600 text-center mb-6 leading-relaxed">
                                    {course.description}
                                </p>

                                <div className="space-y-3 mb-8 flex-1">
                                    {course.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center text-sm text-gray-700">
                                            <CheckCircle className="w-4 h-4 text-[#d97706] mr-2 shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setIsPopupOpen(true)}
                                    className="w-full block text-center bg-gray-50 hover:bg-[#1e4d2b] text-[#1e4d2b] hover:text-white font-bold py-3 px-4 rounded-lg border-2 border-[#1e4d2b] transition-colors duration-300"
                                >
                                    Enroll Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <EnrollmentPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
            </div>
        </section>
    );
};

export default CoursesSection;

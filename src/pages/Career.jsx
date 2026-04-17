import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock } from 'lucide-react';

const Career = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        linkedin: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const jobs = [
        { title: 'Software Engineer Intern', location: 'Remote', type: 'Full-time' },
        { title: 'Software QA Tester Intern', location: 'Remote', type: 'Full-time' },
        { title: 'Project Coordinator Intern', location: 'Remote', type: 'Full-time' },
        { title: 'UX/UI Designer Intern', location: 'Remote', type: 'Contract' },
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            await addDoc(collection(db, 'applications'), {
                ...formData,
                submittedAt: new Date()
            });
            setStatus({ type: 'success', message: 'Application submitted successfully! We will be in touch.' });
            setFormData({ name: '', email: '', role: '', linkedin: '' });
        } catch (error) {
            console.error("Error adding document: ", error);
            setStatus({ type: 'error', message: 'There was an error submitting your application. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-[#050a30] mb-6">Join BeyondSphere</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    We are always looking for visionary thinkers, brilliant engineers, and creative minds to help us build the future of enterprise software.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Open Positions */}
                <div>
                    <h2 className="text-2xl font-bold text-[#050a30] mb-8 flex items-center">
                        <Briefcase className="mr-3 text-blue-500" /> Open Positions
                    </h2>
                    <div className="space-y-6">
                        {jobs.map((job, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                            >
                                <h3 className="text-xl font-bold text-[#050a30] mb-3">{job.title}</h3>
                                <div className="flex space-x-4 text-sm text-gray-500">
                                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</span>
                                    <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {job.type}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Application Form */}
                <div className="bg-[#f4f6fc] p-8 rounded-2xl shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-5 rounded-bl-full pointer-events-none"></div>

                    <h2 className="text-2xl font-bold text-[#050a30] mb-6">Submit Application</h2>

                    {status.message && (
                        <div className={`p-4 mb-6 rounded-lg text-sm font-medium ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {status.message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-[#050a30] mb-1">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                                placeholder="Jane Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[#050a30] mb-1">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                                placeholder="jane@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-[#050a30] mb-1">Position Applied For</label>
                            <select
                                id="role"
                                name="role"
                                required
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                            >
                                <option value="" disabled>Select a role...</option>
                                {jobs.map((job, idx) => (
                                    <option key={idx} value={job.title}>{job.title}</option>
                                ))}
                                <option value="Other">Other / Spontaneous Application</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="linkedin" className="block text-sm font-medium text-[#050a30] mb-1">LinkedIn Profile URL</label>
                            <input
                                type="url"
                                id="linkedin"
                                name="linkedin"
                                required
                                value={formData.linkedin}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                                placeholder="https://linkedin.com/in/username"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 text-white font-bold rounded-lg transition-all shadow-md ${isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
                                }`}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Career;

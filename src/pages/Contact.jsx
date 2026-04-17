import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            await addDoc(collection(db, 'messages'), {
                ...formData,
                createdAt: new Date()
            });
            setStatus({ type: 'success', message: 'Message sent! We will get back to you shortly.' });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error("Error adding document: ", error);
            setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-[#050a30] mb-6">Contact Us</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Ready to start your digital transformation? Reach out to our team of experts today.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Contact Information */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#050a30] text-white p-10 rounded-2xl shadow-xl relative overflow-hidden"
                >
                    {/* Abstract background */}
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

                    <h2 className="text-3xl font-bold mb-8 relative z-10">Get in Touch</h2>
                    <p className="text-blue-200 mb-12 relative z-10">
                        Fill out the form and our team will get back to you within 24 hours. We're excited to discuss your next big idea.
                    </p>

                    <div className="space-y-8 relative z-10">
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin className="text-blue-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Headquarters</h4>
                                <p className="text-blue-200 mt-1">120 Tech Boulevard, Suite 500<br />Silicon Valley, CA 94025</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                                <Phone className="text-blue-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Phone</h4>
                                <p className="text-blue-200 mt-1">+1 (555) 123-4567<br />Mon-Fri 9am-6pm PST</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                                <Mail className="text-blue-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Email</h4>
                                <p className="text-blue-200 mt-1">hello@beyondsphere.ltd<br />support@beyondsphere.ltd</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                >
                    {status.message && (
                        <div className={`p-4 mb-6 rounded-lg text-sm font-medium ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {status.message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-[#f4f6fc]"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-[#f4f6fc]"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                required
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-[#f4f6fc]"
                                placeholder="How can we help you?"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-[#f4f6fc] resize-none"
                                placeholder="Tell us about your project..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 text-white font-bold rounded-lg transition-all shadow-md flex items-center justify-center ${isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
                                }`}
                        >
                            {isSubmitting ? 'Sending...' : (
                                <>
                                    Send Message
                                    <Send className="w-5 h-5 ml-2" />
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>

            </div>
        </div>
    );
};

export default Contact;

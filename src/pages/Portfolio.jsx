import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: 'Aura Fintech Platform',
            category: 'Web Application & Cloud',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
            desc: 'A high-frequency trading dashboard processing millions of transactions daily utilizing real-time WebSockets and a scalable microservices architecture.'
        },
        {
            title: 'Nexus Health AI',
            category: 'AI Integration',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
            desc: 'Machine learning diagnostic tool integrated into existing hospital EHR systems, improving diagnostic speed by 40% while maintaining HIPAA compliance.'
        },
        {
            title: 'Orbit Logistics',
            category: 'Mobile & IoT',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
            desc: 'End-to-end global supply chain management system bridging native mobile apps for drivers with enterprise logistics command centers.'
        },
        {
            title: 'Vertex E-Commerce',
            category: 'Headless Commerce',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop',
            desc: 'Next.js storefront powered by a granular content management system, delivering sub-second page loads globally for an enterprise retailer.'
        }
    ];

    return (
        <div className="pt-32 pb-24 px-4 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-extrabold text-[#050a30] mb-6 tracking-tight"
                    >
                        Our Work
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        Showcasing the transformative digital products we've shipped for industry leaders across the globe.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.6 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-6 shadow-lg h-80">
                                <div className="absolute inset-0 bg-[#050a30]/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6 z-20">
                                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-[#050a30] font-semibold rounded-full text-sm shadow-sm">
                                        {project.category}
                                    </span>
                                </div>
                                <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg">
                                        <ExternalLink className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-[#050a30] mb-3 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{project.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;

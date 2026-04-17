import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cloud, Cpu, Server, Smartphone, ShieldCheck } from 'lucide-react';

const Services = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const services = [
        { icon: <Code className="w-10 h-10 text-blue-400" />, title: 'Web Application Development', desc: 'Secure, high-performance web applications tailored to your business operations. We build scalable SPAs using React, Next.js, and modern architectural patterns.' },
        { icon: <Smartphone className="w-10 h-10 text-blue-400" />, title: 'Mobile Applications', desc: 'Native and cross-platform mobile experiences that engage users and drive growth across iOS and Android ecosystems.' },
        { icon: <Cloud className="w-10 h-10 text-blue-400" />, title: 'Cloud Architecture & Migration', desc: 'Comprehensive cloud strategies utilizing AWS, Azure, and Google Cloud. We ensure zero-downtime migrations and optimized infrastructure costs.' },
        { icon: <Cpu className="w-10 h-10 text-blue-400" />, title: 'AI & Machine Learning', desc: 'Integrating predictive models and generative AI into your existing workflows to automate tasks and extract actionable intelligence from your data.' },
        { icon: <Server className="w-10 h-10 text-blue-400" />, title: 'DevOps & Infrastructure', desc: 'Automated CI/CD pipelines, container orchestration with Kubernetes, and robust infrastructure as code (IaC) implementation.' },
        { icon: <ShieldCheck className="w-10 h-10 text-blue-400" />, title: 'Cybersecurity & Compliance', desc: 'Rigorous security audits, penetration testing, and implementation of zero-trust architectures to safeguard your digital assets.' }
    ];

    return (
        <div className="pt-32 pb-24 px-4 bg-[#f4f6fc] min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-extrabold text-[#050a30] mb-6 tracking-tight"
                    >
                        Engineering <span className="text-blue-600">Excellence</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        We don't just write code; we architect solutions. Our comprehensive suite of technology services is designed to propel your enterprise into the future.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="w-20 h-20 bg-blue-50/50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors duration-300">
                                <div className="group-hover:text-white transition-colors duration-300">
                                    {service.icon}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-[#050a30] mb-4">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;

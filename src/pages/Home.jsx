import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Code, Cloud, Cpu, Server } from 'lucide-react';

const Home = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const solutions = [
        { icon: <Code className="w-8 h-8 text-blue-400" />, title: 'Web & Mobile Dev', desc: 'Next-gen applications built for scale and performance with modern stacks.' },
        { icon: <Cloud className="w-8 h-8 text-blue-400" />, title: 'Cloud Computing', desc: 'Secure, scalable cloud infrastructure and migration services.' },
        { icon: <Cpu className="w-8 h-8 text-blue-400" />, title: 'AI Integration', desc: 'Intelligent automation and machine learning solutions for your data.' },
        { icon: <Server className="w-8 h-8 text-blue-400" />, title: 'DevOps & CI/CD', desc: 'Streamlined delivery pipelines and robust system reliability.' }
    ];

    const testimonials = [
        { name: 'Sarah Jenkins', role: 'CTO, TechNova', text: 'BeyondSphere completely transformed our legacy systems into a modern, scalable cloud architecture.' },
        { name: 'David Chen', role: 'Founder, StartupX', text: 'The AI integration they delivered increased our operational efficiency by over 300%.' },
        { name: 'Elena Rodriguez', role: 'Director, GlobalCorp', text: 'Outstanding web development. The team is professional, fast, and incredibly skilled.' }
    ];

    return (
        <div className="bg-white overflow-hidden w-full">
            {/* Hero Section */}
            <section className="relative px-4 sm:px-6 lg:px-8 w-full bg-[#050a30] text-white pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-[-20%] left-[20%] w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

                    {/* Cyber grid */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+DQogIDxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4NCiAgPHBhdGggZD0iTTAgMTBoNDBNMTAgMHY0ME0wIDIwaDQwTTIwIDB2NDBNMCAzMGg0ME0zMCAwdjQwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPg0KPC9zdmc+')] z-0 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-blue-300 text-sm font-medium mb-8"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
                        Pioneering the Digital Frontier
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
                    >
                        Beyond Technology. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Beyond Expectations.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-10 leading-relaxed font-light"
                    >
                        BeyondSphere delivers high-performance enterprise software, AI integrations, and scalable cloud architectures to propel your business beyond the competition.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
                    >
                        <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center group">
                            Explore Our Solutions
                            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-gray-600 hover:border-gray-400 text-white rounded-lg font-semibold text-lg transition-all">
                            Contact Sales
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Core Solutions Grid */}
            <section className="py-24 bg-[#f4f6fc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#050a30] mb-4">Core Solutions</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">We engineer comprehensive digital solutions designed for the modern enterprise.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {solutions.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:-translate-y-2 group"
                            >
                                <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-[#050a30] mb-3">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#050a30] mb-4">Client Success</h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Don't just take our word for it. Hear from the leaders we've empowered.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="bg-[#f4f6fc] p-8 rounded-2xl relative"
                            >
                                <div className="text-blue-500 opacity-20 text-6xl absolute top-4 left-4 font-serif">"</div>
                                <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed pt-4">
                                    "{testimonial.text}"
                                </p>
                                <div>
                                    <h4 className="font-bold text-[#050a30]">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-[#050a30] to-blue-900 text-center px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Join the next wave of digital innovation. Let us build the solutions that will drive your company forward.</p>
                    <button className="px-8 py-4 bg-white text-[#050a30] hover:bg-gray-100 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl">
                        Start a Conversation
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;

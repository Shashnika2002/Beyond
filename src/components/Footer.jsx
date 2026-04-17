import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Github, Linkedin, Twitter, Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#03061c] text-[#f4f6fc] pt-16 pb-8 border-t border-gray-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <img
                                src="/LogoA.png"
                                alt="BeyondSphere Logo"
                                className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="font-bold text-2xl tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                BeyondSphere
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mt-4">
                            Pioneering futuristic digital solutions for modern enterprises. We transform complex challenges into elegant, scalable software.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Solutions</h3>
                        <ul className="space-y-3">
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Web Development</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Mobile Applications</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Cloud Architecture</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">AI Integration</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Company</h3>
                        <ul className="space-y-3">
                            <li><Link to="/portfolio" className="text-gray-400 hover:text-blue-400 transition-colors">Our Portfolio</Link></li>
                            <li><Link to="/career" className="text-gray-400 hover:text-blue-400 transition-colors">Careers</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact Us</Link></li>
                            <li><Link to="/admin" className="text-gray-400 hover:text-blue-400 transition-colors">Employee Portal</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Global HQ</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-400">
                                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                                <span>120 Tech Boulevard, Suite 500<br />Silicon Valley, CA 94025</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400">
                                <Phone className="w-5 h-5 flex-shrink-0 text-blue-400" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400">
                                <Mail className="w-5 h-5 flex-shrink-0 text-blue-400" />
                                <span>hello@beyondsphere.ltd</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {currentYear} BeyondSphere Pvt Ltd. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

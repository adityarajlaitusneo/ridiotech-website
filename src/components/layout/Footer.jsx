import { Link } from 'react-router-dom'
import {
    Phone, Mail, MapPin, Linkedin, Twitter, Facebook,
    ArrowRight, Instagram, Youtube
} from 'lucide-react'

const footerLinks = {
    findJobs: [
        { name: 'Search Jobs', href: '/jobs' },
        { name: 'Upload Resume', href: '/find-jobs/upload-resume' },
        { name: 'How We Help', href: '/find-jobs/partner' },
        { name: 'Tech Blog', href: '/blog' },
        { name: 'Portfolio', href: '/portfolio' },
    ],
    hireTalent: [
        { name: 'Contract Talent', href: '/hire-talent/contract' },
        { name: 'Permanent Talent', href: '/hire-talent/permanent' },
        { name: 'Executive Search', href: '/hire-talent/executive-search' },
        { name: 'Remote Talent', href: '/hire-talent/remote' },
        { name: 'Request Talent', href: '/hire-talent' },
    ],
    specialties: [
        { name: 'Technology', href: '/technology' },
        { name: 'Finance & Accounting', href: '/accounting-finance' },
        { name: 'Marketing & Creative', href: '/marketing-creative' },
        { name: 'Legal', href: '/legal' },
        { name: 'Administrative', href: '/administrative' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Why RidioTech', href: '/why-ridiotech' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Locations', href: '/locations' },
        { name: 'Contact', href: '/contact' },
    ],
}

const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
]

export default function Footer() {
    return (
        <footer className="bg-navy-900 text-white">
            {/* CTA Banner */}
            <div className="bg-primary-500">
                <div className="container py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div>
                            <h3 className="text-2xl font-bold text-white">Ready to Get Started?</h3>
                            <p className="text-primary-100">Let's discuss your hiring or career needs today.</p>
                        </div>
                        <div className="flex gap-4">
                            <Link to="/jobs" className="btn bg-white text-primary-500 hover:bg-gray-100">
                                Find Jobs
                            </Link>
                            <Link to="/hire-talent" className="btn bg-navy-900 text-white hover:bg-navy-800">
                                Hire Talent
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
                    {/* Logo & Contact */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">R</span>
                            </div>
                            <div>
                                <span className="text-xl font-bold">RidioTech</span>
                                <div className="text-xs text-gray-400">Technology Solutions</div>
                            </div>
                        </Link>
                        <p className="text-gray-400 mb-6 text-sm">
                            US-based technology consulting and IT staffing solutions. Helping businesses find top talent and professionals find great opportunities.
                        </p>
                        <div className="space-y-3 text-sm">
                            <a href="tel:+16812802022" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                                <Phone className="w-4 h-4 text-primary-400" />
                                (+1)6812802022
                            </a>
                            <a href="mailto:info@ridiotech.com" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                                <Mail className="w-4 h-4 text-primary-400" />
                                info@ridiotech.com
                            </a>
                            <div className="flex items-center gap-2 text-gray-300">
                                <MapPin className="w-4 h-4 text-primary-400" />
                                United States
                            </div>
                        </div>
                    </div>

                    {/* Find Jobs */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Find Jobs</h4>
                        <ul className="space-y-2">
                            {footerLinks.findJobs.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Hire Talent */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Hire Talent</h4>
                        <ul className="space-y-2">
                            {footerLinks.hireTalent.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Specialties */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Specialties</h4>
                        <ul className="space-y-2">
                            {footerLinks.specialties.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500">
                            © {new Date().getFullYear()} RidioTech. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link to="/privacy" className="text-sm text-gray-500 hover:text-white">Privacy Policy</Link>
                            <Link to="/terms" className="text-sm text-gray-500 hover:text-white">Terms of Use</Link>
                            <div className="flex gap-4">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-500 hover:text-white transition-colors"
                                        aria-label={social.name}
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

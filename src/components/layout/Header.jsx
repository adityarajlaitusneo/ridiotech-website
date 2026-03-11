import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown, Globe, Search, Briefcase } from 'lucide-react'

const countries = [
    { code: 'us', name: 'United States', lang: 'English', flag: '🇺🇸' },
    { code: 'gb', name: 'United Kingdom', lang: 'English', flag: '🇬🇧' },
    { code: 'ca', name: 'Canada', lang: 'English', flag: '🇨🇦' },
    { code: 'au', name: 'Australia', lang: 'English', flag: '🇦🇺' },
    { code: 'de', name: 'Germany', lang: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'France', lang: 'Français', flag: '🇫🇷' },
    { code: 'jp', name: 'Japan', lang: '日本語', flag: '🇯🇵' },
    { code: 'br', name: 'Brazil', lang: 'Português', flag: '🇧🇷' },
    { code: 'sg', name: 'Singapore', lang: 'English', flag: '🇸🇬' },
    { code: 'ae', name: 'UAE', lang: 'English', flag: '🇦🇪' },
    { code: 'nl', name: 'Netherlands', lang: 'Nederlands', flag: '🇳🇱' },
    { code: 'ch', name: 'Switzerland', lang: 'Français', flag: '🇨🇭' },
    { code: 'hk', name: 'Hong Kong', lang: 'English', flag: '🇭🇰' },
    { code: 'nz', name: 'New Zealand', lang: 'English', flag: '🇳🇿' },
    { code: 'ie', name: 'Ireland', lang: 'English', flag: '🇮🇪' },
    { code: 'be', name: 'Belgium', lang: 'English', flag: '🇧🇪' },
]

const navigation = [
    {
        name: 'Find Jobs',
        href: '/jobs',
        icon: Search,
        megaMenu: [
            {
                title: 'Job Seekers',
                links: [
                    { name: 'Search Jobs', href: '/jobs', description: 'Browse all open positions' },
                    { name: 'Upload Resume', href: '/find-jobs/upload-resume', description: 'Get matched with opportunities' },
                    { name: 'How We Help', href: '/find-jobs/partner', description: 'Our job seeker services' },
                ]
            },
            {
                title: 'By Specialty',
                links: [
                    { name: 'Technology', href: '/jobs?category=technology' },
                    { name: 'Finance & Accounting', href: '/jobs?category=finance' },
                    { name: 'Marketing & Creative', href: '/jobs?category=marketing' },
                    { name: 'Legal', href: '/jobs?category=legal' },
                    { name: 'Administrative', href: '/jobs?category=admin' },
                ]
            }
        ]
    },
    {
        name: 'Hire Talent',
        href: '/hire-talent',
        icon: Briefcase,
        megaMenu: [
            {
                title: 'Hiring Solutions',
                links: [
                    { name: 'Contract Talent', href: '/hire-talent/contract', description: 'Flexible staffing solutions' },
                    { name: 'Permanent Talent', href: '/hire-talent/permanent', description: 'Full-time placements' },
                    { name: 'Executive Search', href: '/hire-talent/executive-search', description: 'C-suite & leadership' },
                    { name: 'Remote Talent', href: '/hire-talent/remote', description: 'Work-from-anywhere professionals' },
                ]
            },
            {
                title: 'By Specialty',
                links: [
                    { name: 'Technology', href: '/technology' },
                    { name: 'Finance & Accounting', href: '/accounting-finance' },
                    { name: 'Marketing & Creative', href: '/marketing-creative' },
                    { name: 'Legal', href: '/legal' },
                    { name: 'Administrative', href: '/administrative' },
                ]
            },
            {
                title: 'Get Started',
                links: [
                    { name: 'Request Talent', href: '/hire-talent', highlight: true },
                    { name: 'How We Work', href: '/hire-talent/partner' },
                ]
            }
        ]
    },
    {
        name: 'Tech Solutions',
        href: '/consulting',
        megaMenu: [
            {
                title: 'Development Services',
                links: [
                    { name: 'Web Development', href: '/consulting/web-development', description: 'Custom websites & web apps' },
                    { name: 'E-commerce Solutions', href: '/consulting/ecommerce', description: 'Online stores & marketplaces' },
                    { name: 'Mobile App Development', href: '/consulting/mobile-apps', description: 'iOS, Android & cross-platform' },
                    { name: 'Custom Software', href: '/consulting/custom-software', description: 'Enterprise applications' },
                ]
            },
            {
                title: 'Cloud & Infrastructure',
                links: [
                    { name: 'Cloud Solutions', href: '/consulting/cloud', description: 'AWS, Azure, GCP migration' },
                    { name: 'DevOps & CI/CD', href: '/consulting/devops', description: 'Automation & deployment' },
                    { name: 'Cybersecurity', href: '/consulting/cybersecurity', description: 'Security & compliance' },
                ]
            },
            {
                title: 'AI & Data',
                links: [
                    { name: 'AI/ML Solutions', href: '/consulting/ai-ml', description: 'Machine learning & AI' },
                    { name: 'Data Engineering', href: '/consulting/data-engineering', description: 'Data pipelines & analytics' },
                    { name: 'View Portfolio', href: '/portfolio', highlight: true },
                ]
            }
        ]
    },
    {
        name: 'Blog',
        href: '/blog',
        megaMenu: [
            {
                title: 'Tech Blog',
                links: [
                    { name: 'All Articles', href: '/blog' },
                    { name: 'Web Development', href: '/blog?category=web' },
                    { name: 'Mobile Development', href: '/blog?category=mobile' },
                    { name: 'Cloud & DevOps', href: '/blog?category=cloud' },
                    { name: 'AI & Machine Learning', href: '/blog?category=ai' },
                ]
            }
        ]
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
]

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeDropdown, setActiveDropdown] = useState(null)
    const [countryOpen, setCountryOpen] = useState(false)
    const [selectedCountry, setSelectedCountry] = useState(countries[0])
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setMobileMenuOpen(false)
        setActiveDropdown(null)
    }, [location])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''
                }`}
        >
            {/* Top Bar */}
            <div className="bg-navy-900 text-white text-sm py-2">
                <div className="container flex justify-between items-center">
                    {/* Country Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setCountryOpen(!countryOpen)}
                            className="flex items-center gap-2 hover:text-primary-300 transition-colors"
                        >
                            <Globe className="w-4 h-4" />
                            <span className="hidden sm:inline">{selectedCountry.flag} {selectedCountry.name}</span>
                            <span className="sm:hidden">{selectedCountry.flag}</span>
                            <ChevronDown className={`w-3 h-3 transition-transform ${countryOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {countryOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setCountryOpen(false)} />
                                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl z-50 py-2 max-h-80 overflow-auto animate-slide-down">
                                    {countries.map((country) => (
                                        <button
                                            key={country.code}
                                            onClick={() => {
                                                setSelectedCountry(country)
                                                setCountryOpen(false)
                                            }}
                                            className={`w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-gray-50 text-gray-700 ${selectedCountry.code === country.code ? 'bg-primary-50 text-primary-600' : ''
                                                }`}
                                        >
                                            <span className="text-lg">{country.flag}</span>
                                            <div>
                                                <div className="font-medium">{country.name}</div>
                                                <div className="text-xs text-gray-500">{country.lang}</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Contact Info */}
                    <div className="flex items-center gap-4">
                        <span className="hidden md:block text-gray-400">US-Based Technology Consulting & IT Staffing</span>
                        <span className="hidden md:inline text-gray-600">|</span>
                        <a href="tel:+16812802022" className="flex items-center gap-2 hover:text-primary-300 transition-colors">
                            <Phone className="w-4 h-4" />
                            <span className="font-medium">(+1)6812802022</span>
                        </a>
                        <span className="hidden sm:inline text-gray-600">|</span>
                        <a href="mailto:info@ridiotech.com" className="hidden sm:block hover:text-primary-300 transition-colors">
                            info@ridiotech.com
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="bg-white border-b">
                <div className="container">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">RT</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-navy-900">RidioTech</span>
                                <span className="text-xs text-gray-500 hidden sm:block">Technology Solutions</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navigation.map((item) => (
                                <div
                                    key={item.name}
                                    className="relative"
                                    onMouseEnter={() => item.megaMenu && setActiveDropdown(item.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <Link
                                        to={item.href}
                                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${location.pathname === item.href || location.pathname.startsWith(item.href + '/')
                                            ? 'text-primary-500 bg-primary-50'
                                            : 'text-gray-700 hover:text-primary-500 hover:bg-gray-50'
                                            }`}
                                    >
                                        {item.name}
                                        {item.megaMenu && <ChevronDown className="w-4 h-4" />}
                                    </Link>

                                    {/* Mega Menu */}
                                    {item.megaMenu && activeDropdown === item.name && (
                                        <div className="absolute top-full left-0 pt-2 animate-slide-down">
                                            <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-6 min-w-[500px]">
                                                <div className="grid grid-cols-2 gap-8">
                                                    {item.megaMenu.map((section, idx) => (
                                                        <div key={idx}>
                                                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                                                                {section.title}
                                                            </h3>
                                                            <ul className="space-y-2">
                                                                {section.links.map((link) => (
                                                                    <li key={link.name}>
                                                                        <Link
                                                                            to={link.href}
                                                                            className={`block px-3 py-2 rounded-lg transition-colors ${link.highlight
                                                                                ? 'bg-primary-500 text-white hover:bg-primary-600'
                                                                                : 'text-gray-700 hover:bg-gray-50 hover:text-primary-500'
                                                                                }`}
                                                                        >
                                                                            <div className="font-medium">{link.name}</div>
                                                                            {link.description && (
                                                                                <div className={`text-xs mt-0.5 ${link.highlight ? 'text-primary-100' : 'text-gray-500'}`}>
                                                                                    {link.description}
                                                                                </div>
                                                                            )}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link to="/jobs" className="btn btn-secondary text-sm">
                                Find Jobs
                            </Link>
                            <Link to="/hire-talent" className="btn btn-primary text-sm">
                                Hire Talent
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 text-gray-700"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden py-4 border-t animate-slide-down max-h-[70vh] overflow-auto">
                            <div className="flex flex-col gap-1">
                                {navigation.map((item) => (
                                    <div key={item.name}>
                                        <Link
                                            to={item.href}
                                            className={`block px-4 py-3 rounded-lg font-medium ${location.pathname === item.href
                                                ? 'text-primary-500 bg-primary-50'
                                                : 'text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                        {item.megaMenu && (
                                            <div className="pl-6 py-2 space-y-1">
                                                {item.megaMenu.map((section) => (
                                                    section.links.map((link) => (
                                                        <Link
                                                            key={link.name}
                                                            to={link.href}
                                                            className="block px-4 py-2 text-sm text-gray-600 hover:text-primary-500"
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    ))
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <div className="flex gap-2 mt-4 px-4">
                                    <Link to="/jobs" className="btn btn-secondary flex-1 text-sm">
                                        Find Jobs
                                    </Link>
                                    <Link to="/hire-talent" className="btn btn-primary flex-1 text-sm">
                                        Hire Talent
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    )
}

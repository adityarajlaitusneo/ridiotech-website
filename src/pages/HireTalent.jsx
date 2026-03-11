import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Phone, Check, Building2, Clock, Users,
    Briefcase, Shield, Globe, Award, ChevronDown
} from 'lucide-react'

const specialties = [
    {
        name: 'Technology',
        roles: ['Software Engineer', 'Data Engineer', 'AI/ML Engineer', 'DevOps Engineer', 'Security Architect', 'IT Project Manager'],
        href: '/technology'
    },
    {
        name: 'Finance & Accounting',
        roles: ['Controller', 'Senior Accountant', 'Financial Analyst', 'Internal Auditor', 'Bookkeeper', 'Accounts Payable'],
        href: '/accounting-finance'
    },
    {
        name: 'Marketing & Creative',
        roles: ['Marketing Manager', 'Graphic Designer', 'UX Designer', 'Copywriter', 'Digital Marketing Specialist'],
        href: '/marketing-creative'
    },
    {
        name: 'Legal',
        roles: ['Attorney', 'Paralegal', 'Legal Assistant', 'In-house Counsel', 'Contract Administrator'],
        href: '/legal'
    },
    {
        name: 'Administrative',
        roles: ['Executive Assistant', 'Administrative Assistant', 'Receptionist', 'Office Manager', 'Data Entry'],
        href: '/administrative'
    },
]

const solutions = [
    {
        icon: Clock,
        title: 'Contract Talent',
        description: 'Flexible staffing for project-based or temporary needs',
        href: '/hire-talent/contract'
    },
    {
        icon: Users,
        title: 'Permanent Talent',
        description: 'Full-time placements to grow your team',
        href: '/hire-talent/permanent'
    },
    {
        icon: Award,
        title: 'Executive Search',
        description: 'C-suite and senior leadership recruitment',
        href: '/hire-talent/executive-search'
    },
    {
        icon: Globe,
        title: 'Remote Talent',
        description: 'Access skilled professionals anywhere',
        href: '/hire-talent/remote'
    },
]

const stats = [
    { value: '200+', label: 'Clients Served' },
    { value: '48hr', label: 'Average Time to Match' },
    { value: '95%', label: 'Placement Success' },
    { value: '99%', label: 'Client Satisfaction' },
]

export default function HireTalent() {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        company: '', title: '', specialty: '', hiringNeed: '', timeline: '', message: ''
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [activeSpecialty, setActiveSpecialty] = useState(0)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setSubmitted(true)
        }, 1500)
    }

    return (
        <div className="pt-[132px]">
            {/* Hero with Form */}
            <section className="relative py-16 md:py-24 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                Discover Your Next Hire
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                Whether you need contract professionals, permanent employees, or executive leaders, we connect you with top talent fast.
                            </p>
                            <div className="flex items-center gap-4 mb-8">
                                <a href="tel:+16812802022" className="flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium">
                                    <Phone className="w-5 h-5" />
                                    (+1)6812802022
                                </a>
                                <span className="text-gray-500">|</span>
                                <span className="text-gray-400">Available Mon-Fri, 9AM-6PM EST</span>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {stats.map((stat, index) => (
                                    <div key={index} className="bg-navy-800/50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                                        <div className="text-sm text-gray-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-white rounded-xl p-8 shadow-2xl">
                            {!submitted ? (
                                <>
                                    <h2 className="text-xl font-semibold text-navy-900 mb-2">Tell Us What You Need</h2>
                                    <p className="text-gray-600 mb-6">Fill out the form and we'll contact you within one business day.</p>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">First Name *</label>
                                                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-input" required />
                                            </div>
                                            <div>
                                                <label className="form-label">Last Name *</label>
                                                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-input" required />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">Email *</label>
                                                <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" required />
                                            </div>
                                            <div>
                                                <label className="form-label">Phone *</label>
                                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" required />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">Company *</label>
                                                <input type="text" name="company" value={formData.company} onChange={handleChange} className="form-input" required />
                                            </div>
                                            <div>
                                                <label className="form-label">Job Title</label>
                                                <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-input" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label">Specialty Needed *</label>
                                            <select name="specialty" value={formData.specialty} onChange={handleChange} className="form-input" required>
                                                <option value="">Select a specialty</option>
                                                <option value="technology">Technology</option>
                                                <option value="finance">Finance & Accounting</option>
                                                <option value="marketing">Marketing & Creative</option>
                                                <option value="legal">Legal</option>
                                                <option value="admin">Administrative</option>
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">Hiring Need *</label>
                                                <select name="hiringNeed" value={formData.hiringNeed} onChange={handleChange} className="form-input" required>
                                                    <option value="">Select type</option>
                                                    <option value="contract">Contract</option>
                                                    <option value="permanent">Permanent</option>
                                                    <option value="executive">Executive Search</option>
                                                    <option value="multiple">Multiple Positions</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="form-label">Timeline</label>
                                                <select name="timeline" value={formData.timeline} onChange={handleChange} className="form-input">
                                                    <option value="">Select timeline</option>
                                                    <option value="immediately">Immediately</option>
                                                    <option value="1-2-weeks">1-2 Weeks</option>
                                                    <option value="1-month">Within 1 Month</option>
                                                    <option value="flexible">Flexible</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label">Additional Details</label>
                                            <textarea name="message" value={formData.message} onChange={handleChange} className="form-input min-h-[80px]" placeholder="Tell us about the role(s) you need to fill..." />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                                            {loading ? 'Submitting...' : 'Submit Request'}
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-navy-900 mb-2">Thank You!</h3>
                                    <p className="text-gray-600">We'll give you a call within one business day to discuss your hiring needs.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Hiring Solutions</span>
                        <h2 className="section-title">How We Can Help</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {solutions.map((solution, index) => (
                            <Link key={index} to={solution.href} className="card card-hover p-6 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <solution.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{solution.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{solution.description}</p>
                                <span className="inline-flex items-center gap-1 text-primary-500 font-medium text-sm">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialties */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Specialties</span>
                        <h2 className="section-title">Add Specialized Talent Across Your Organization</h2>
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                        {specialties.map((specialty, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveSpecialty(index)}
                                className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeSpecialty === index
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {specialty.name}
                            </button>
                        ))}
                    </div>

                    {/* Specialty Content */}
                    <div className="bg-white rounded-xl p-8 shadow-lg">
                        <div className="flex flex-wrap gap-3 mb-6">
                            {specialties[activeSpecialty].roles.map((role, index) => (
                                <span key={index} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
                                    {role}
                                </span>
                            ))}
                        </div>
                        <Link to={specialties[activeSpecialty].href} className="btn btn-primary">
                            Learn More About {specialties[activeSpecialty].name} Hiring
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Why RidioTech</span>
                            <h2 className="section-title">The RidioTech Difference</h2>
                            <div className="space-y-4">
                                {[
                                    { title: 'Top 3% Talent', desc: 'We rigorously vet every candidate to ensure you get the best.' },
                                    { title: 'Fast Matching', desc: 'Average time to first qualified candidates: 48 hours.' },
                                    { title: 'Flexible Solutions', desc: 'Contract, permanent, or executive—we adapt to your needs.' },
                                    { title: 'Quality Guarantee', desc: 'If a placement doesn\'t work out, we\'ll find a replacement.' },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-navy-900">{item.title}</h4>
                                            <p className="text-gray-600 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

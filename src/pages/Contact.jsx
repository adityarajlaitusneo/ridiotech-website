import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Phone, Mail, MapPin, Clock,
    Calendar, Users, DollarSign, Check, Globe, Shield
} from 'lucide-react'

const contactInfo = [
    { icon: Phone, title: 'Phone', value: '(+1)6812802022', detail: 'Mon-Fri, 9AM-6PM EST', href: 'tel:+16812802022' },
    { icon: Mail, title: 'Email', value: 'info@ridiotech.com', detail: 'We respond within 24 hours', href: 'mailto:info@ridiotech.com' },
    { icon: MapPin, title: 'Location', value: 'United States', detail: 'Serving clients globally', href: null },
    { icon: Clock, title: 'Response Time', value: '< 24 Hours', detail: 'Average response time', href: null },
]

const quickActions = [
    { icon: Calendar, title: 'Schedule a Call', description: 'Book a free 30-minute strategy consultation' },
    { icon: Users, title: 'Request Talent', description: 'Tell us about your staffing requirements' },
    { icon: DollarSign, title: 'Get a Quote', description: 'Receive a detailed project proposal' },
]

export default function Contact() {
    const [formData, setFormData] = useState({
        fullName: '', company: '', email: '', phone: '',
        service: '', budget: '', message: ''
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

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
            setTimeout(() => {
                setSubmitted(false)
                setFormData({ fullName: '', company: '', email: '', phone: '', service: '', budget: '', message: '' })
            }, 4000)
        }, 1500)
    }

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2074&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Contact Us</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Together</h1>
                        <p className="text-xl text-gray-300">
                            Ready to transform your business? Let's start the conversation and explore how we can help you succeed.
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Bar */}
            <section className="bg-gray-50 py-4 border-b">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-8">
                        {['Free consultation', 'No obligation quote', 'Expert recommendations', 'Flexible engagement'].map((item, index) => (
                            <div key={index} className="flex items-center gap-2 text-gray-600">
                                <Check className="w-5 h-5 text-primary-500" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <div>
                            <span className="section-tag">Reach Out</span>
                            <h2 className="section-title">Let's Connect</h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Whether you need technology solutions, elite talent, or strategic guidance, we're here to help you achieve your goals.
                            </p>

                            <div className="space-y-6 mb-8">
                                {contactInfo.map((item, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <item.icon className="w-6 h-6 text-primary-500" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-500">{item.title}</div>
                                            {item.href ? (
                                                <a href={item.href} className="text-lg font-semibold text-navy-900 hover:text-primary-500 transition-colors">
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <div className="text-lg font-semibold text-navy-900">{item.value}</div>
                                            )}
                                            <div className="text-sm text-gray-500">{item.detail}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Globe className="w-5 h-5 text-primary-500" />
                                    <span>Global Delivery</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Shield className="w-5 h-5 text-primary-500" />
                                    <span>Enterprise Security</span>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="card p-8">
                            <h3 className="text-xl font-semibold text-navy-900 mb-2">Send Us a Message</h3>
                            <p className="text-gray-600 mb-6">Fill out the form and we'll get back to you within 24 hours.</p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="form-label">Full Name *</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Company *</label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Your Company"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="form-label">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="john@company.com"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="form-label">Service Interest *</label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="form-input"
                                            required
                                        >
                                            <option value="">Select a service</option>
                                            <option value="technology">Technology Services</option>
                                            <option value="staffing">IT Staffing</option>
                                            <option value="consulting">Strategic Consulting</option>
                                            <option value="multiple">Multiple Services</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="form-label">Budget Range</label>
                                        <select
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            className="form-input"
                                        >
                                            <option value="">Select budget</option>
                                            <option value="under-50k">Under $50K</option>
                                            <option value="50k-100k">$50K - $100K</option>
                                            <option value="100k-250k">$100K - $250K</option>
                                            <option value="250k-plus">$250K+</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label">How Can We Help? *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-input min-h-[120px]"
                                        placeholder="Tell us about your project, challenges, and goals..."
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            Sending...
                                        </span>
                                    ) : (
                                        <>
                                            Send Message
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                                {submitted && (
                                    <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-lg">
                                        <Check className="w-5 h-5" />
                                        <span>Thank you! We'll get back to you within 24 hours.</span>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Actions */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Quick Actions</span>
                        <h2 className="section-title">Other Ways to Connect</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {quickActions.map((action, index) => (
                            <div key={index} className="card card-hover p-8 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                                    <action.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-2">{action.title}</h3>
                                <p className="text-gray-600 mb-6">{action.description}</p>
                                <button className="btn btn-secondary w-full">
                                    Get Started <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Award, Check, Globe, Users,
    Target, Shield, Phone, Star, Building2
} from 'lucide-react'

const expertise = [
    'Chief Executive Officer (CEO)',
    'Chief Financial Officer (CFO)',
    'Chief Technology Officer (CTO)',
    'Chief Operating Officer (COO)',
    'Chief Information Security Officer (CISO)',
    'Chief Human Resources Officer (CHRO)',
    'VP of Engineering',
    'VP of Sales',
    'VP of Marketing',
    'General Counsel',
]

const differentiators = [
    { icon: Award, title: '25+ Years Experience', description: 'Decades of executive search expertise across industries' },
    { icon: Globe, title: 'Global Network', description: 'Connections to top leaders in North America, Europe, and Asia-Pacific' },
    { icon: Target, title: 'Retained Search', description: 'Dedicated focus on your search until the right leader is placed' },
    { icon: Shield, title: 'Confidential Process', description: 'Discreet handling of sensitive leadership transitions' },
]

const successStories = [
    { title: 'CFO for Manufacturing Company', result: 'Placed within 60 days, 3x revenue growth in 2 years' },
    { title: 'CTO for FinTech Startup', result: 'Built engineering team from 5 to 50 in 18 months' },
    { title: 'VP Sales for SaaS Company', result: 'Doubled ARR within first year' },
]

export default function ExecutiveSearch() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Executive Search</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Executive Search: Let Experience Take the Lead
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Finding exceptional leaders requires expertise, networks, and discretion. Our retained executive search delivers C-suite and senior leadership talent for organizations ready to transform.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                Start Executive Search
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a href="tel:+16812802022" className="btn btn-outline btn-lg">
                                <Phone className="w-5 h-5" />
                                (+1)6812802022
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Expertise */}
            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Our Expertise</span>
                            <h2 className="section-title">Leaders We Place</h2>
                            <p className="text-gray-600 mb-6">
                                We specialize in placing C-suite executives and senior leaders across all functional areas:
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {expertise.map((role, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                        <span className="text-gray-700 text-sm">{role}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1556157382-97ede2916cd4?auto=format&fit=crop&w=800&q=80"
                                alt="Executive leadership"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Differentiators */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Why Us</span>
                        <h2 className="section-title">The RidioTech Executive Advantage</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {differentiators.map((item, index) => (
                            <div key={index} className="card p-6 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <item.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Success Stories */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Track Record</span>
                        <h2 className="section-title">Real Clients, Real Results</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {successStories.map((story, index) => (
                            <div key={index} className="card p-6">
                                <div className="flex gap-1 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{story.title}</h3>
                                <p className="text-gray-600">{story.result}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link to="/case-studies" className="btn btn-secondary">
                            View All Case Studies
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-navy-800 to-navy-900 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Find Your Next Leader?</h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Let's discuss how our executive search can help you find the transformational leader your organization needs.
                        </p>
                        <Link to="/hire-talent" className="btn btn-primary btn-lg">
                            Start Your Search
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

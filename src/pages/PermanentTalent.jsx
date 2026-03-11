import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Users, Check, Target, Shield, Award,
    TrendingUp, Clock, Phone
} from 'lucide-react'

const benefits = [
    { icon: Target, title: 'Perfect Fit', description: 'We find candidates who match your skills and culture requirements' },
    { icon: Shield, title: 'Quality Guarantee', description: 'If it doesn\'t work out, we\'ll find a replacement at no extra cost' },
    { icon: Award, title: 'Top 3% Talent', description: 'Access rigorously vetted professionals' },
    { icon: Clock, title: 'Fast Placement', description: 'Average time to hire: 2-4 weeks' },
]

const process = [
    { num: '01', title: 'Consultation', description: 'We learn about your needs, culture, and requirements' },
    { num: '02', title: 'Sourcing', description: 'We tap our network and databases for qualified candidates' },
    { num: '03', title: 'Screening', description: 'Thorough vetting for skills, experience, and culture fit' },
    { num: '04', title: 'Presentation', description: 'You receive curated candidates ready for interviews' },
    { num: '05', title: 'Placement', description: 'We support the offer process and onboarding' },
]

const roles = [
    { category: 'Technology', examples: ['Software Engineer', 'Data Engineer', 'Product Manager', 'Engineering Manager'] },
    { category: 'Finance', examples: ['Controller', 'CFO', 'VP Finance', 'Director of FP&A'] },
    { category: 'Marketing', examples: ['CMO', 'Marketing Director', 'Creative Director', 'Brand Manager'] },
    { category: 'Legal', examples: ['General Counsel', 'Senior Attorney', 'Compliance Director', 'Legal Operations'] },
]

export default function PermanentTalent() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Permanent Placement</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Permanent Talent: Build Your Dream Team
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Find the perfect full-time employees to grow your team. We specialize in matching exceptional talent with companies where they'll thrive.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                Find Permanent Talent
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

            {/* Benefits */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Why Partner With Us</span>
                        <h2 className="section-title">The RidioTech Advantage</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="card p-6 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <benefit.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Our Process</span>
                        <h2 className="section-title">How We Find Your Perfect Match</h2>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-8">
                            {process.map((step, index) => (
                                <div key={index} className="flex gap-6 items-start">
                                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                        {step.num}
                                    </div>
                                    <div className="pt-3">
                                        <h3 className="text-xl font-semibold text-navy-900 mb-2">{step.title}</h3>
                                        <p className="text-gray-600">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Permanent Roles</span>
                        <h2 className="section-title">Popular Permanent Positions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roles.map((role, index) => (
                            <div key={index} className="card p-6">
                                <h3 className="text-lg font-semibold text-navy-900 mb-4">{role.category}</h3>
                                <ul className="space-y-2">
                                    {role.examples.map((example, idx) => (
                                        <li key={idx} className="text-gray-600 text-sm flex items-center gap-2">
                                            <Check className="w-4 h-4 text-primary-500" />
                                            {example}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Your Team?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's discuss your hiring needs and find the perfect candidates.
                        </p>
                        <Link to="/hire-talent" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

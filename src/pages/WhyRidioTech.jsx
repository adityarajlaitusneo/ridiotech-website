import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Shield, Globe, Clock, Users, Award,
    Zap, Target, Heart, Check, Star
} from 'lucide-react'

const differentiators = [
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'SOC 2 Type II, HIPAA, GDPR, and ISO 27001 compliant. Your data security is our priority.',
    },
    {
        icon: Globe,
        title: 'Global Delivery',
        description: '24/7 support across multiple time zones. We work when you work, wherever you are.',
    },
    {
        icon: Clock,
        title: 'Rapid Deployment',
        description: 'From first call to active engagement in days, not months. Speed without sacrificing quality.',
    },
    {
        icon: Users,
        title: 'Top 3% Talent',
        description: 'Rigorously vetted technology professionals. Only the best make it through our process.',
    },
    {
        icon: Award,
        title: '12+ Years Experience',
        description: 'Proven track record with Fortune 500 companies and innovative startups alike.',
    },
    {
        icon: Zap,
        title: 'Agile at Scale',
        description: 'SAFe and Scrum methodologies for enterprise agility. Flexible processes that deliver.',
    },
]

const promises = [
    'Measurable results, not just deliverables',
    'Transparent communication at every step',
    'Dedicated success manager for your account',
    'Flexible engagement models',
    'No long-term lock-in contracts',
    'Quality guarantee on all work',
]

const stats = [
    { value: '99%', label: 'Client Satisfaction' },
    { value: '95%', label: 'On-Time Delivery' },
    { value: '85%', label: 'Client Retention' },
    { value: '48hr', label: 'Avg Response Time' },
]

export default function WhyRidioTech() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Why Choose Us</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Why RidioTech?</h1>
                        <p className="text-xl text-gray-300">
                            We're not just another technology company. Discover what makes us the right partner for your success.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-primary-500 py-8">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                                <div className="text-primary-100">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Differentiators */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Our Difference</span>
                        <h2 className="section-title">What Sets Us Apart</h2>
                        <p className="section-subtitle mx-auto">
                            We combine deep technical expertise with a genuine commitment to your success.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {differentiators.map((item, index) => (
                            <div key={index} className="card card-hover p-8">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                    <item.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Promise Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-tag">Our Promise</span>
                            <h2 className="section-title">Partnership, Not Just Service</h2>
                            <p className="text-lg text-gray-600 mb-8">
                                We believe in building lasting relationships, not transactional engagements. When you partner with RidioTech, you get more than a vendor—you get a team invested in your success.
                            </p>
                            <div className="grid grid-cols-1 gap-4">
                                {promises.map((promise, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <Check className="w-4 h-4 text-white" />
                                        </div>
                                        <span className="text-gray-700">{promise}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=800&q=80"
                                alt="Team handshake"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-primary-500 text-white rounded-xl p-6 shadow-xl">
                                <div className="flex items-center gap-3">
                                    <Heart className="w-8 h-8" />
                                    <div>
                                        <div className="text-2xl font-bold">100%</div>
                                        <div className="text-primary-100 text-sm">Client Focused</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial */}
            <section className="section">
                <div className="container">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="flex justify-center gap-1 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-8 h-8 text-yellow-400 fill-current" />
                            ))}
                        </div>
                        <blockquote className="text-2xl md:text-3xl text-navy-900 font-medium mb-8 italic">
                            "RidioTech transformed our entire cloud infrastructure, reducing costs by 45% while improving performance 3x. They're not just a vendor—they're a true technology partner."
                        </blockquote>
                        <div className="text-gray-600">
                            <div className="font-semibold text-navy-900">Chief Technology Officer</div>
                            <div>Fortune 500 Retail Company</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Experience the Difference?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's discuss how we can help you achieve your technology goals.
                        </p>
                        <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                            Get Started Today
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

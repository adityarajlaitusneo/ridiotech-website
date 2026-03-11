import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Code, Globe, Smartphone, Cloud, Shield,
    Cpu, Database, Check, Users, Zap
} from 'lucide-react'

const services = [
    {
        icon: Globe,
        title: 'Web Development',
        description: 'Custom websites and web applications',
        href: '/consulting/web-development'
    },
    {
        icon: Code,
        title: 'E-commerce Solutions',
        description: 'Online stores and marketplaces',
        href: '/consulting/ecommerce'
    },
    {
        icon: Smartphone,
        title: 'Mobile App Development',
        description: 'iOS, Android, and cross-platform apps',
        href: '/consulting/mobile-apps'
    },
    {
        icon: Cloud,
        title: 'Cloud Solutions',
        description: 'AWS, Azure, GCP migration and management',
        href: '/consulting/cloud'
    },
    {
        icon: Cpu,
        title: 'AI/ML Solutions',
        description: 'Machine learning and AI implementation',
        href: '/consulting/ai-ml'
    },
    {
        icon: Shield,
        title: 'Cybersecurity',
        description: 'Security audits and compliance',
        href: '/consulting/cybersecurity'
    },
]

const stats = [
    { value: '200+', label: 'Projects Delivered' },
    { value: '50+', label: 'Tech Experts' },
    { value: '99%', label: 'Client Satisfaction' },
    { value: '12+', label: 'Years Experience' },
]

const process = [
    { num: '01', title: 'Discovery', description: 'Understand your goals and requirements' },
    { num: '02', title: 'Strategy', description: 'Define solution architecture and roadmap' },
    { num: '03', title: 'Development', description: 'Agile development with regular demos' },
    { num: '04', title: 'Launch', description: 'Deployment and go-live support' },
]

export default function Consulting() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative text-center">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Technology Consulting</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Build. Scale. Transform.</h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        End-to-end technology solutions—from custom software development to cloud infrastructure and AI implementation.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/contact" className="btn btn-primary btn-lg">Start a Project <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/portfolio" className="btn btn-outline btn-lg">View Our Work</Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="bg-white -mt-8 relative z-10">
                <div className="container">
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl font-bold text-primary-500">{stat.value}</div>
                                    <div className="text-gray-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">What We Build</span>
                        <h2 className="section-title">Technology Solutions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <Link key={index} to={service.href} className="card card-hover p-8 group">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                                    <service.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-4">{service.description}</p>
                                <span className="inline-flex items-center gap-2 text-primary-500 font-medium group-hover:gap-3 transition-all">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">How We Work</span>
                        <h2 className="section-title">Our Process</h2>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {process.map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                                    {step.num}
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{step.title}</h3>
                                <p className="text-gray-600 text-sm">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Tell us about your vision and we'll help bring it to life.
                        </p>
                        <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                            Get a Free Quote <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

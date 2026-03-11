import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Cloud, Rocket, Code, Users, Shield, Cpu,
    Briefcase, Target, Sparkles, RefreshCw, Check, Settings, Palette
} from 'lucide-react'

const technologyServices = [
    {
        icon: Cloud,
        title: 'Cloud Architecture',
        description: 'Enterprise-grade cloud infrastructure with multi-cloud strategy',
        items: ['AWS, Azure, GCP expertise', 'Cloud migration & optimization', 'Infrastructure as Code', 'Cost optimization & FinOps'],
    },
    {
        icon: Rocket,
        title: 'Digital Transformation',
        description: 'Modernize legacy systems and accelerate innovation',
        items: ['Legacy modernization', 'API-first architecture', 'Microservices design', 'DevOps implementation'],
    },
    {
        icon: Code,
        title: 'Software Development',
        description: 'Full-stack development with modern frameworks',
        items: ['Web & mobile apps', 'Custom enterprise software', 'API development', 'Quality assurance'],
    },
    {
        icon: Shield,
        title: 'Security & Compliance',
        description: 'Protect your data and meet regulatory requirements',
        items: ['Security architecture', 'HIPAA, SOC 2, GDPR', 'Penetration testing', 'Risk management'],
    },
    {
        icon: Cpu,
        title: 'AI & Data Solutions',
        description: 'Leverage AI and data for competitive advantage',
        items: ['Machine learning', 'Data engineering', 'Analytics platforms', 'AI automation'],
    },
]

const talentServices = [
    {
        icon: Users,
        title: 'Elite IT Staffing',
        description: 'Access top 3% technology professionals worldwide',
        items: ['Full-time placement', 'Contract staffing', 'Contract-to-hire', 'Executive search'],
    },
    {
        icon: Briefcase,
        title: 'Augmented Teams',
        description: 'Scale your team with specialized talent on demand',
        items: ['Project-based teams', 'Dedicated resources', 'Rapid scaling', 'Skill augmentation'],
    },
    {
        icon: Target,
        title: 'Talent Strategy',
        description: 'Build your ideal technology organization',
        items: ['Hiring assessment', 'Culture fit evaluation', 'Talent planning', 'Compensation analysis'],
    },
    {
        icon: Sparkles,
        title: 'Diversity & Inclusion',
        description: 'Build balanced, innovative teams',
        items: ['Diverse sourcing', 'Inclusive practices', 'Bias reduction', 'D&I consulting'],
    },
    {
        icon: RefreshCw,
        title: 'Flexible Engagement',
        description: 'Engagement models that fit your needs',
        items: ['Scalable solutions', 'Custom arrangements', 'Pay-as-you-grow', 'Hybrid models'],
    },
]

const process = [
    { num: '01', icon: Target, title: 'Discovery', description: 'Deep assessment of your needs and goals' },
    { num: '02', icon: Palette, title: 'Design', description: 'Tailored solution architecture' },
    { num: '03', icon: Settings, title: 'Deliver', description: 'Agile execution with continuous QA' },
    { num: '04', icon: Rocket, title: 'Optimize', description: 'Ongoing improvement and support' },
]

export default function Services() {
    const [activeTab, setActiveTab] = useState('technology')

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const services = activeTab === 'technology' ? technologyServices : talentServices

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2072&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Our Solutions</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Services & Solutions</h1>
                        <p className="text-xl text-gray-300">
                            Comprehensive technology and talent solutions to accelerate your digital transformation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tabs */}
            <section className="bg-white border-b sticky top-[132px] z-40">
                <div className="container">
                    <div className="flex gap-4 py-4">
                        <button
                            onClick={() => setActiveTab('technology')}
                            className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'technology'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            <Settings className="w-5 h-5" />
                            Technology Services
                        </button>
                        <button
                            onClick={() => setActiveTab('talent')}
                            className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'talent'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            <Users className="w-5 h-5" />
                            Talent Solutions
                        </button>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="card p-8">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                                        <service.icon className="w-7 h-7 text-primary-500" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-6">{service.description}</p>
                                <ul className="space-y-2 mb-6">
                                    {service.items.map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                                            <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/contact" className="inline-flex items-center gap-2 text-primary-500 font-medium hover:gap-3 transition-all">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Methodology</span>
                        <h2 className="section-title">Our Delivery Process</h2>
                        <p className="section-subtitle mx-auto">
                            A proven methodology for successful delivery
                        </p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {process.map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="relative inline-block mb-6">
                                    <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                                        <step.icon className="w-8 h-8 text-primary-500" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                        {step.num}
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-2">{step.title}</h3>
                                <p className="text-gray-600">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Solution?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's discuss your specific requirements and create a tailored approach for your business.
                        </p>
                        <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                            Contact Us Today
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

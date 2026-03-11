import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Building2, Heart, ShoppingCart, Factory, Server,
    Plane, GraduationCap, Check
} from 'lucide-react'

const industries = [
    {
        icon: Building2,
        name: 'Financial Services',
        projects: '65+',
        description: 'Digital banking, fintech solutions, regulatory compliance, and trading platforms.',
        solutions: ['Core banking modernization', 'Payment processing', 'Risk management', 'Regulatory compliance'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: Heart,
        name: 'Healthcare & Life Sciences',
        projects: '55+',
        description: 'EHR systems, telehealth platforms, medical devices, and HIPAA-compliant solutions.',
        solutions: ['EHR/EMR integration', 'Telehealth platforms', 'HIPAA compliance', 'Clinical analytics'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: ShoppingCart,
        name: 'Retail & E-commerce',
        projects: '80+',
        description: 'Omnichannel platforms, inventory management, and customer experience solutions.',
        solutions: ['E-commerce platforms', 'Inventory management', 'Customer analytics', 'Supply chain optimization'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: Factory,
        name: 'Manufacturing & IoT',
        projects: '45+',
        description: 'Smart factories, predictive maintenance, and supply chain digitization.',
        solutions: ['IoT integration', 'Predictive maintenance', 'Supply chain digitization', 'Quality control automation'],
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: Server,
        name: 'Technology & SaaS',
        projects: '90+',
        description: 'Cloud-native applications, platform engineering, and scalable infrastructure.',
        solutions: ['Cloud architecture', 'Platform engineering', 'DevOps automation', 'SaaS development'],
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: Plane,
        name: 'Travel & Hospitality',
        projects: '35+',
        description: 'Booking systems, customer experience platforms, and loyalty programs.',
        solutions: ['Booking platforms', 'Customer experience', 'Revenue management', 'Loyalty systems'],
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80'
    },
]

export default function Industries() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Industries</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Sectors We Transform</h1>
                        <p className="text-xl text-gray-300">
                            Deep domain expertise across diverse industries, delivering solutions that address your unique challenges.
                        </p>
                    </div>
                </div>
            </section>

            {/* Industries Grid */}
            <section className="section">
                <div className="container">
                    <div className="space-y-16">
                        {industries.map((industry, index) => (
                            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                                            <industry.icon className="w-6 h-6 text-primary-500" />
                                        </div>
                                        <span className="text-primary-500 font-semibold">{industry.projects} Projects</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-navy-900 mb-4">{industry.name}</h2>
                                    <p className="text-lg text-gray-600 mb-6">{industry.description}</p>
                                    <ul className="grid grid-cols-2 gap-3 mb-8">
                                        {industry.solutions.map((solution, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-gray-600">
                                                <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                                <span>{solution}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link to="/contact" className="btn btn-primary">
                                        Discuss Your Project
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                                    <img
                                        src={industry.image}
                                        alt={industry.name}
                                        className="rounded-2xl shadow-xl w-full h-[300px] object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Don't See Your Industry?</h2>
                        <p className="section-subtitle mx-auto mb-8">
                            We work across many sectors. Let's discuss your specific needs and how we can help.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            Contact Us
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

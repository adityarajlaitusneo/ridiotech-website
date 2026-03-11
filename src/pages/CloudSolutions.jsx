import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Cloud, Server, Shield, Check,
    Zap, BarChart, RefreshCw, Database
} from 'lucide-react'

const services = [
    { icon: Cloud, title: 'Cloud Migration', description: 'Seamless migration to AWS, Azure, or GCP with zero downtime' },
    { icon: Server, title: 'Cloud Architecture', description: 'Design scalable, secure, and cost-effective cloud infrastructure' },
    { icon: Shield, title: 'Security & Compliance', description: 'SOC 2, HIPAA, GDPR compliant cloud environments' },
    { icon: RefreshCw, title: 'Managed Services', description: '24/7 monitoring, maintenance, and optimization' },
]

const platforms = [
    { name: 'Amazon Web Services', logo: 'AWS', description: 'Most comprehensive cloud platform' },
    { name: 'Microsoft Azure', logo: 'Azure', description: 'Enterprise-ready cloud services' },
    { name: 'Google Cloud Platform', logo: 'GCP', description: 'Data and AI capabilities' },
]

const portfolio = [
    {
        title: 'Healthcare Cloud Migration',
        client: 'Regional Hospital Network',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&q=80',
        tech: ['AWS', 'Kubernetes', 'Terraform'],
        result: '45% cost reduction'
    },
    {
        title: 'FinTech Multi-Region Setup',
        client: 'Digital Banking Startup',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
        tech: ['GCP', 'CloudSQL', 'Load Balancing'],
        result: '99.99% uptime achieved'
    },
    {
        title: 'E-commerce Scale Event',
        client: 'National Retailer',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        tech: ['Azure', 'Auto-Scaling', 'CDN'],
        result: '10x traffic handled'
    },
]

export default function CloudSolutions() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative max-w-3xl">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Cloud Solutions</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Cloud Infrastructure That Scales</h1>
                    <p className="text-xl text-gray-300 mb-8">From migration to managed services—we design, build, and operate cloud infrastructure that powers your business.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/contact" className="btn btn-primary btn-lg">Start Cloud Journey <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/portfolio" className="btn btn-outline btn-lg">View Projects</Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Services</span>
                        <h2 className="section-title">Cloud Services</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, index) => (
                            <div key={index} className="card p-6 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <service.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{service.title}</h3>
                                <p className="text-gray-600 text-sm">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Platforms</span>
                        <h2 className="section-title">Cloud Platforms We Work With</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {platforms.map((platform, index) => (
                            <div key={index} className="card p-8 text-center">
                                <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">
                                    {platform.logo}
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-2">{platform.name}</h3>
                                <p className="text-gray-600">{platform.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Portfolio</span>
                        <h2 className="section-title">Cloud Success Stories</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {portfolio.map((project, index) => (
                            <div key={index} className="card overflow-hidden group">
                                <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="p-6">
                                    <p className="text-primary-500 text-sm font-medium mb-1">{project.client}</p>
                                    <h3 className="text-lg font-semibold text-navy-900 mb-3">{project.title}</h3>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {project.tech.map((t, i) => <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{t}</span>)}
                                    </div>
                                    <p className="text-green-600 text-sm font-medium flex items-center gap-1"><BarChart className="w-4 h-4" /> {project.result}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready for the Cloud?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">Let's design cloud infrastructure that scales with your business.</p>
                        <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">Get a Free Assessment <ArrowRight className="w-5 h-5" /></Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

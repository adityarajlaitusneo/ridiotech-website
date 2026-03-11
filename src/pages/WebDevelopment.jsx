import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Code, Globe, Smartphone, Check, Zap,
    Shield, Clock, Users, Layers, Database, Cloud
} from 'lucide-react'

const services = [
    { icon: Globe, title: 'Custom Websites', description: 'Bespoke websites tailored to your brand and business needs' },
    { icon: Code, title: 'Web Applications', description: 'Full-stack web apps with modern frameworks and scalable architecture' },
    { icon: Layers, title: 'Progressive Web Apps', description: 'PWAs that work offline and deliver app-like experiences' },
    { icon: Database, title: 'CMS Development', description: 'WordPress, Drupal, Strapi, and headless CMS solutions' },
]

const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'PHP/Laravel', category: 'Backend' },
    { name: '.NET Core', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Vercel', category: 'Cloud' },
]

const portfolio = [
    {
        title: 'Enterprise SaaS Dashboard',
        client: 'FinTech Startup',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        tech: ['React', 'Node.js', 'PostgreSQL'],
        result: '40% faster load times'
    },
    {
        title: 'Healthcare Patient Portal',
        client: 'Regional Hospital Network',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        tech: ['Next.js', 'Python', 'AWS'],
        result: '60% improved patient engagement'
    },
    {
        title: 'Real Estate Platform',
        client: 'Property Management Co',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
        tech: ['Vue.js', 'Laravel', 'MySQL'],
        result: '2x lead conversions'
    },
]

const process = [
    { num: '01', title: 'Discovery', description: 'Understanding your business goals, users, and requirements' },
    { num: '02', title: 'Design', description: 'UI/UX design with wireframes, prototypes, and user testing' },
    { num: '03', title: 'Development', description: 'Agile development with regular demos and feedback loops' },
    { num: '04', title: 'Launch', description: 'Deployment, testing, and go-live support' },
    { num: '05', title: 'Support', description: 'Ongoing maintenance, updates, and optimization' },
]

export default function WebDevelopment() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Web Development</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Custom Web Development Solutions
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            From stunning websites to complex web applications—we build digital experiences that drive results. Modern, fast, secure, and scalable.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Start Your Project
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/portfolio" className="btn btn-outline btn-lg">
                                View Portfolio
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">What We Build</span>
                        <h2 className="section-title">Web Development Services</h2>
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

            {/* Portfolio */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Our Work</span>
                        <h2 className="section-title">Featured Web Projects</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {portfolio.map((project, index) => (
                            <div key={index} className="card overflow-hidden group">
                                <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="p-6">
                                    <p className="text-primary-500 text-sm font-medium mb-1">{project.client}</p>
                                    <h3 className="text-lg font-semibold text-navy-900 mb-3">{project.title}</h3>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{t}</span>
                                        ))}
                                    </div>
                                    <p className="text-green-600 text-sm font-medium flex items-center gap-1">
                                        <Check className="w-4 h-4" /> {project.result}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link to="/portfolio" className="btn btn-secondary">View All Projects <ArrowRight className="w-4 h-4" /></Link>
                    </div>
                </div>
            </section>

            {/* Technologies */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Tech Stack</span>
                        <h2 className="section-title">Technologies We Use</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {technologies.map((tech, index) => (
                            <div key={index} className="px-6 py-3 bg-gray-100 rounded-lg text-center">
                                <div className="font-semibold text-navy-900">{tech.name}</div>
                                <div className="text-xs text-gray-500">{tech.category}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">How We Work</span>
                        <h2 className="section-title">Our Development Process</h2>
                    </div>
                    <div className="grid md:grid-cols-5 gap-6">
                        {process.map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="w-14 h-14 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                                    {step.num}
                                </div>
                                <h3 className="font-semibold text-navy-900 mb-2">{step.title}</h3>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Your Web Project?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's discuss your vision and create something amazing together.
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

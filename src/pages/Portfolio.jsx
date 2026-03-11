import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Check, BarChart } from 'lucide-react'

const categories = ['All', 'Web Development', 'E-commerce', 'Mobile Apps', 'Cloud', 'AI/ML']

const projects = [
    {
        title: 'Enterprise SaaS Dashboard',
        client: 'FinTech Startup',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
        description: 'A comprehensive analytics dashboard for financial data visualization with real-time updates and advanced reporting.',
        results: ['40% faster load times', '99.9% uptime', '10K+ daily active users']
    },
    {
        title: 'Fashion E-commerce Platform',
        client: 'Luxury Apparel Brand',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
        tech: ['Shopify Plus', 'React', 'Stripe', 'Klaviyo'],
        description: 'High-end fashion e-commerce store with custom product configurator and personalized shopping experience.',
        results: ['$2M+ monthly revenue', '35% conversion increase', '4.9★ customer rating']
    },
    {
        title: 'Fitness Tracking App',
        client: 'Health & Wellness Startup',
        category: 'Mobile Apps',
        image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=800&q=80',
        tech: ['React Native', 'Node.js', 'Firebase', 'HealthKit'],
        description: 'Cross-platform fitness app with workout tracking, nutrition logging, and social features.',
        results: ['500K+ downloads', '4.8★ App Store', '60% user retention']
    },
    {
        title: 'Healthcare Cloud Migration',
        client: 'Regional Hospital Network',
        category: 'Cloud',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        tech: ['AWS', 'Kubernetes', 'Terraform', 'HIPAA Compliant'],
        description: 'Complete cloud infrastructure migration for a 500-bed hospital system with zero downtime.',
        results: ['45% cost reduction', '99.99% availability', 'HIPAA certified']
    },
    {
        title: 'AI Customer Service Bot',
        client: 'Insurance Company',
        category: 'AI/ML',
        image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80',
        tech: ['Python', 'OpenAI', 'LangChain', 'React'],
        description: 'Intelligent chatbot handling 80% of customer inquiries with natural language understanding.',
        results: ['80% automation rate', '24/7 availability', '90% satisfaction']
    },
    {
        title: 'B2B Wholesale Marketplace',
        client: 'Industrial Supplies Co',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        tech: ['Magento', 'SAP Integration', 'Custom APIs', 'ElasticSearch'],
        description: 'Multi-vendor B2B platform with complex pricing, bulk ordering, and ERP integration.',
        results: ['150% order increase', '500+ vendors', '$50M+ GMV']
    },
    {
        title: 'Banking Mobile App',
        client: 'Regional Credit Union',
        category: 'Mobile Apps',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
        tech: ['Swift', 'Kotlin', 'Biometric Auth', 'Plaid'],
        description: 'Secure mobile banking app with check deposit, transfers, and financial insights.',
        results: ['4.8★ rating', '200K users', '50% mobile adoption']
    },
    {
        title: 'Real Estate Platform',
        client: 'Property Management Co',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Mapbox'],
        description: 'Property listing and management platform with virtual tours and lead management.',
        results: ['2x lead conversions', '10K+ listings', '300+ agents']
    },
    {
        title: 'Predictive Maintenance System',
        client: 'Manufacturing Enterprise',
        category: 'AI/ML',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
        tech: ['Python', 'TensorFlow', 'IoT Sensors', 'AWS SageMaker'],
        description: 'ML-powered system predicting equipment failures before they happen.',
        results: ['40% downtime reduction', '$2M+ saved', '95% prediction accuracy']
    },
]

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState('All')

    useEffect(() => { window.scrollTo(0, 0) }, [])

    const filtered = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory)

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="container relative text-center">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Our Work</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Project Portfolio</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Explore our latest projects across web development, e-commerce, mobile apps, cloud, and AI/ML solutions.
                    </p>
                </div>
            </section>

            {/* Filter */}
            <section className="bg-gray-50 py-6 border-b sticky top-[132px] z-20">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="section">
                <div className="container">
                    <p className="text-center text-gray-600 mb-8">{filtered.length} projects</p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map((project, index) => (
                            <div key={index} className="card overflow-hidden group">
                                <div className="relative">
                                    <img src={project.image} alt={project.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-white/90 text-navy-900 text-xs font-medium rounded-full">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-primary-500 text-sm font-medium mb-1">{project.client}</p>
                                    <h3 className="text-xl font-semibold text-navy-900 mb-3">{project.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.slice(0, 4).map((t, i) => (
                                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{t}</span>
                                        ))}
                                    </div>
                                    <div className="border-t pt-4">
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Results</p>
                                        <div className="space-y-1">
                                            {project.results.map((result, i) => (
                                                <p key={i} className="text-green-600 text-sm flex items-center gap-1">
                                                    <Check className="w-4 h-4" /> {result}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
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

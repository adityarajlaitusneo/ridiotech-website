import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Check } from 'lucide-react'

const caseStudies = [
    {
        title: 'Cloud Migration & Cost Optimization',
        client: 'Fortune 500 Retail Company',
        industry: 'Retail',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        challenge: 'Legacy infrastructure causing high costs and slow deployments.',
        solution: 'Complete cloud migration to AWS with Infrastructure as Code.',
        results: [
            { metric: '45%', label: 'Cost Reduction' },
            { metric: '3x', label: 'Performance Improvement' },
            { metric: '10x', label: 'Faster Deployments' },
        ],
        technologies: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD'],
    },
    {
        title: 'Digital Banking Platform',
        client: 'Series C FinTech Startup',
        industry: 'Financial Services',
        image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=800&q=80',
        challenge: 'Building a scalable, secure digital banking platform from scratch.',
        solution: 'Microservices architecture with robust security and compliance.',
        results: [
            { metric: '500K', label: 'Active Users' },
            { metric: '99.99%', label: 'Uptime' },
            { metric: '$50M', label: 'Transactions/Month' },
        ],
        technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    },
    {
        title: 'Healthcare Analytics Platform',
        client: 'Healthcare Enterprise',
        industry: 'Healthcare',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
        challenge: 'Siloed data preventing insights across patient care continuum.',
        solution: 'Unified data platform with HIPAA-compliant analytics.',
        results: [
            { metric: '60%', label: 'Faster Insights' },
            { metric: '25%', label: 'Cost Savings' },
            { metric: '100%', label: 'HIPAA Compliant' },
        ],
        technologies: ['Python', 'Snowflake', 'Tableau', 'Azure'],
    },
    {
        title: 'E-commerce Platform Modernization',
        client: 'Global Fashion Brand',
        industry: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        challenge: 'Outdated platform unable to handle peak traffic and global expansion.',
        solution: 'Headless commerce architecture with global CDN.',
        results: [
            { metric: '200%', label: 'Traffic Capacity' },
            { metric: '40%', label: 'Conversion Increase' },
            { metric: '2sec', label: 'Page Load Time' },
        ],
        technologies: ['Shopify Plus', 'Next.js', 'Contentful', 'Cloudflare'],
    },
]

export default function CaseStudies() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Case Studies</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Client Success Stories</h1>
                        <p className="text-xl text-gray-300">
                            See how we've helped businesses transform their technology and achieve remarkable results.
                        </p>
                    </div>
                </div>
            </section>

            {/* Case Studies */}
            <section className="section">
                <div className="container">
                    <div className="space-y-24">
                        {caseStudies.map((study, index) => (
                            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? '' : ''}`}>
                                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                                    <div className="relative">
                                        <img
                                            src={study.image}
                                            alt={study.title}
                                            className="rounded-2xl shadow-xl w-full h-[350px] object-cover"
                                        />
                                        <div className="absolute top-4 left-4 bg-primary-500 text-white px-4 py-2 rounded-lg font-medium">
                                            {study.industry}
                                        </div>
                                    </div>
                                </div>
                                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                                    <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">{study.title}</h2>
                                    <p className="text-primary-500 font-medium mb-6">{study.client}</p>

                                    <div className="mb-6">
                                        <h4 className="font-semibold text-navy-900 mb-2">Challenge</h4>
                                        <p className="text-gray-600">{study.challenge}</p>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="font-semibold text-navy-900 mb-2">Solution</h4>
                                        <p className="text-gray-600">{study.solution}</p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        {study.results.map((result, idx) => (
                                            <div key={idx} className="text-center bg-gray-50 rounded-lg p-4">
                                                <div className="text-2xl font-bold text-primary-500 flex items-center justify-center gap-1">
                                                    <TrendingUp className="w-5 h-5" />
                                                    {result.metric}
                                                </div>
                                                <div className="text-sm text-gray-600">{result.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {study.technologies.map((tech, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                                {tech}
                                            </span>
                                        ))}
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
                    <div className="text-center">
                        <h2 className="section-title">Ready to Be Our Next Success Story?</h2>
                        <p className="section-subtitle mx-auto mb-8">
                            Let's discuss how we can help transform your business.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            Start Your Project
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

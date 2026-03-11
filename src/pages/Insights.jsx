import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, TrendingUp, DollarSign, FileText, Download } from 'lucide-react'

const categories = [
    { icon: TrendingUp, title: 'Hiring Trends', description: 'Market insights and salary data', href: '/insights/hiring-trends' },
    { icon: DollarSign, title: '2026 Salary Guide', description: 'Comprehensive salary benchmarks', href: '/insights/salary-guide', highlight: true },
    { icon: BookOpen, title: 'Career Development', description: 'Tips for professional growth', href: '/insights/career-development' },
]

const articles = [
    { title: 'The Top IT Certifications for 2026', category: 'Career Development', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80' },
    { title: 'How to Write a Resignation Letter', category: 'Career Development', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=400&q=80' },
    { title: 'Remote Work Trends for 2026', category: 'Hiring Trends', image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=400&q=80' },
    { title: 'Negotiating Your Salary: A Complete Guide', category: 'Career Development', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&q=80' },
    { title: 'Building High-Performing Tech Teams', category: 'Hiring Trends', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80' },
    { title: 'The Skills Gap: What Employers Are Looking For', category: 'Hiring Trends', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80' },
]

export default function Insights() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative text-center max-w-3xl mx-auto">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Insights</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Resources & Insights</h1>
                    <p className="text-xl text-gray-300">Stay informed with our latest research, salary data, and career advice.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-3 gap-6">
                        {categories.map((cat, index) => (
                            <Link key={index} to={cat.href} className={`card p-8 text-center ${cat.highlight ? 'bg-primary-500 text-white' : ''}`}>
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${cat.highlight ? 'bg-white/20' : 'bg-primary-100'}`}>
                                    <cat.icon className={`w-7 h-7 ${cat.highlight ? 'text-white' : 'text-primary-500'}`} />
                                </div>
                                <h3 className={`text-lg font-semibold mb-2 ${cat.highlight ? 'text-white' : 'text-navy-900'}`}>{cat.title}</h3>
                                <p className={cat.highlight ? 'text-primary-100' : 'text-gray-600'}>{cat.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Latest Articles</span>
                        <h2 className="section-title">Featured Insights</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, index) => (
                            <Link key={index} to="/insights/career-development" className="card overflow-hidden group">
                                <img src={article.image} alt={article.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="p-6">
                                    <span className="text-primary-500 text-sm font-medium">{article.category}</span>
                                    <h3 className="text-lg font-semibold text-navy-900 mt-2 group-hover:text-primary-500 transition-colors">{article.title}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

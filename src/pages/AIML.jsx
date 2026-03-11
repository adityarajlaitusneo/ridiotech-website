import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Brain, Cpu, BarChart, Check,
    Database, Eye, MessageSquare, TrendingUp
} from 'lucide-react'

const services = [
    { icon: Brain, title: 'Machine Learning', description: 'Custom ML models for prediction, classification, and optimization' },
    { icon: MessageSquare, title: 'Generative AI', description: 'ChatGPT, LLM integration, and conversational AI solutions' },
    { icon: Eye, title: 'Computer Vision', description: 'Image recognition, object detection, and visual analysis' },
    { icon: Database, title: 'Data Engineering', description: 'Data pipelines, warehousing, and analytics infrastructure' },
]

const useCases = [
    'Customer service automation',
    'Demand forecasting',
    'Fraud detection',
    'Document processing',
    'Recommendation engines',
    'Predictive maintenance',
    'Sentiment analysis',
    'Process automation',
]

const portfolio = [
    {
        title: 'AI Customer Service Bot',
        client: 'Insurance Company',
        image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80',
        tech: ['OpenAI', 'LangChain', 'Python'],
        result: '80% automation rate'
    },
    {
        title: 'Predictive Maintenance',
        client: 'Manufacturing Enterprise',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
        tech: ['TensorFlow', 'IoT', 'AWS SageMaker'],
        result: '$2M+ savings'
    },
    {
        title: 'Document Intelligence',
        client: 'Legal Services Firm',
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
        tech: ['GPT-4', 'Azure AI', 'OCR'],
        result: '90% time reduction'
    },
]

export default function AIML() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative max-w-3xl">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">AI & Machine Learning</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">AI Solutions That Drive Results</h1>
                    <p className="text-xl text-gray-300 mb-8">From generative AI to predictive analytics—we build intelligent solutions that transform how you do business.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/contact" className="btn btn-primary btn-lg">Start AI Project <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/portfolio" className="btn btn-outline btn-lg">View Portfolio</Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Services</span>
                        <h2 className="section-title">AI/ML Services</h2>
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
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Applications</span>
                            <h2 className="section-title">AI Use Cases</h2>
                            <p className="text-gray-600 mb-6">AI can transform every part of your business. Here are some popular applications:</p>
                            <div className="grid grid-cols-2 gap-3">
                                {useCases.map((useCase, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary-500" />
                                        <span className="text-gray-700">{useCase}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80" alt="AI visualization" className="rounded-2xl shadow-xl" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Portfolio</span>
                        <h2 className="section-title">AI Success Stories</h2>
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
                                    <p className="text-green-600 text-sm font-medium flex items-center gap-1"><TrendingUp className="w-4 h-4" /> {project.result}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Leverage AI?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">Let's explore how AI can transform your business.</p>
                        <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">Get a Free Consultation <ArrowRight className="w-5 h-5" /></Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

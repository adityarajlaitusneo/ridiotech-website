import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Smartphone, Apple, Check,
    Zap, Shield, Cloud, BarChart
} from 'lucide-react'

const services = [
    { icon: Apple, title: 'iOS Development', description: 'Native iPhone & iPad apps with Swift and SwiftUI' },
    { icon: Smartphone, title: 'Android Development', description: 'Native Android apps with Kotlin and Jetpack' },
    { icon: Zap, title: 'Cross-Platform', description: 'React Native & Flutter for iOS and Android' },
    { icon: Cloud, title: 'Backend & APIs', description: 'Scalable backends and API development' },
]

const technologies = [
    { name: 'Swift', platform: 'iOS' },
    { name: 'SwiftUI', platform: 'iOS' },
    { name: 'Kotlin', platform: 'Android' },
    { name: 'React Native', platform: 'Cross-Platform' },
    { name: 'Flutter', platform: 'Cross-Platform' },
    { name: 'Firebase', platform: 'Backend' },
    { name: 'Node.js', platform: 'Backend' },
    { name: 'GraphQL', platform: 'APIs' },
]

const portfolio = [
    {
        title: 'Fitness Tracking App',
        client: 'Health & Wellness Startup',
        image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=800&q=80',
        tech: ['React Native', 'Node.js', 'Firebase'],
        result: '500K+ downloads'
    },
    {
        title: 'Banking Mobile App',
        client: 'Regional Credit Union',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
        tech: ['Swift', 'Kotlin', 'Secure APIs'],
        result: '4.8★ App Store rating'
    },
    {
        title: 'On-Demand Delivery App',
        client: 'Logistics Company',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
        tech: ['Flutter', 'Google Maps', 'Real-time tracking'],
        result: '50K+ daily deliveries'
    },
]

const features = [
    'UI/UX Design',
    'Push Notifications',
    'Offline Mode',
    'In-App Purchases',
    'Analytics Integration',
    'Social Login',
    'Real-time Features',
    'App Store Optimization',
]

export default function MobileApps() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Mobile App Development</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Mobile Apps Users Love
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            iOS, Android, or both—we build mobile experiences that engage users and drive business growth. Native performance, beautiful design.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Start Your App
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
                        <h2 className="section-title">Mobile Development Services</h2>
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

            {/* Technologies */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Technologies</span>
                            <h2 className="section-title">Our Mobile Tech Stack</h2>
                            <div className="flex flex-wrap gap-3 mt-6">
                                {technologies.map((tech, index) => (
                                    <div key={index} className="px-4 py-2 bg-white rounded-lg shadow-sm">
                                        <div className="font-medium text-navy-900">{tech.name}</div>
                                        <div className="text-xs text-gray-500">{tech.platform}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-navy-900 mb-4">Every App Includes</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-green-500" />
                                        <span className="text-gray-700 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Portfolio */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Our Work</span>
                        <h2 className="section-title">Featured Mobile Apps</h2>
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
                                        <BarChart className="w-4 h-4" /> {project.result}
                                    </p>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Your Mobile App?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's create a mobile experience that users love and drives your business forward.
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

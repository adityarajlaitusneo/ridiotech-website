import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, ShoppingCart, CreditCard, Package, Truck,
    Check, BarChart, Globe, Shield, Smartphone
} from 'lucide-react'

const services = [
    { icon: ShoppingCart, title: 'Custom E-commerce', description: 'Tailored online stores built for your specific business needs' },
    { icon: Globe, title: 'Marketplace Development', description: 'Multi-vendor platforms connecting buyers and sellers' },
    { icon: CreditCard, title: 'Payment Integration', description: 'Stripe, PayPal, and custom payment gateway solutions' },
    { icon: Package, title: 'Inventory Management', description: 'Real-time stock tracking and order management systems' },
]

const platforms = [
    { name: 'Shopify', description: 'Quick launch, scalable' },
    { name: 'WooCommerce', description: 'WordPress flexibility' },
    { name: 'Magento', description: 'Enterprise features' },
    { name: 'Custom Built', description: 'Full control & ownership' },
]

const portfolio = [
    {
        title: 'Fashion Retail Store',
        client: 'Luxury Apparel Brand',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
        tech: ['Shopify Plus', 'React', 'Stripe'],
        result: '$2M+ monthly revenue'
    },
    {
        title: 'B2B Wholesale Platform',
        client: 'Industrial Supplies Co',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        tech: ['Magento', 'SAP Integration', 'Custom APIs'],
        result: '150% order volume increase'
    },
    {
        title: 'Food Delivery Marketplace',
        client: 'Regional Restaurant Network',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        tech: ['Custom React', 'Node.js', 'Stripe Connect'],
        result: '10,000+ daily orders'
    },
]

const features = [
    'Mobile-first responsive design',
    'SEO optimization built-in',
    'Fast page load speeds',
    'Secure checkout (PCI compliant)',
    'Analytics & reporting',
    'Inventory management',
    'Multi-currency support',
    'Customer account management',
]

export default function Ecommerce() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">E-commerce Development</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            E-commerce Solutions That Sell
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Build a powerful online store that converts visitors into customers. From Shopify to custom platforms—we create e-commerce experiences that drive revenue.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Start Your Store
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
                        <h2 className="section-title">E-commerce Services</h2>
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

            {/* Platforms */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Platforms</span>
                            <h2 className="section-title">Choose Your Platform</h2>
                            <p className="text-gray-600 mb-8">We work with all major e-commerce platforms and can build custom solutions for unique requirements.</p>
                            <div className="grid grid-cols-2 gap-4">
                                {platforms.map((platform, index) => (
                                    <div key={index} className="card p-4">
                                        <h4 className="font-semibold text-navy-900">{platform.name}</h4>
                                        <p className="text-sm text-gray-500">{platform.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-navy-900 mb-4">Every Store Includes</h3>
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
                        <h2 className="section-title">E-commerce Success Stories</h2>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Launch Your Online Store?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's build an e-commerce experience that converts and scales with your business.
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

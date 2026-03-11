import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import {
    ArrowRight, Users, Briefcase, Award, TrendingUp,
    Cloud, Rocket, Code, Shield, Cpu, Database,
    Building2, Heart, ShoppingCart, Factory, Server,
    Check, Star, Phone
} from 'lucide-react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=2070&q=80',
        title: "Anything's Possible with the Right Technology Partner",
        subtitle: 'Enterprise-grade technology consulting and IT staffing solutions that drive business growth.',
        cta1: { text: 'Explore Solutions', href: '/services' },
        cta2: { text: 'Contact Us', href: '/contact' },
    },
    {
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2070&q=80',
        title: 'Elite Tech Talent, Delivered Fast',
        subtitle: 'Access top 3% technology professionals vetted for excellence. Scale your team in days, not months.',
        cta1: { text: 'Find Talent', href: '/services#staffing' },
        cta2: { text: 'Learn More', href: '/about' },
    },
    {
        image: 'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?auto=format&fit=crop&w=2070&q=80',
        title: 'Accelerate Your Digital Transformation',
        subtitle: 'From cloud architecture to AI implementation—we deliver solutions that power the future.',
        cta1: { text: 'Our Services', href: '/services' },
        cta2: { text: 'Case Studies', href: '/case-studies' },
    },
]

const stats = [
    { icon: Users, value: '200+', label: 'Global Clients' },
    { icon: Briefcase, value: '750+', label: 'Projects Delivered' },
    { icon: Award, value: '12+', label: 'Years of Excellence' },
    { icon: TrendingUp, value: '99%', label: 'Client Satisfaction' },
]

const services = [
    {
        icon: Cloud,
        title: 'Cloud Architecture',
        description: 'Enterprise-grade cloud infrastructure with multi-cloud strategy and seamless migration.',
        href: '/services'
    },
    {
        icon: Rocket,
        title: 'Digital Transformation',
        description: 'Modernize legacy systems and accelerate innovation with cutting-edge technologies.',
        href: '/services'
    },
    {
        icon: Code,
        title: 'Software Development',
        description: 'Full-stack development with modern frameworks—from concept to deployment.',
        href: '/services'
    },
    {
        icon: Users,
        title: 'Elite IT Staffing',
        description: 'Access world-class technology professionals vetted for excellence.',
        href: '/services#staffing'
    },
    {
        icon: Shield,
        title: 'Security & Compliance',
        description: 'SOC 2, HIPAA, GDPR compliance with enterprise-grade security solutions.',
        href: '/services'
    },
    {
        icon: Cpu,
        title: 'AI & Data Solutions',
        description: 'Leverage AI, machine learning, and data analytics for competitive advantage.',
        href: '/services'
    },
]

const industries = [
    { icon: Building2, name: 'Financial Services', projects: '65+' },
    { icon: Heart, name: 'Healthcare', projects: '55+' },
    { icon: ShoppingCart, name: 'Retail & E-commerce', projects: '80+' },
    { icon: Factory, name: 'Manufacturing', projects: '45+' },
    { icon: Server, name: 'Technology & SaaS', projects: '90+' },
]

const testimonials = [
    {
        quote: "RidioTech transformed our entire cloud infrastructure, reducing costs by 45% while improving performance 3x. Exceptional partner.",
        author: "CTO",
        company: "Fortune 500 Retail Company",
        rating: 5
    },
    {
        quote: "Their engineering team integrated seamlessly with ours. The quality of talent is exceptional—truly the top 3% they promise.",
        author: "VP Engineering",
        company: "Series C FinTech Startup",
        rating: 5
    },
    {
        quote: "From strategy to execution, they delivered beyond our expectations. A true technology partner we can rely on.",
        author: "Director of Digital",
        company: "Healthcare Enterprise",
        rating: 5
    },
]

const features = [
    'US-Based Company',
    'Enterprise Security',
    'Global Delivery',
    'Agile Methodology',
]

export default function Home() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero Carousel */}
            <section className="relative">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation
                    loop
                    className="h-[600px] md:h-[700px]"
                >
                    {heroSlides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative h-full">
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${slide.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/70 to-navy-900/40" />
                                </div>
                                <div className="container relative h-full flex items-center">
                                    <div className="max-w-2xl text-white">
                                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
                                            {slide.title}
                                        </h1>
                                        <p className="text-xl text-gray-200 mb-8">
                                            {slide.subtitle}
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                            <Link to={slide.cta1.href} className="btn btn-primary btn-lg">
                                                {slide.cta1.text}
                                                <ArrowRight className="w-5 h-5" />
                                            </Link>
                                            <Link to={slide.cta2.href} className="btn btn-outline btn-lg">
                                                {slide.cta2.text}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Stats Bar */}
                <div className="absolute bottom-0 left-0 right-0 z-10">
                    <div className="container">
                        <div className="bg-white rounded-t-2xl shadow-2xl">
                            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
                                {stats.map((stat, index) => (
                                    <div key={index} className="p-6 md:p-8 text-center">
                                        <stat.icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                                        <div className="text-3xl md:text-4xl font-bold text-navy-900">{stat.value}</div>
                                        <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="bg-gray-50 py-6 border-b">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2 text-gray-600">
                                <Check className="w-5 h-5 text-primary-500" />
                                <span className="font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Our Solutions</span>
                        <h2 className="section-title">Comprehensive Technology Services</h2>
                        <p className="section-subtitle mx-auto">
                            Everything you need to transform and scale your technology operations
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <Link
                                key={index}
                                to={service.href}
                                className="card card-hover p-8 group"
                            >
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                                    <service.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-4">{service.description}</p>
                                <span className="inline-flex items-center gap-2 text-primary-500 font-medium group-hover:gap-3 transition-all">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/services" className="btn btn-secondary">
                            View All Services
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-tag">About RidioTech</span>
                            <h2 className="section-title">Your Trusted Technology Partner</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                RidioTech is a premier US-based technology consulting and IT staffing company dedicated to helping enterprises navigate digital transformation.
                            </p>
                            <p className="text-gray-600 mb-8">
                                Our team of seasoned professionals brings decades of combined experience across diverse industries. We don't just deliver projects—we build lasting partnerships that drive sustainable growth.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Check className="w-5 h-5 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-navy-900">Top 3% Talent</h4>
                                        <p className="text-sm text-gray-500">Rigorously vetted experts</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Check className="w-5 h-5 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-navy-900">SOC 2 Certified</h4>
                                        <p className="text-sm text-gray-500">Enterprise security</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Check className="w-5 h-5 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-navy-900">Global Delivery</h4>
                                        <p className="text-sm text-gray-500">24/7 support worldwide</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Check className="w-5 h-5 text-primary-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-navy-900">Agile Process</h4>
                                        <p className="text-sm text-gray-500">Flexible methodologies</p>
                                    </div>
                                </div>
                            </div>
                            <Link to="/about" className="btn btn-primary">
                                Learn More About Us
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                                        <Award className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-navy-900">12+</div>
                                        <div className="text-gray-500 text-sm">Years of Excellence</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Pricing</span>
                        <h2 className="section-title">Simple, Transparent Pricing</h2>
                        <p className="section-subtitle mx-auto">
                            Choose a plan that fits your needs. Custom solutions available for enterprise projects.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Basic Plan */}
                        <div className="card p-8 border-2 border-gray-100 hover:border-primary-200 transition-colors">
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-navy-900 mb-2">Basic</h3>
                                <p className="text-gray-500 text-sm mb-4">Perfect for landing pages</p>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-4xl font-bold text-navy-900">$199</span>
                                    <span className="text-gray-500">/project</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Single landing page
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Responsive design
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Contact form integration
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    SEO optimization
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Source code delivery
                                </li>
                                <li className="flex items-center gap-2 text-gray-400 line-through">
                                    <span className="w-5 h-5 flex-shrink-0" />
                                    Hosting not included
                                </li>
                            </ul>
                            <Link to="/contact" className="btn btn-secondary w-full">
                                Get Started
                            </Link>
                        </div>

                        {/* Starter Plan - Popular */}
                        <div className="card p-8 border-2 border-primary-500 relative shadow-xl scale-105">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                <span className="bg-primary-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                                    Most Popular
                                </span>
                            </div>
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-navy-900 mb-2">Starter</h3>
                                <p className="text-gray-500 text-sm mb-4">Complete business website</p>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-4xl font-bold text-navy-900">$299</span>
                                    <span className="text-gray-500">/project</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Up to 5 pages
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Responsive design
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Basic CMS/Backend
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Contact & forms
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    3 months support
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    Hosting available <span className="text-gray-400 text-sm">(chargeable)</span>
                                </li>
                            </ul>
                            <Link to="/contact" className="btn btn-primary w-full">
                                Get Started
                            </Link>
                        </div>

                        {/* Advanced Plan */}
                        <div className="card p-8 border-2 border-gray-100 hover:border-primary-200 transition-colors bg-navy-900 text-white">
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold mb-2">Advanced</h3>
                                <p className="text-gray-400 text-sm mb-4">Enterprise solutions</p>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-3xl font-bold">Custom Quote</span>
                                </div>
                            </div>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    Full-stack development
                                </li>
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    E-commerce / SaaS
                                </li>
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    AI/ML integration
                                </li>
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    Custom APIs & backend
                                </li>
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    12 months support
                                </li>
                                <li className="flex items-center gap-2 text-gray-300">
                                    <Check className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                    Managed hosting included
                                </li>
                            </ul>
                            <Link to="/contact" className="btn bg-white text-navy-900 hover:bg-gray-100 w-full">
                                Contact Sales
                            </Link>
                        </div>
                    </div>

                    <p className="text-center text-gray-500 mt-8 text-sm">
                        Need a custom solution? <Link to="/contact" className="text-primary-500 hover:underline">Contact us</Link> for enterprise pricing.
                    </p>
                </div>
            </section>

            {/* Industries Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Industries</span>
                        <h2 className="section-title">Sectors We Transform</h2>
                        <p className="section-subtitle mx-auto">
                            Deep domain expertise across diverse industries worldwide
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {industries.map((industry, index) => (
                            <Link
                                key={index}
                                to="/industries"
                                className="card card-hover p-6 text-center group"
                            >
                                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 transition-colors">
                                    <industry.icon className="w-7 h-7 text-gray-600 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="font-semibold text-navy-900 mb-1">{industry.name}</h3>
                                <p className="text-sm text-primary-500 font-medium">{industry.projects} Projects</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section bg-navy-900">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3 block">Client Success</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Partners Say</h2>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                            We measure our success by the impact we create for our clients
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-navy-800 rounded-xl p-8">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                                <div>
                                    <div className="font-semibold text-white">{testimonial.author}</div>
                                    <div className="text-gray-400 text-sm">{testimonial.company}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 md:p-16 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let's discuss how RidioTech can help you achieve your technology and talent goals.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/contact" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                                Schedule a Consultation
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a href="tel:+16812802022" className="btn btn-outline btn-lg">
                                <Phone className="w-5 h-5" />
                                (+1)6812802022
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

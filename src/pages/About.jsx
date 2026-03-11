import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Users, Briefcase, Award, TrendingUp,
    Target, Lightbulb, Heart, Scale, Check, Globe, Shield
} from 'lucide-react'

const stats = [
    { icon: Award, value: '12+', label: 'Years of Excellence' },
    { icon: Users, value: '200+', label: 'Global Clients' },
    { icon: Briefcase, value: '750+', label: 'Projects Delivered' },
    { icon: TrendingUp, value: '99%', label: 'Client Satisfaction' },
]

const values = [
    {
        icon: Target,
        title: 'Partnership First',
        description: 'We invest time to understand your goals, challenges, and culture. Your success drives every decision we make.',
    },
    {
        icon: Lightbulb,
        title: 'Innovation Excellence',
        description: 'Deep technical expertise combined with creative problem-solving delivers breakthrough solutions.',
    },
    {
        icon: Heart,
        title: 'People-Centric',
        description: 'Respect, growth, and inclusion are at our core. We invest in people for long-term success.',
    },
    {
        icon: Scale,
        title: 'Integrity Always',
        description: 'Ethical standards and positive impact guide everything we do. Trust through transparency.',
    },
]

const team = [
    { role: 'Leadership', count: '20+', description: 'Senior executives with Fortune 500 experience' },
    { role: 'Engineers', count: '150+', description: 'Full-stack, cloud, and AI specialists' },
    { role: 'Consultants', count: '75+', description: 'Strategy and transformation experts' },
    { role: 'Designers', count: '35+', description: 'UX/UI and product design professionals' },
]

export default function About() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2069&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">About Us</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Who We Are</h1>
                        <p className="text-xl text-gray-300">
                            A US-based technology partner committed to empowering global businesses through innovation, expertise, and unwavering integrity.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-white shadow-lg relative z-10 -mt-8">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
                        {stats.map((stat, index) => (
                            <div key={index} className="p-6 md:p-8 text-center">
                                <stat.icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                                <div className="text-3xl font-bold text-navy-900">{stat.value}</div>
                                <div className="text-gray-500 text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-tag">Our Story</span>
                            <h2 className="section-title">About RidioTech</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                RidioTech is a premier US-based technology consulting and IT staffing company dedicated to helping enterprises navigate the complexities of digital transformation in an ever-evolving technological landscape.
                            </p>
                            <p className="text-gray-600 mb-6">
                                Our team of seasoned professionals brings decades of combined experience across diverse industries and cutting-edge technologies. We don't just deliver projects—we build lasting partnerships that drive sustainable growth and competitive advantage.
                            </p>
                            <p className="text-gray-600 mb-8">
                                Headquartered in the United States and serving clients worldwide, we understand the unique challenges and opportunities in the global market. Our commitment to excellence has made us a trusted partner for Fortune 500 companies and innovative startups alike.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Globe className="w-5 h-5 text-primary-500" />
                                    <span>Global Delivery</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Shield className="w-5 h-5 text-primary-500" />
                                    <span>Enterprise Security</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Target className="w-5 h-5 text-primary-500" />
                                    <span>Results-Driven</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                                alt="Team meeting"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white rounded-xl p-6 shadow-xl">
                                <div className="text-4xl font-bold">12+</div>
                                <div className="text-primary-100">Years of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section section-alt">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Our Team</span>
                        <h2 className="section-title">World-Class Talent</h2>
                        <p className="section-subtitle mx-auto">
                            A diverse team of specialists ready to tackle your most complex challenges
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((item, index) => (
                            <div key={index} className="card p-8 text-center">
                                <div className="text-4xl font-bold text-primary-500 mb-2">{item.count}</div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-2">{item.role}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="section-tag">Our Values</span>
                        <h2 className="section-title">What Drives Us</h2>
                        <p className="section-subtitle mx-auto">
                            The principles that guide our work and relationships
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="card card-hover p-8">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                    <value.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Promise Section */}
            <section className="section bg-navy-900">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4 block">Our Commitment</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Promise</h2>
                            <p className="text-xl text-gray-300 mb-8">
                                We promise to deliver outcomes, not just services. Every engagement is driven by measurable results, transparent communication, and a relentless focus on your success.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {['Measurable Results', 'Transparent Communication', 'Long-Term Partnership', 'Quality Guarantee'].map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 text-gray-300">
                                        <Check className="w-5 h-5 text-primary-400" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="inline-block bg-navy-800 rounded-2xl p-12">
                                <div className="text-7xl font-bold text-primary-400 mb-4">100%</div>
                                <div className="text-xl text-white">Commitment to Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Ready to Partner With Us?</h2>
                        <p className="section-subtitle mx-auto mb-8">
                            Let's discuss how we can help you achieve your technology goals.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            Get in Touch
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

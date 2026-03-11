import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Globe, Check, Wifi, Shield, Clock,
    MapPin, Users, Phone
} from 'lucide-react'

const benefits = [
    { icon: Globe, title: 'Access Global Talent', description: 'Source skilled professionals regardless of location' },
    { icon: Shield, title: 'Secure Setup', description: 'Enterprise-grade security for remote workers' },
    { icon: Clock, title: 'Flexible Arrangements', description: 'Full-time remote or hybrid options' },
    { icon: Wifi, title: 'Seamless Integration', description: 'Tools and processes for remote collaboration' },
]

const remoteRoles = [
    { category: 'Technology', roles: ['Software Engineer', 'Data Engineer', 'DevOps Engineer', 'QA Engineer', 'Product Manager'] },
    { category: 'Finance', roles: ['Staff Accountant', 'Financial Analyst', 'Bookkeeper', 'Accounts Payable'] },
    { category: 'Marketing', roles: ['Digital Marketing', 'Content Writer', 'Graphic Designer', 'Social Media Manager'] },
    { category: 'Admin', roles: ['Executive Assistant', 'Customer Support', 'Data Entry', 'Virtual Assistant'] },
]

export default function RemoteTalent() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Remote Staffing</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Remote Talent: Source Experience from Virtually Anywhere
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Access skilled professionals regardless of geography. Our remote staffing solutions connect you with top talent who work seamlessly from anywhere.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                Find Remote Talent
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

            {/* Benefits */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Why Remote</span>
                        <h2 className="section-title">Benefits of Remote Staffing</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="card p-6 text-center">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <benefit.icon className="w-7 h-7 text-primary-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-navy-900 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">Seamless Setup</span>
                            <h2 className="section-title">How Remote Staffing Works</h2>
                            <div className="space-y-4 mt-6">
                                {[
                                    'Define your requirements and work arrangements',
                                    'We source from our global network of remote-ready professionals',
                                    'Candidates are vetted for skills AND remote work competencies',
                                    'You interview and select the best fit',
                                    'We support onboarding and provide remote work tools guidance',
                                ].map((step, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                            {index + 1}
                                        </div>
                                        <span className="text-gray-700 pt-1">{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80"
                                alt="Remote work"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Remote Roles */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Remote Roles</span>
                        <h2 className="section-title">Popular Remote Positions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {remoteRoles.map((category, index) => (
                            <div key={index} className="card p-6">
                                <h3 className="text-lg font-semibold text-navy-900 mb-4">{category.category}</h3>
                                <ul className="space-y-2">
                                    {category.roles.map((role, idx) => (
                                        <li key={idx} className="text-gray-600 text-sm flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-primary-500" />
                                            {role}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Go Remote?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Let us help you build a high-performing remote team.
                        </p>
                        <Link to="/hire-talent" className="btn bg-white text-primary-500 hover:bg-gray-100 btn-lg">
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

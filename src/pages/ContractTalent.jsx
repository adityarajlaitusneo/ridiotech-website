import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight, Clock, Check, Zap, Shield, RefreshCw,
    TrendingUp, Users, Phone
} from 'lucide-react'

const benefits = [
    { icon: Zap, title: 'Rapid Deployment', description: 'Get qualified candidates within 24-48 hours' },
    { icon: Shield, title: 'Pre-Vetted Talent', description: 'All candidates are screened for skills and culture fit' },
    { icon: RefreshCw, title: 'Flexible Terms', description: 'Scale up or down based on your project needs' },
    { icon: TrendingUp, title: 'Cost Effective', description: 'No long-term commitments or overhead costs' },
]

const useCases = [
    'Project-based work with defined timelines',
    'Seasonal or peak demand coverage',
    'Maternity/paternity leave coverage',
    'Specialized skills for specific initiatives',
    'Proof of concept before permanent hire',
    'Budget management and cost control',
]

const roles = [
    { category: 'Technology', examples: ['Software Engineer', 'Data Analyst', 'DevOps Engineer', 'QA Specialist'] },
    { category: 'Finance', examples: ['Staff Accountant', 'Financial Analyst', 'Bookkeeper', 'Payroll Specialist'] },
    { category: 'Marketing', examples: ['Graphic Designer', 'Copywriter', 'Digital Marketing Specialist', 'Social Media Manager'] },
    { category: 'Legal', examples: ['Paralegal', 'Legal Assistant', 'Contract Administrator', 'Compliance Analyst'] },
    { category: 'Admin', examples: ['Executive Assistant', 'Office Manager', 'Receptionist', 'Data Entry Specialist'] },
]

export default function ContractTalent() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Contract Staffing</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Contract Talent: Flexibility When You Need It
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Access skilled professionals for project-based work, seasonal demands, or specialized initiatives—without long-term commitments.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                Request Contract Talent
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
                        <span className="section-tag">Why Contract?</span>
                        <h2 className="section-title">Benefits of Contract Staffing</h2>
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

            {/* Use Cases */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="section-tag">When to Use</span>
                            <h2 className="section-title">Ideal Use Cases for Contract Talent</h2>
                            <div className="space-y-3 mt-6">
                                {useCases.map((useCase, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />
                                        <span className="text-gray-700">{useCase}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Contract Roles</span>
                        <h2 className="section-title">Popular Contract Positions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {roles.map((role, index) => (
                            <div key={index} className="card p-6">
                                <h3 className="text-lg font-semibold text-navy-900 mb-4">{role.category}</h3>
                                <ul className="space-y-2">
                                    {role.examples.map((example, idx) => (
                                        <li key={idx} className="text-gray-600 text-sm flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                                            {example}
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
                        <h2 className="text-3xl font-bold text-white mb-4">Need Contract Talent Fast?</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Tell us what you need and we'll have qualified candidates within 24-48 hours.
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

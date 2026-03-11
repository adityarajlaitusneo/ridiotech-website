import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Calculator, TrendingUp, FileText, Users, Phone } from 'lucide-react'

const roles = [
    { title: 'Controller', salary: '$120,000 - $160,000' },
    { title: 'Senior Accountant', salary: '$75,000 - $95,000' },
    { title: 'Financial Analyst', salary: '$85,000 - $110,000' },
    { title: 'Internal Auditor', salary: '$80,000 - $105,000' },
    { title: 'Staff Accountant', salary: '$55,000 - $75,000' },
    { title: 'Accounts Payable Specialist', salary: '$45,000 - $60,000' },
    { title: 'Bookkeeper', salary: '$45,000 - $65,000' },
    { title: 'Payroll Specialist', salary: '$50,000 - $70,000' },
]

const skills = [
    'Financial Reporting', 'Tax Preparation',
    'Audit & Compliance', 'Budgeting & Forecasting',
    'ERP Systems (SAP, Oracle)', 'QuickBooks, NetSuite',
    'Financial Analysis', 'Cost Accounting'
]

export default function AccountingFinance() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="max-w-3xl">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Finance Practice</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Finance & Accounting Talent
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            From controllers to staff accountants, we connect you with finance professionals who bring precision, expertise, and strategic thinking to your organization.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                Hire Finance Talent
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/jobs?category=finance" className="btn btn-outline btn-lg">
                                Find Finance Jobs
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles & Salaries */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Finance Roles</span>
                        <h2 className="section-title">Popular Finance & Accounting Positions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {roles.map((role, index) => (
                            <Link
                                key={index}
                                to={`/job-details/${role.title.toLowerCase().replace(/\s+/g, '-')}`}
                                className="card p-6 hover:border-primary-200 border border-transparent transition-all"
                            >
                                <h3 className="font-semibold text-navy-900 mb-2">{role.title}</h3>
                                <p className="text-primary-500 font-medium text-sm">{role.salary}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
                                alt="Finance team"
                                className="rounded-2xl shadow-xl"
                            />
                        </div>
                        <div>
                            <span className="section-tag">Expertise</span>
                            <h2 className="section-title">Skills We Recruit For</h2>
                            <div className="grid grid-cols-2 gap-3 mt-6">
                                {skills.map((skill, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Check className="w-5 h-5 text-primary-500" />
                                        <span className="text-gray-700">{skill}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8">
                                <Link to="/hire-talent" className="btn btn-primary">
                                    Request Finance Talent
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card p-8 bg-primary-500 text-white">
                            <Users className="w-12 h-12 mb-4" />
                            <h3 className="text-xl font-semibold mb-4">Need Finance Professionals?</h3>
                            <p className="text-primary-100 mb-6">We'll match you with qualified candidates quickly.</p>
                            <Link to="/hire-talent" className="btn bg-white text-primary-500 hover:bg-gray-100">
                                Request Talent <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="card p-8">
                            <Calculator className="w-12 h-12 text-primary-500 mb-4" />
                            <h3 className="text-xl font-semibold text-navy-900 mb-4">Looking for a Finance Job?</h3>
                            <p className="text-gray-600 mb-6">Browse open positions or upload your resume.</p>
                            <Link to="/jobs?category=finance" className="btn btn-secondary">
                                Browse Jobs <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

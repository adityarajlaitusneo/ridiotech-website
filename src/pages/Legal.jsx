import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Scale, Users, Phone } from 'lucide-react'

const roles = [
    { title: 'Attorney', salary: '$150,000 - $250,000' },
    { title: 'Paralegal', salary: '$55,000 - $75,000' },
    { title: 'Legal Assistant', salary: '$45,000 - $60,000' },
    { title: 'In-house Counsel', salary: '$180,000 - $280,000' },
    { title: 'Contract Administrator', salary: '$65,000 - $95,000' },
    { title: 'Compliance Officer', salary: '$90,000 - $140,000' },
    { title: 'Legal Secretary', salary: '$50,000 - $70,000' },
    { title: 'General Counsel', salary: '$250,000 - $400,000' },
]

const skills = ['Corporate Law', 'Litigation Support', 'Contract Management', 'Regulatory Compliance', 'Intellectual Property', 'Employment Law', 'M&A Due Diligence', 'Legal Research']

export default function Legal() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative max-w-3xl">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Legal Practice</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Legal Talent Solutions</h1>
                    <p className="text-xl text-gray-300 mb-8">From attorneys to paralegals, we connect you with legal professionals who deliver expertise and protect your interests.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/hire-talent" className="btn btn-primary btn-lg">Hire Legal Talent <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/jobs?category=legal" className="btn btn-outline btn-lg">Find Legal Jobs</Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Legal Roles</span>
                        <h2 className="section-title">Popular Legal Positions</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {roles.map((role, index) => (
                            <Link key={index} to={`/job-details/${role.title.toLowerCase().replace(/\s+/g, '-')}`} className="card p-6 hover:border-primary-200 border border-transparent transition-all">
                                <h3 className="font-semibold text-navy-900 mb-2">{role.title}</h3>
                                <p className="text-primary-500 font-medium text-sm">{role.salary}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div><img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" alt="Legal team" className="rounded-2xl shadow-xl" /></div>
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
                                <Link to="/hire-talent" className="btn btn-primary">Request Legal Talent <ArrowRight className="w-4 h-4" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

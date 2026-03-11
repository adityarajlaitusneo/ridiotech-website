import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Headphones, Users, Phone } from 'lucide-react'

const roles = [
    { title: 'Executive Assistant', salary: '$55,000 - $80,000' },
    { title: 'Administrative Assistant', salary: '$40,000 - $55,000' },
    { title: 'Customer Support Rep', salary: '$35,000 - $50,000' },
    { title: 'Office Manager', salary: '$50,000 - $70,000' },
    { title: 'Receptionist', salary: '$32,000 - $45,000' },
    { title: 'Data Entry Specialist', salary: '$35,000 - $48,000' },
    { title: 'Virtual Assistant', salary: '$40,000 - $60,000' },
    { title: 'Call Center Manager', salary: '$55,000 - $75,000' },
]

const skills = ['Office Administration', 'Customer Service', 'Calendar Management', 'Data Entry', 'Microsoft Office', 'CRM Systems', 'Travel Coordination', 'Communication Skills']

export default function Administrative() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative max-w-3xl">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Administrative Practice</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Administrative & Customer Support</h1>
                    <p className="text-xl text-gray-300 mb-8">From executive assistants to customer support reps, we connect you with professionals who keep your operations running smoothly.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/hire-talent" className="btn btn-primary btn-lg">Hire Admin Talent <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/jobs?category=admin" className="btn btn-outline btn-lg">Find Admin Jobs</Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Admin Roles</span>
                        <h2 className="section-title">Popular Administrative Positions</h2>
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
                                <Link to="/hire-talent" className="btn btn-primary">Request Admin Talent <ArrowRight className="w-4 h-4" /></Link>
                            </div>
                        </div>
                        <div><img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" alt="Admin team" className="rounded-2xl shadow-xl" /></div>
                    </div>
                </div>
            </section>
        </div>
    )
}

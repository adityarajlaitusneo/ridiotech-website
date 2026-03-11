import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Code, Cloud, Shield, Cpu, Database, Users, Phone } from 'lucide-react'

const roles = [
    { title: 'Software Engineer', salary: '$109,250 - $175,500' },
    { title: 'Data Engineer', salary: '$105,000 - $165,000' },
    { title: 'DevOps Engineer', salary: '$115,000 - $180,000' },
    { title: 'AI/ML Engineer', salary: '$140,000 - $200,000' },
    { title: 'Security Architect', salary: '$150,000 - $220,000' },
    { title: 'Cloud Architect', salary: '$145,000 - $210,000' },
    { title: 'Product Manager', salary: '$120,000 - $175,000' },
    { title: 'Engineering Manager', salary: '$160,000 - $230,000' },
]

const skills = [
    'React, Angular, Vue.js', 'Python, Java, JavaScript',
    'AWS, Azure, GCP', 'Kubernetes, Docker',
    'Machine Learning, AI', 'Data Engineering',
    'Cybersecurity', 'DevOps & CI/CD'
]

export default function Technology() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Technology Practice</span>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                Technology Talent Solutions
                            </h1>
                            <p className="text-xl text-gray-300 mb-8">
                                From software engineers to security architects, we connect you with elite tech professionals who drive innovation and accelerate your digital initiatives.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/hire-talent" className="btn btn-primary btn-lg">
                                    Hire Tech Talent
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link to="/jobs?category=technology" className="btn btn-outline btn-lg">
                                    Find Tech Jobs
                                </Link>
                            </div>
                        </div>
                        <div className="hidden lg:grid grid-cols-2 gap-4">
                            {[Code, Cloud, Shield, Cpu].map((Icon, index) => (
                                <div key={index} className="bg-navy-800/50 rounded-xl p-6 text-center">
                                    <Icon className="w-10 h-10 text-primary-400 mx-auto mb-3" />
                                    <div className="text-white font-semibold">{['Development', 'Cloud', 'Security', 'AI/ML'][index]}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles & Salaries */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Tech Roles</span>
                        <h2 className="section-title">Popular Technology Positions</h2>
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
                            <span className="section-tag">Technical Skills</span>
                            <h2 className="section-title">Expertise We Recruit For</h2>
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
                                    Request Tech Talent
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80"
                                alt="Tech team"
                                className="rounded-2xl shadow-xl"
                            />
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
                            <h3 className="text-xl font-semibold mb-4">Looking to Hire Tech Talent?</h3>
                            <p className="text-primary-100 mb-6">Tell us about your needs and we'll find the right candidates.</p>
                            <Link to="/hire-talent" className="btn bg-white text-primary-500 hover:bg-gray-100">
                                Request Talent <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="card p-8">
                            <Code className="w-12 h-12 text-primary-500 mb-4" />
                            <h3 className="text-xl font-semibold text-navy-900 mb-4">Looking for a Tech Job?</h3>
                            <p className="text-gray-600 mb-6">Browse open positions or upload your resume.</p>
                            <Link to="/jobs?category=technology" className="btn btn-secondary">
                                Browse Jobs <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

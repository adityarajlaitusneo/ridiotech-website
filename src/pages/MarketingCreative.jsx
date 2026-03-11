import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Palette, TrendingUp, Users, Phone, Camera, Pen, Megaphone } from 'lucide-react'

const roles = [
    { title: 'Marketing Manager', salary: '$95,000 - $130,000' },
    { title: 'Creative Director', salary: '$120,000 - $175,000' },
    { title: 'Graphic Designer', salary: '$55,000 - $80,000' },
    { title: 'UX Designer', salary: '$80,000 - $120,000' },
    { title: 'Copywriter', salary: '$55,000 - $85,000' },
    { title: 'Digital Marketing Specialist', salary: '$60,000 - $90,000' },
    { title: 'Social Media Manager', salary: '$50,000 - $75,000' },
    { title: 'Brand Manager', salary: '$85,000 - $115,000' },
]

const skills = [
    'Digital Marketing', 'Brand Strategy',
    'UI/UX Design', 'Content Creation',
    'Adobe Creative Suite', 'Figma, Sketch',
    'SEO/SEM', 'Video Production'
]

export default function MarketingCreative() {
    useEffect(() => { window.scrollTo(0, 0) }, [])

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative max-w-3xl">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Marketing Practice</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Marketing & Creative Talent</h1>
                    <p className="text-xl text-gray-300 mb-8">From creative directors to digital specialists, we connect you with marketing professionals who build brands and drive growth.</p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/hire-talent" className="btn btn-primary btn-lg">Hire Marketing Talent <ArrowRight className="w-5 h-5" /></Link>
                        <Link to="/jobs?category=marketing" className="btn btn-outline btn-lg">Find Marketing Jobs</Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Marketing Roles</span>
                        <h2 className="section-title">Popular Marketing & Creative Positions</h2>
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
                                <Link to="/hire-talent" className="btn btn-primary">Request Marketing Talent <ArrowRight className="w-4 h-4" /></Link>
                            </div>
                        </div>
                        <div><img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80" alt="Creative team" className="rounded-2xl shadow-xl" /></div>
                    </div>
                </div>
            </section>
        </div>
    )
}

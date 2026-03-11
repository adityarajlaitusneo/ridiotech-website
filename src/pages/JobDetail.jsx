import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
    ArrowRight, MapPin, Briefcase, DollarSign, Clock, Building2,
    Check, ArrowLeft, Share2, Heart, Send
} from 'lucide-react'

const jobsData = {
    1: {
        title: 'Software Engineer', company: 'Tech Startup', location: 'San Francisco, CA', type: 'Permanent', category: 'Technology', salary: '$109,250 - $175,500', salaryNote: 'Based on experience', posted: '2 days ago',
        description: 'We are looking for an experienced Software Engineer to join our growing team. You will work on building scalable web applications using modern technologies.',
        responsibilities: ['Design and implement scalable software solutions', 'Write clean, maintainable code', 'Collaborate with cross-functional teams', 'Participate in code reviews', 'Mentor junior developers'],
        requirements: ['5+ years of software development experience', 'Proficiency in JavaScript, TypeScript, React', 'Experience with cloud platforms (AWS/GCP/Azure)', 'Strong problem-solving skills', 'Excellent communication abilities'],
        benefits: ['Competitive salary + equity', 'Health, dental, vision insurance', '401(k) with company match', 'Flexible work arrangements', 'Professional development budget'],
        relatedRoles: ['Software Architect', 'DevOps Engineer', 'Site Reliability Engineer', 'QA Engineer']
    },
    2: {
        title: 'Data Engineer', company: 'Fortune 500 Company', location: 'Remote', type: 'Contract', category: 'Technology', salary: '$105,000 - $165,000', salaryNote: 'Hourly rate available', posted: '1 day ago',
        description: 'Join our data team to build and maintain data pipelines that power our analytics and machine learning initiatives.',
        responsibilities: ['Build and maintain ETL pipelines', 'Design data warehouse architecture', 'Optimize data processing performance', 'Ensure data quality and integrity', 'Collaborate with data scientists'],
        requirements: ['3+ years in data engineering', 'Experience with Python, SQL, Spark', 'Knowledge of cloud data platforms', 'Understanding of data modeling', 'Experience with workflow orchestration'],
        benefits: ['Competitive hourly rate', 'Remote work flexibility', 'Learning opportunities', 'Potential for extension'],
        relatedRoles: ['Data Scientist', 'ML Engineer', 'Analytics Engineer', 'Database Administrator']
    },
}

const defaultJob = {
    title: 'Job Title', company: 'Company Name', location: 'Location', type: 'Job Type', category: 'Category', salary: '$XX,XXX - $XXX,XXX', salaryNote: 'Based on experience', posted: 'Recently',
    description: 'Job description placeholder.',
    responsibilities: ['Responsibility 1', 'Responsibility 2', 'Responsibility 3'],
    requirements: ['Requirement 1', 'Requirement 2', 'Requirement 3'],
    benefits: ['Benefit 1', 'Benefit 2', 'Benefit 3'],
    relatedRoles: ['Related Role 1', 'Related Role 2']
}

export default function JobDetail() {
    const { id } = useParams()
    const job = jobsData[id] || { ...defaultJob, title: `Job #${id}` }

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    return (
        <div className="pt-[132px]">
            {/* Breadcrumb */}
            <section className="bg-gray-50 py-4 border-b">
                <div className="container">
                    <div className="flex items-center gap-2 text-sm">
                        <Link to="/jobs" className="text-primary-500 hover:text-primary-600 flex items-center gap-1">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Jobs
                        </Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-600">{job.category}</span>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-600">{job.title}</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Header */}
                            <div className="mb-8">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-navy-900 mb-2">{job.title}</h1>
                                        <div className="flex flex-wrap items-center gap-4 text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <Building2 className="w-5 h-5" />
                                                {job.company}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-5 h-5" />
                                                {job.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Briefcase className="w-5 h-5" />
                                                {job.type}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-2 rounded-lg border hover:bg-gray-50">
                                            <Heart className="w-5 h-5 text-gray-400" />
                                        </button>
                                        <button className="p-2 rounded-lg border hover:bg-gray-50">
                                            <Share2 className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </div>
                                </div>

                                {/* Salary Banner */}
                                <div className="bg-primary-50 rounded-xl p-6 flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 text-2xl font-bold text-primary-600">
                                            <DollarSign className="w-6 h-6" />
                                            {job.salary}
                                        </div>
                                        <p className="text-primary-600/70 text-sm">{job.salaryNote}</p>
                                    </div>
                                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                                        <Clock className="w-4 h-4" />
                                        Posted {job.posted}
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-8">
                                <h2 className="text-xl font-semibold text-navy-900 mb-4">About This Role</h2>
                                <p className="text-gray-600 mb-6">{job.description}</p>
                            </div>

                            {/* Responsibilities */}
                            <div className="mb-8">
                                <h2 className="text-xl font-semibold text-navy-900 mb-4">Responsibilities</h2>
                                <ul className="space-y-3">
                                    {job.responsibilities.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Requirements */}
                            <div className="mb-8">
                                <h2 className="text-xl font-semibold text-navy-900 mb-4">Requirements</h2>
                                <ul className="space-y-3">
                                    {job.requirements.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Benefits */}
                            <div className="mb-8">
                                <h2 className="text-xl font-semibold text-navy-900 mb-4">Benefits</h2>
                                <ul className="space-y-3">
                                    {job.benefits.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div>
                            <div className="sticky top-40 space-y-6">
                                {/* Apply Card */}
                                <div className="card p-6">
                                    <h3 className="text-lg font-semibold text-navy-900 mb-4">Interested in This Role?</h3>
                                    <div className="space-y-3">
                                        <Link to="/find-jobs/upload-resume" className="btn btn-primary w-full">
                                            Apply Now
                                            <Send className="w-4 h-4" />
                                        </Link>
                                        <p className="text-sm text-gray-500 text-center">
                                            Or call us at <a href="tel:+16812802022" className="text-primary-500">(+1)6812802022</a>
                                        </p>
                                    </div>
                                </div>

                                {/* Hiring Card */}
                                <div className="card p-6 bg-navy-900 text-white">
                                    <h3 className="text-lg font-semibold mb-2">Looking to Hire?</h3>
                                    <p className="text-gray-300 text-sm mb-4">We can help you find {job.title}s quickly.</p>
                                    <Link to="/hire-talent" className="btn bg-white text-navy-900 hover:bg-gray-100 w-full">
                                        Request Talent
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                {/* Related Roles */}
                                <div className="card p-6">
                                    <h3 className="text-lg font-semibold text-navy-900 mb-4">Related Roles</h3>
                                    <div className="space-y-2">
                                        {job.relatedRoles.map((role, index) => (
                                            <Link
                                                key={index}
                                                to={`/job-details/${role.toLowerCase().replace(/\s+/g, '-')}`}
                                                className="block text-primary-500 hover:text-primary-600 text-sm"
                                            >
                                                {role}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

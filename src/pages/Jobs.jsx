import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
    Search, MapPin, Briefcase, DollarSign, Clock, Building2,
    ChevronDown, ArrowRight, Filter, X
} from 'lucide-react'

const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'technology', name: 'Technology' },
    { id: 'finance', name: 'Finance & Accounting' },
    { id: 'marketing', name: 'Marketing & Creative' },
    { id: 'legal', name: 'Legal' },
    { id: 'admin', name: 'Administrative' },
]

const jobTypes = [
    { id: 'all', name: 'All Types' },
    { id: 'permanent', name: 'Permanent' },
    { id: 'contract', name: 'Contract' },
    { id: 'contract-to-hire', name: 'Contract-to-Hire' },
]

const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'remote', name: 'Remote' },
    { id: 'new-york', name: 'New York, NY' },
    { id: 'san-francisco', name: 'San Francisco, CA' },
    { id: 'los-angeles', name: 'Los Angeles, CA' },
    { id: 'chicago', name: 'Chicago, IL' },
    { id: 'austin', name: 'Austin, TX' },
    { id: 'seattle', name: 'Seattle, WA' },
    { id: 'boston', name: 'Boston, MA' },
    { id: 'denver', name: 'Denver, CO' },
]

const sampleJobs = [
    { id: 1, title: 'Software Engineer', company: 'Tech Startup', location: 'San Francisco, CA', type: 'Permanent', category: 'technology', salary: '$109,250 - $175,500', posted: '2 days ago' },
    { id: 2, title: 'Data Engineer', company: 'Fortune 500 Company', location: 'Remote', type: 'Contract', category: 'technology', salary: '$105,000 - $165,000', posted: '1 day ago' },
    { id: 3, title: 'DevOps Engineer', company: 'Financial Services', location: 'New York, NY', type: 'Permanent', category: 'technology', salary: '$115,000 - $180,000', posted: '3 days ago' },
    { id: 4, title: 'Senior Accountant', company: 'Retail Enterprise', location: 'Chicago, IL', type: 'Permanent', category: 'finance', salary: '$75,000 - $95,000', posted: '1 day ago' },
    { id: 5, title: 'Financial Analyst', company: 'Investment Firm', location: 'Boston, MA', type: 'Contract', category: 'finance', salary: '$85,000 - $110,000', posted: '4 days ago' },
    { id: 6, title: 'Marketing Manager', company: 'E-commerce Company', location: 'Los Angeles, CA', type: 'Permanent', category: 'marketing', salary: '$95,000 - $130,000', posted: '2 days ago' },
    { id: 7, title: 'UX Designer', company: 'Design Agency', location: 'Remote', type: 'Contract', category: 'marketing', salary: '$80,000 - $120,000', posted: '1 day ago' },
    { id: 8, title: 'Paralegal', company: 'Law Firm', location: 'New York, NY', type: 'Permanent', category: 'legal', salary: '$55,000 - $75,000', posted: '5 days ago' },
    { id: 9, title: 'Executive Assistant', company: 'Healthcare Company', location: 'Denver, CO', type: 'Permanent', category: 'admin', salary: '$50,000 - $65,000', posted: '3 days ago' },
    { id: 10, title: 'AI/ML Engineer', company: 'AI Startup', location: 'Seattle, WA', type: 'Permanent', category: 'technology', salary: '$140,000 - $200,000', posted: '1 day ago' },
    { id: 11, title: 'Controller', company: 'Manufacturing', location: 'Austin, TX', type: 'Permanent', category: 'finance', salary: '$120,000 - $160,000', posted: '2 days ago' },
    { id: 12, title: 'Graphic Designer', company: 'Creative Studio', location: 'Remote', type: 'Contract', category: 'marketing', salary: '$55,000 - $80,000', posted: '4 days ago' },
]

export default function Jobs() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState(searchParams.get('category') || 'all')
    const [jobType, setJobType] = useState('all')
    const [location, setLocation] = useState('all')
    const [showFilters, setShowFilters] = useState(false)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const filteredJobs = sampleJobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === 'all' || job.category === category
        const matchesType = jobType === 'all' || job.type.toLowerCase().includes(jobType.toLowerCase())
        const matchesLocation = location === 'all' ||
            job.location.toLowerCase().includes(locations.find(l => l.id === location)?.name.toLowerCase() || '')
        return matchesSearch && matchesCategory && matchesType && matchesLocation
    })

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="bg-navy-900 py-16">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Find Your Next Opportunity</h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Search our open positions and take the next step in your career
                        </p>

                        {/* Search Bar */}
                        <div className="bg-white rounded-xl p-2 shadow-lg">
                            <div className="flex flex-col md:flex-row gap-2">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Job title, skills, or keywords"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-primary-500 outline-none"
                                    />
                                </div>
                                <div className="flex-1 relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <select
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-primary-500 outline-none appearance-none bg-white"
                                    >
                                        {locations.map(loc => (
                                            <option key={loc.id} value={loc.id}>{loc.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <button className="btn btn-primary">
                                    Search Jobs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Links */}
            <section className="bg-gray-50 py-4 border-b">
                <div className="container">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <span className="text-sm text-gray-500">Popular:</span>
                        {['Software Engineer', 'Data Engineer', 'Accountant', 'Marketing Manager'].map((term) => (
                            <button
                                key={term}
                                onClick={() => setSearch(term)}
                                className="text-sm text-primary-500 hover:text-primary-600 font-medium"
                            >
                                {term}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className="section">
                <div className="container">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Filters Sidebar */}
                        <div className="lg:w-64 flex-shrink-0">
                            <div className="lg:sticky lg:top-40">
                                <div className="flex items-center justify-between mb-4 lg:mb-6">
                                    <h2 className="font-semibold text-navy-900">Filters</h2>
                                    <button
                                        onClick={() => setShowFilters(!showFilters)}
                                        className="lg:hidden p-2 text-gray-600"
                                    >
                                        {showFilters ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
                                    </button>
                                </div>

                                <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                                    {/* Category Filter */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                        <div className="space-y-2">
                                            {categories.map(cat => (
                                                <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="category"
                                                        value={cat.id}
                                                        checked={category === cat.id}
                                                        onChange={(e) => setCategory(e.target.value)}
                                                        className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                                                    />
                                                    <span className="text-sm text-gray-600">{cat.name}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Job Type Filter */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                                        <div className="space-y-2">
                                            {jobTypes.map(type => (
                                                <label key={type.id} className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="jobType"
                                                        value={type.id}
                                                        checked={jobType === type.id}
                                                        onChange={(e) => setJobType(e.target.value)}
                                                        className="w-4 h-4 text-primary-500 focus:ring-primary-500"
                                                    />
                                                    <span className="text-sm text-gray-600">{type.name}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Clear Filters */}
                                    <button
                                        onClick={() => {
                                            setSearch('')
                                            setCategory('all')
                                            setJobType('all')
                                            setLocation('all')
                                        }}
                                        className="text-sm text-primary-500 hover:text-primary-600 font-medium"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Job Listings */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-gray-600">
                                    <span className="font-semibold text-navy-900">{filteredJobs.length}</span> jobs found
                                </p>
                                <select className="form-input py-2 text-sm w-auto">
                                    <option>Most Recent</option>
                                    <option>Salary: High to Low</option>
                                    <option>Salary: Low to High</option>
                                </select>
                            </div>

                            <div className="space-y-4">
                                {filteredJobs.map(job => (
                                    <Link
                                        key={job.id}
                                        to={`/jobs/${job.id}`}
                                        className="block card p-6 hover:border-primary-200 border border-transparent transition-all"
                                    >
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div>
                                                <h3 className="text-lg font-semibold text-navy-900 mb-1">{job.title}</h3>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                                    <span className="flex items-center gap-1">
                                                        <Building2 className="w-4 h-4" />
                                                        {job.company}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Briefcase className="w-4 h-4" />
                                                        {job.type}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center gap-1 text-primary-500 font-semibold">
                                                    <DollarSign className="w-4 h-4" />
                                                    {job.salary}
                                                </div>
                                                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                                    <Clock className="w-4 h-4" />
                                                    {job.posted}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {filteredJobs.length === 0 && (
                                <div className="text-center py-12">
                                    <p className="text-gray-500 mb-4">No jobs found matching your criteria.</p>
                                    <button
                                        onClick={() => {
                                            setSearch('')
                                            setCategory('all')
                                            setJobType('all')
                                            setLocation('all')
                                        }}
                                        className="btn btn-secondary"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-alt">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card p-8">
                            <h3 className="text-xl font-semibold text-navy-900 mb-4">Can't find what you're looking for?</h3>
                            <p className="text-gray-600 mb-6">Upload your resume and let us match you with the perfect opportunity.</p>
                            <Link to="/find-jobs/upload-resume" className="btn btn-primary">
                                Upload Resume
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="card p-8">
                            <h3 className="text-xl font-semibold text-navy-900 mb-4">Looking to hire?</h3>
                            <p className="text-gray-600 mb-6">We can help you find the right talent for your team quickly.</p>
                            <Link to="/hire-talent" className="btn btn-secondary">
                                Hire Talent
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

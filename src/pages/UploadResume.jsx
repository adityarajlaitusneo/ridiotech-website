import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Upload, ArrowRight, Check, FileText, Shield, Clock,
    Briefcase, Users, Building2, Sparkles
} from 'lucide-react'

const benefits = [
    { icon: Sparkles, title: 'Personalized Matching', description: 'Get matched with opportunities that fit your skills and goals' },
    { icon: Shield, title: 'Privacy Protected', description: 'Your information is secure and only shared with your permission' },
    { icon: Clock, title: 'Quick Process', description: 'Our recruiters review resumes within 24-48 hours' },
    { icon: Users, title: 'Expert Guidance', description: 'Get career advice from experienced recruiters' },
]

const jobTypes = [
    { icon: Briefcase, title: 'Permanent Positions', description: 'Full-time roles with competitive benefits' },
    { icon: Clock, title: 'Contract Roles', description: 'Flexible project-based opportunities' },
    { icon: Building2, title: 'Contract-to-Hire', description: 'Try before you commit to a permanent role' },
]

export default function UploadResume() {
    const [dragActive, setDragActive] = useState(false)
    const [file, setFile] = useState(null)
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        jobType: '', specialty: '', location: ''
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const handleDrag = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true)
        } else if (e.type === 'dragleave') {
            setDragActive(false)
        }
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0])
        }
    }

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setSubmitted(true)
        }, 1500)
    }

    return (
        <div className="pt-[132px]">
            {/* Hero */}
            <section className="relative py-16 bg-navy-900">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Find the Right Job Type for You</h1>
                        <p className="text-xl text-gray-300">
                            Upload your resume and let our recruiters match you with opportunities that fit your skills and career goals.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Form */}
            <section className="section">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Upload Form */}
                        <div className="card p-8">
                            {!submitted ? (
                                <>
                                    <h2 className="text-xl font-semibold text-navy-900 mb-6">Upload Your Resume</h2>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* File Upload */}
                                        <div
                                            onDragEnter={handleDrag}
                                            onDragLeave={handleDrag}
                                            onDragOver={handleDrag}
                                            onDrop={handleDrop}
                                            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                                                } ${file ? 'bg-green-50 border-green-300' : ''}`}
                                        >
                                            {file ? (
                                                <div className="flex items-center justify-center gap-3">
                                                    <FileText className="w-8 h-8 text-green-500" />
                                                    <div className="text-left">
                                                        <p className="font-medium text-navy-900">{file.name}</p>
                                                        <button
                                                            type="button"
                                                            onClick={() => setFile(null)}
                                                            className="text-sm text-primary-500 hover:text-primary-600"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                                    <p className="text-gray-600 mb-2">Drag and drop your resume here, or</p>
                                                    <label className="btn btn-secondary cursor-pointer inline-flex">
                                                        Browse Files
                                                        <input
                                                            type="file"
                                                            accept=".pdf,.doc,.docx"
                                                            onChange={handleFileChange}
                                                            className="hidden"
                                                        />
                                                    </label>
                                                    <p className="text-sm text-gray-500 mt-3">Accepted formats: PDF, DOC, DOCX (max 5MB)</p>
                                                </>
                                            )}
                                        </div>

                                        {/* Personal Info */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">First Name *</label>
                                                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-input" required />
                                            </div>
                                            <div>
                                                <label className="form-label">Last Name *</label>
                                                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-input" required />
                                            </div>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">Email *</label>
                                                <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" required />
                                            </div>
                                            <div>
                                                <label className="form-label">Phone *</label>
                                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" required />
                                            </div>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="form-label">Preferred Job Type</label>
                                                <select name="jobType" value={formData.jobType} onChange={handleChange} className="form-input">
                                                    <option value="">Select type</option>
                                                    <option value="permanent">Permanent</option>
                                                    <option value="contract">Contract</option>
                                                    <option value="contract-to-hire">Contract-to-Hire</option>
                                                    <option value="any">Open to All</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="form-label">Specialty</label>
                                                <select name="specialty" value={formData.specialty} onChange={handleChange} className="form-input">
                                                    <option value="">Select specialty</option>
                                                    <option value="technology">Technology</option>
                                                    <option value="finance">Finance & Accounting</option>
                                                    <option value="marketing">Marketing & Creative</option>
                                                    <option value="legal">Legal</option>
                                                    <option value="admin">Administrative</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label">Preferred Location</label>
                                            <input type="text" name="location" value={formData.location} onChange={handleChange} className="form-input" placeholder="City, State or Remote" />
                                        </div>

                                        <button type="submit" className="btn btn-primary w-full" disabled={loading || !file}>
                                            {loading ? 'Uploading...' : 'Submit Resume'}
                                        </button>
                                        <p className="text-xs text-gray-500 text-center">
                                            By submitting, you agree to our <Link to="/privacy" className="text-primary-500">Privacy Policy</Link>
                                        </p>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-navy-900 mb-2">Resume Uploaded Successfully!</h3>
                                    <p className="text-gray-600 mb-6">Our recruiters will review your resume and reach out within 24-48 hours.</p>
                                    <Link to="/jobs" className="btn btn-primary">
                                        Browse Open Jobs
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Benefits */}
                        <div>
                            <h2 className="text-xl font-semibold text-navy-900 mb-6">Why Upload Your Resume?</h2>
                            <div className="space-y-6 mb-8">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <benefit.icon className="w-6 h-6 text-primary-500" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-navy-900">{benefit.title}</h3>
                                            <p className="text-gray-600 text-sm">{benefit.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-lg font-semibold text-navy-900 mb-4">Find the Right Fit</h3>
                            <div className="space-y-4">
                                {jobTypes.map((type, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                                        <type.icon className="w-6 h-6 text-primary-500" />
                                        <div>
                                            <h4 className="font-medium text-navy-900">{type.title}</h4>
                                            <p className="text-sm text-gray-600">{type.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

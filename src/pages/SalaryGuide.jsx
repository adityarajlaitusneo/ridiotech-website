import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, DollarSign, TrendingUp, Check, BarChart } from 'lucide-react'

const highlights = [
    { value: '4.2%', label: 'Average Salary Increase for 2026' },
    { value: '65%', label: 'Employers Planning to Hire' },
    { value: '#1', label: 'AI/ML Skills in Demand' },
]

const sampleData = [
    { role: 'Software Engineer', low: '$109,250', high: '$175,500' },
    { role: 'Data Engineer', low: '$105,000', high: '$165,000' },
    { role: 'DevOps Engineer', low: '$115,000', high: '$180,000' },
    { role: 'AI/ML Engineer', low: '$140,000', high: '$200,000' },
    { role: 'Controller', low: '$120,000', high: '$160,000' },
    { role: 'Financial Analyst', low: '$85,000', high: '$110,000' },
    { role: 'Marketing Manager', low: '$95,000', high: '$130,000' },
    { role: 'UX Designer', low: '$80,000', high: '$120,000' },
]

export default function SalaryGuide() {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)

    useEffect(() => { window.scrollTo(0, 0) }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20" />
                <div className="container relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Free Download</span>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">2026 Salary Guide</h1>
                            <p className="text-xl text-gray-300 mb-8">Get comprehensive salary benchmarks for technology, finance, marketing, legal, and administrative roles across the United States.</p>
                            <div className="grid grid-cols-3 gap-4">
                                {highlights.map((item, index) => (
                                    <div key={index} className="bg-navy-800/50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-white">{item.value}</div>
                                        <div className="text-xs text-gray-400">{item.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="card p-8">
                            {!submitted ? (
                                <>
                                    <h2 className="text-xl font-semibold text-navy-900 mb-4">Download the Full Guide</h2>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder="Enter your email" required />
                                        <button type="submit" className="btn btn-primary w-full">
                                            Download Now <Download className="w-4 h-4" />
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <Check className="w-12 h-12 text-green-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-navy-900 mb-2">Check Your Email!</h3>
                                    <p className="text-gray-600">The salary guide has been sent to your inbox.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center mb-12">
                        <span className="section-tag">Sample Data</span>
                        <h2 className="section-title">Salary Ranges by Role</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-4 px-4 font-semibold text-navy-900">Role</th>
                                    <th className="text-right py-4 px-4 font-semibold text-navy-900">25th Percentile</th>
                                    <th className="text-right py-4 px-4 font-semibold text-navy-900">75th Percentile</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sampleData.map((row, index) => (
                                    <tr key={index} className="border-b hover:bg-gray-50">
                                        <td className="py-4 px-4 font-medium text-navy-900">{row.role}</td>
                                        <td className="py-4 px-4 text-right text-gray-600">{row.low}</td>
                                        <td className="py-4 px-4 text-right text-primary-500 font-semibold">{row.high}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-center text-gray-500 mt-6 text-sm">*Full guide contains 200+ roles with geographic adjustments</p>
                </div>
            </section>
        </div>
    )
}

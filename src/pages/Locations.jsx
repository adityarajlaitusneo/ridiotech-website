import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Search, ArrowRight } from 'lucide-react'

const offices = [
    { city: 'New York', state: 'NY', address: '350 Fifth Avenue, Suite 3500', phone: '(212) 555-0100', region: 'Northeast' },
    { city: 'San Francisco', state: 'CA', address: '555 California Street, Suite 3000', phone: '(415) 555-0100', region: 'West' },
    { city: 'Los Angeles', state: 'CA', address: '633 W 5th Street, Suite 2800', phone: '(213) 555-0100', region: 'West' },
    { city: 'Chicago', state: 'IL', address: '233 S Wacker Drive, Suite 8000', phone: '(312) 555-0100', region: 'Midwest' },
    { city: 'Houston', state: 'TX', address: '800 Town & Country Blvd, Suite 500', phone: '(713) 555-0100', region: 'South' },
    { city: 'Boston', state: 'MA', address: '100 Summer Street, Suite 2000', phone: '(617) 555-0100', region: 'Northeast' },
    { city: 'Seattle', state: 'WA', address: '1201 Third Avenue, Suite 2800', phone: '(206) 555-0100', region: 'West' },
    { city: 'Austin', state: 'TX', address: '300 West 6th Street, Suite 1500', phone: '(512) 555-0100', region: 'South' },
    { city: 'Denver', state: 'CO', address: '1700 Lincoln Street, Suite 2000', phone: '(303) 555-0100', region: 'West' },
    { city: 'Atlanta', state: 'GA', address: '191 Peachtree Street NE, Suite 3000', phone: '(404) 555-0100', region: 'South' },
    { city: 'Miami', state: 'FL', address: '200 S Biscayne Blvd, Suite 2900', phone: '(305) 555-0100', region: 'South' },
    { city: 'Philadelphia', state: 'PA', address: '1500 Market Street, Suite 1200', phone: '(215) 555-0100', region: 'Northeast' },
]

const regions = ['All', 'Northeast', 'South', 'Midwest', 'West']

export default function Locations() {
    const [search, setSearch] = useState('')
    const [region, setRegion] = useState('All')

    useEffect(() => { window.scrollTo(0, 0) }, [])

    const filtered = offices.filter(office => {
        const matchesSearch = office.city.toLowerCase().includes(search.toLowerCase()) || office.state.toLowerCase().includes(search.toLowerCase())
        const matchesRegion = region === 'All' || office.region === region
        return matchesSearch && matchesRegion
    })

    return (
        <div className="pt-[132px]">
            <section className="relative py-20 bg-navy-900">
                <div className="container relative text-center max-w-3xl mx-auto">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Locations</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Find an Office Near You</h1>
                    <p className="text-xl text-gray-300 mb-8">We have offices across the United States, ready to serve your staffing and consulting needs.</p>
                    <div className="bg-white rounded-xl p-2 max-w-lg mx-auto">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by city or state" className="w-full pl-12 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-primary-500 outline-none" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-4 border-b">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-2">
                        {regions.map(r => (
                            <button key={r} onClick={() => setRegion(r)} className={`px-4 py-2 rounded-lg text-sm font-medium ${region === r ? 'bg-primary-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
                                {r}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <p className="text-center text-gray-600 mb-8">{filtered.length} locations found</p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((office, index) => (
                            <div key={index} className="card p-6">
                                <h3 className="text-lg font-semibold text-navy-900 mb-3">{office.city}, {office.state}</h3>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary-500 mt-0.5" /><span>{office.address}</span></div>
                                    <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary-500" /><a href={`tel:${office.phone}`} className="hover:text-primary-500">{office.phone}</a></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container text-center">
                    <h2 className="section-title">Ready to Connect?</h2>
                    <p className="section-subtitle mx-auto mb-8">Contact us today to discuss your hiring or career needs.</p>
                    <Link to="/contact" className="btn btn-primary btn-lg">Get in Touch <ArrowRight className="w-5 h-5" /></Link>
                </div>
            </section>
        </div>
    )
}

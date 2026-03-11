import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

// Main Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Industries from './pages/Industries'
import WhyRidioTech from './pages/WhyRidioTech'
import CaseStudies from './pages/CaseStudies'
import Contact from './pages/Contact'

// Find Jobs
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import UploadResume from './pages/UploadResume'

// Hire Talent
import HireTalent from './pages/HireTalent'
import ContractTalent from './pages/ContractTalent'
import PermanentTalent from './pages/PermanentTalent'
import ExecutiveSearch from './pages/ExecutiveSearch'
import RemoteTalent from './pages/RemoteTalent'

// Practice Areas
import Technology from './pages/Technology'
import AccountingFinance from './pages/AccountingFinance'
import MarketingCreative from './pages/MarketingCreative'
import Legal from './pages/Legal'
import Administrative from './pages/Administrative'

// Tech Consulting / Solutions
import Consulting from './pages/Consulting'
import WebDevelopment from './pages/WebDevelopment'
import Ecommerce from './pages/Ecommerce'
import MobileApps from './pages/MobileApps'
import CloudSolutions from './pages/CloudSolutions'
import AIML from './pages/AIML'
import Portfolio from './pages/Portfolio'

// Blog
import Blog from './pages/Blog'

// Other
import Locations from './pages/Locations'

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <Routes>
                    {/* Main Pages */}
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/industries" element={<Industries />} />
                    <Route path="/why-ridiotech" element={<WhyRidioTech />} />
                    <Route path="/case-studies" element={<CaseStudies />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* Find Jobs */}
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/jobs/:id" element={<JobDetail />} />
                    <Route path="/find-jobs/upload-resume" element={<UploadResume />} />
                    <Route path="/find-jobs/partner" element={<About />} />

                    {/* Hire Talent */}
                    <Route path="/hire-talent" element={<HireTalent />} />
                    <Route path="/hire-talent/contract" element={<ContractTalent />} />
                    <Route path="/hire-talent/permanent" element={<PermanentTalent />} />
                    <Route path="/hire-talent/executive-search" element={<ExecutiveSearch />} />
                    <Route path="/hire-talent/remote" element={<RemoteTalent />} />
                    <Route path="/hire-talent/partner" element={<About />} />

                    {/* Practice Areas */}
                    <Route path="/technology" element={<Technology />} />
                    <Route path="/tech-it" element={<Technology />} />
                    <Route path="/accounting-finance" element={<AccountingFinance />} />
                    <Route path="/marketing-creative" element={<MarketingCreative />} />
                    <Route path="/legal" element={<Legal />} />
                    <Route path="/administrative" element={<Administrative />} />

                    {/* Tech Consulting / Solutions */}
                    <Route path="/consulting" element={<Consulting />} />
                    <Route path="/consulting/web-development" element={<WebDevelopment />} />
                    <Route path="/consulting/ecommerce" element={<Ecommerce />} />
                    <Route path="/consulting/mobile-apps" element={<MobileApps />} />
                    <Route path="/consulting/custom-software" element={<WebDevelopment />} />
                    <Route path="/consulting/cloud" element={<CloudSolutions />} />
                    <Route path="/consulting/devops" element={<CloudSolutions />} />
                    <Route path="/consulting/cybersecurity" element={<CloudSolutions />} />
                    <Route path="/consulting/ai-ml" element={<AIML />} />
                    <Route path="/consulting/data-engineering" element={<AIML />} />
                    <Route path="/portfolio" element={<Portfolio />} />

                    {/* Blog */}
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:id" element={<Blog />} />

                    {/* Job Details by role */}
                    <Route path="/job-details/:role" element={<JobDetail />} />

                    {/* Other */}
                    <Route path="/locations" element={<Locations />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App

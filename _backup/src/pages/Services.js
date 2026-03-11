import { useState } from 'react';
import './Services.css';
import { 
  CloudIcon, RocketIcon, BriefcaseIcon, PaletteIcon, WrenchIcon,
  UsersIcon, ZapIcon, TargetIcon, SparklesIcon, RefreshIcon,
  SearchIcon, SettingsIcon, CheckCircleIcon, ArrowRightIcon,
  DatabaseIcon, CodeIcon, ShieldIcon, ChartIcon, ServerIcon,
  GlobeIcon, LayersIcon, CpuIcon
} from '../components/Icons';

function Services({ setCurrentPage }) {
  const [activeCategory, setActiveCategory] = useState('technology');

  const technologyServices = [
    {
      icon: <CloudIcon />,
      title: 'Cloud Architecture',
      description: 'Enterprise-grade cloud infrastructure with multi-cloud strategy',
      items: ['AWS, Azure, GCP expertise', 'Cloud migration & optimization', 'Infrastructure as Code', 'Cost optimization & FinOps'],
      tag: 'Infrastructure'
    },
    {
      icon: <RocketIcon />,
      title: 'Digital Transformation',
      description: 'Modernize legacy systems and accelerate innovation',
      items: ['Legacy modernization', 'API-first architecture', 'Microservices design', 'DevOps implementation'],
      tag: 'Innovation'
    },
    {
      icon: <BriefcaseIcon />,
      title: 'Strategic Consulting',
      description: 'Align technology investments with business objectives',
      items: ['Digital roadmap', 'Technology assessment', 'ROI optimization', 'Vendor evaluation'],
      tag: 'Strategy'
    },
    {
      icon: <PaletteIcon />,
      title: 'Product Design',
      description: 'Create exceptional digital experiences that convert',
      items: ['User research & testing', 'UI/UX design', 'Design systems', 'Rapid prototyping'],
      tag: 'Design'
    },
    {
      icon: <ShieldIcon />,
      title: 'Security & Compliance',
      description: 'Protect your data and meet regulatory requirements',
      items: ['Security architecture', 'HIPAA, SOC 2, GDPR', 'Penetration testing', 'Risk management'],
      tag: 'Security'
    }
  ];

  const talentServices = [
    {
      icon: <UsersIcon />,
      title: 'Elite IT Staffing',
      description: 'Access top 3% technology professionals worldwide',
      items: ['Full-time placement', 'Contract staffing', 'Contract-to-hire', 'Executive search'],
      tag: 'Recruitment'
    },
    {
      icon: <ZapIcon />,
      title: 'Augmented Teams',
      description: 'Scale your team with specialized talent on demand',
      items: ['Project-based teams', 'Dedicated resources', 'Rapid scaling', 'Skill augmentation'],
      tag: 'Teams'
    },
    {
      icon: <TargetIcon />,
      title: 'Talent Strategy',
      description: 'Build your ideal technology organization',
      items: ['Hiring assessment', 'Culture fit evaluation', 'Talent planning', 'Compensation analysis'],
      tag: 'Strategy'
    },
    {
      icon: <SparklesIcon />,
      title: 'Diversity & Inclusion',
      description: 'Build balanced, innovative teams',
      items: ['Diverse sourcing', 'Inclusive practices', 'Bias reduction', 'D&I consulting'],
      tag: 'D&I'
    },
    {
      icon: <RefreshIcon />,
      title: 'Flexible Engagement',
      description: 'Engagement models that fit your needs',
      items: ['Scalable solutions', 'Custom arrangements', 'Pay-as-you-grow', 'Hybrid models'],
      tag: 'Flexible'
    }
  ];

  const services = activeCategory === 'technology' ? technologyServices : talentServices;

  const capabilities = [
    { icon: <CodeIcon />, title: 'Full-Stack Development', count: '80+' },
    { icon: <CloudIcon />, title: 'Cloud Architecture', count: '150+' },
    { icon: <DatabaseIcon />, title: 'Data Engineering', count: '60+' },
    { icon: <CpuIcon />, title: 'AI/ML Solutions', count: '45+' },
    { icon: <ShieldIcon />, title: 'Cybersecurity', count: '40+' },
    { icon: <ServerIcon />, title: 'DevOps & SRE', count: '70+' }
  ];

  const process = [
    { num: '01', icon: <SearchIcon />, title: 'Discovery', description: 'Understand your needs and goals' },
    { num: '02', icon: <PaletteIcon />, title: 'Planning', description: 'Design tailored solutions' },
    { num: '03', icon: <SettingsIcon />, title: 'Execution', description: 'Implement with best practices' },
    { num: '04', icon: <RocketIcon />, title: 'Delivery', description: 'Launch and optimize' }
  ];

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-orb page-hero-orb-1"></div>
          <div className="page-hero-orb page-hero-orb-2"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">Our Solutions</span>
            <h1 className="page-title">Services & Solutions</h1>
            <p className="page-subtitle">
              Comprehensive technology and talent solutions to accelerate your digital transformation
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Bar */}
      <section className="capabilities-bar">
        <div className="container">
          <div className="capabilities-grid">
            {capabilities.map((cap, index) => (
              <div key={index} className="capability-item">
                <div className="capability-icon">{cap.icon}</div>
                <div className="capability-content">
                  <span className="capability-count">{cap.count}</span>
                  <span className="capability-title">{cap.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-content">
        <div className="container">
          <div className="service-categories">
            <button 
              className={`category-btn ${activeCategory === 'technology' ? 'active' : ''}`}
              onClick={() => setActiveCategory('technology')}
            >
              <SettingsIcon />
              <span>Technology Services</span>
            </button>
            <button 
              className={`category-btn ${activeCategory === 'talent' ? 'active' : ''}`}
              onClick={() => setActiveCategory('talent')}
            >
              <UsersIcon />
              <span>Talent Solutions</span>
            </button>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-detail-card">
                <div className="service-card-header">
                  <div className="service-icon-large">{service.icon}</div>
                  <span className="service-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul className="service-items">
                  {service.items.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircleIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="service-cta" onClick={() => setCurrentPage && setCurrentPage('contact')}>
                  Learn More <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Methodology</span>
            <h2 className="section-title">Our Delivery Process</h2>
            <p className="section-subtitle">A proven methodology for successful delivery</p>
          </div>
          <div className="process-grid">
            {process.map((step, index) => (
              <div key={index} className="process-card">
                <div className="process-number">{step.num}</div>
                <div className="process-icon">{step.icon}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
}

export default Services;

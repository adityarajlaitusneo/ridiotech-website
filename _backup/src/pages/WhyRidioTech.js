import './WhyRidioTech.css';
import { 
  TargetIcon, WrenchIcon, ChartIcon, StarIcon,
  SearchIcon, PaletteIcon, SettingsIcon, RocketIcon,
  LockIcon, ShieldIcon, CheckCircleIcon, GlobeIcon,
  UsersIcon, CloudIcon, ZapIcon, HandshakeIcon
} from '../components/Icons';

function WhyRidioTech() {
  const reasons = [
    {
      icon: <TargetIcon />,
      title: 'Deep Understanding',
      subtitle: 'Not Just Matching Resumes',
      description: 'We invest time to understand your business goals, culture, and long-term vision. Our solutions are tailored to your unique needs.',
      features: ['Business-first approach', 'Culture alignment', 'Strategic partnership', 'Long-term thinking'],
      stat: { value: '98%', label: 'Client Retention' }
    },
    {
      icon: <WrenchIcon />,
      title: 'Full-Stack Capability',
      subtitle: 'End-to-End Solutions',
      description: 'From initial consulting through ongoing support, we provide complete solutions. No need to juggle multiple vendors.',
      features: ['Complete service spectrum', 'Single point of contact', 'Integrated solutions', 'Seamless delivery'],
      stat: { value: '500+', label: 'Projects Delivered' }
    },
    {
      icon: <ChartIcon />,
      title: 'Scalable Solutions',
      subtitle: 'Grow With Confidence',
      description: 'Whether you\'re a startup or enterprise, our solutions grow with you. We adapt to your changing needs.',
      features: ['Startup to enterprise', 'Flexible contracts', 'Rapid scaling', 'Adaptive approach'],
      stat: { value: '150+', label: 'Happy Clients' }
    },
    {
      icon: <StarIcon />,
      title: 'Quality & Integrity',
      subtitle: 'Long-Term Relationships',
      description: 'We prioritize quality over quantity and build relationships based on trust. Your success is our success.',
      features: ['Quality-first mindset', 'Transparent communication', 'Ethical practices', 'Partnership focus'],
      stat: { value: '10+', label: 'Years Experience' }
    }
  ];

  const methodology = [
    { step: '01', icon: <SearchIcon />, title: 'Consult', description: 'Discovery and assessment of your needs and current state' },
    { step: '02', icon: <PaletteIcon />, title: 'Design', description: 'Tailored solution architecture for your objectives' },
    { step: '03', icon: <SettingsIcon />, title: 'Implement', description: 'Agile execution with quality focus and transparency' },
    { step: '04', icon: <RocketIcon />, title: 'Support', description: 'Ongoing optimization and continuous improvement' }
  ];

  const security = [
    { icon: <LockIcon />, title: 'Data Security', description: 'Enterprise-grade encryption and protocols' },
    { icon: <ShieldIcon />, title: 'Compliance', description: 'HIPAA, SOC 2, GDPR compliant' },
    { icon: <CheckCircleIcon />, title: 'Risk Management', description: 'Proactive threat detection' },
    { icon: <GlobeIcon />, title: 'US-Based', description: 'Data sovereignty guaranteed' }
  ];

  const differentiators = [
    { icon: <UsersIcon />, title: '200+ Experts', description: 'Vetted technology professionals' },
    { icon: <CloudIcon />, title: 'Multi-Cloud', description: 'AWS, Azure, GCP certified' },
    { icon: <ZapIcon />, title: 'Fast Delivery', description: 'Agile methodology' },
    { icon: <HandshakeIcon />, title: 'Partnership', description: 'Long-term relationships' }
  ];

  return (
    <div className="why-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-glow"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">Our Difference</span>
            <h1 className="page-title">Why RidioTech?</h1>
            <p className="page-subtitle">
              We're not just another consulting firm—we're your strategic partner
            </p>
          </div>
        </div>
      </section>

      {/* Differentiators Bar */}
      <section className="differentiators-bar">
        <div className="container">
          <div className="differentiators-grid">
            {differentiators.map((item, index) => (
              <div key={index} className="differentiator-item">
                <div className="differentiator-icon">{item.icon}</div>
                <div className="differentiator-content">
                  <span className="differentiator-title">{item.title}</span>
                  <span className="differentiator-desc">{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section reasons-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">What Sets Us Apart</h2>
          </div>
          
          {reasons.map((reason, index) => (
            <div key={index} className={`reason-block ${index % 2 === 1 ? 'reverse' : ''}`}>
              <div className="reason-content">
                <div className="reason-icon">{reason.icon}</div>
                <span className="reason-subtitle">{reason.subtitle}</span>
                <h2>{reason.title}</h2>
                <p className="reason-description">{reason.description}</p>
                <ul className="reason-features">
                  {reason.features.map((feature, idx) => (
                    <li key={idx}><CheckCircleIcon /><span>{feature}</span></li>
                  ))}
                </ul>
              </div>
              <div className="reason-visual">
                <div className="reason-stat-card">
                  <span className="reason-stat-value">{reason.stat.value}</span>
                  <span className="reason-stat-label">{reason.stat.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section methodology-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">How We Work</span>
            <h2 className="section-title">Our Methodology</h2>
            <p className="section-subtitle">A proven approach for consistent results</p>
          </div>
          <div className="methodology-grid">
            {methodology.map((item, index) => (
              <div key={index} className="methodology-card">
                <div className="method-number">{item.step}</div>
                <div className="method-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section security-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Trust & Security</span>
            <h2 className="section-title">Security & Compliance</h2>
            <p className="section-subtitle">Enterprise-grade protection for your data</p>
          </div>
          <div className="security-grid">
            {security.map((item, index) => (
              <div key={index} className="security-card">
                <div className="security-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default WhyRidioTech;

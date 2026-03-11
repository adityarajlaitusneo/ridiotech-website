import './Industries.css';
import { 
  ShoppingCartIcon, DollarIcon, HeartPulseIcon, ServerIcon, FactoryIcon,
  CloudIcon, ShieldIcon, ChartIcon, BotIcon, CheckCircleIcon, ArrowRightIcon,
  CodeIcon, DatabaseIcon, GlobeIcon, ZapIcon
} from '../components/Icons';

function Industries() {
  const industries = [
    {
      icon: <ShoppingCartIcon />,
      name: 'E-commerce & Retail',
      description: 'Digital commerce solutions for modern retail',
      challenges: ['Omnichannel integration', 'Inventory management', 'Customer personalization', 'Peak season scaling'],
      solutions: ['Cloud-native platforms', 'Real-time analytics', 'AI recommendations', 'Scalable infrastructure'],
      projects: '50+',
      color: 'blue'
    },
    {
      icon: <DollarIcon />,
      name: 'Finance & FinTech',
      description: 'Secure, compliant financial technology',
      challenges: ['Regulatory compliance', 'Security requirements', 'Legacy modernization', 'Real-time processing'],
      solutions: ['Secure cloud migration', 'Compliance automation', 'API integration', 'Blockchain solutions'],
      projects: '40+',
      color: 'green'
    },
    {
      icon: <HeartPulseIcon />,
      name: 'Healthcare & Life Sciences',
      description: 'HIPAA-compliant healthcare solutions',
      challenges: ['HIPAA compliance', 'Data interoperability', 'Patient experience', 'Research data'],
      solutions: ['HIPAA platforms', 'EHR integration', 'Telemedicine', 'Data analytics'],
      projects: '35+',
      color: 'red'
    },
    {
      icon: <ServerIcon />,
      name: 'Technology & SaaS',
      description: 'Scalable software solutions',
      challenges: ['Rapid scaling', 'DevOps maturity', 'Multi-tenancy', 'Performance'],
      solutions: ['Cloud-native architecture', 'CI/CD pipelines', 'Microservices', 'Performance tuning'],
      projects: '60+',
      color: 'purple'
    },
    {
      icon: <FactoryIcon />,
      name: 'Manufacturing',
      description: 'Industry 4.0 digital transformation',
      challenges: ['IoT integration', 'Supply chain visibility', 'Predictive maintenance', 'Automation'],
      solutions: ['IoT platforms', 'Real-time monitoring', 'AI/ML analytics', 'Automation systems'],
      projects: '30+',
      color: 'orange'
    }
  ];

  const expertise = [
    { icon: <CloudIcon />, title: 'Cloud Transformation', description: 'Multi-cloud strategy and migration', count: '100+' },
    { icon: <ShieldIcon />, title: 'Security & Compliance', description: 'Industry-specific regulations', count: '50+' },
    { icon: <ChartIcon />, title: 'Data & Analytics', description: 'Actionable business insights', count: '80+' },
    { icon: <BotIcon />, title: 'AI & Automation', description: 'Intelligent process automation', count: '40+' }
  ];

  const technologies = [
    { icon: <CloudIcon />, name: 'AWS' },
    { icon: <ServerIcon />, name: 'Azure' },
    { icon: <DatabaseIcon />, name: 'GCP' },
    { icon: <CodeIcon />, name: 'Kubernetes' },
    { icon: <ZapIcon />, name: 'Terraform' },
    { icon: <GlobeIcon />, name: 'Docker' }
  ];

  return (
    <div className="industries-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-glow"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">Sectors</span>
            <h1 className="page-title">Industries We Serve</h1>
            <p className="page-subtitle">
              Deep expertise across diverse sectors with specialized solutions
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack Bar */}
      <section className="tech-bar">
        <div className="container">
          <div className="tech-bar-content">
            <span className="tech-bar-label">Technologies We Use</span>
            <div className="tech-bar-logos">
              {technologies.map((tech, index) => (
                <div key={index} className="tech-bar-item">
                  {tech.icon}
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section industries-content">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Focus</span>
            <h2 className="section-title">Industry Expertise</h2>
          </div>
          
          {industries.map((industry, index) => (
            <div key={index} className={`industry-detail industry-${industry.color}`}>
              <div className="industry-header">
                <div className="industry-icon-large">{industry.icon}</div>
                <div className="industry-meta">
                  <h2>{industry.name}</h2>
                  <p>{industry.description}</p>
                  <span className="industry-projects">{industry.projects} Projects Delivered</span>
                </div>
              </div>
              <div className="industry-body">
                <div className="industry-column">
                  <h3>Key Challenges</h3>
                  <ul>
                    {industry.challenges.map((challenge, idx) => (
                      <li key={idx}><span className="bullet"></span><span>{challenge}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="industry-column">
                  <h3>Our Solutions</h3>
                  <ul>
                    {industry.solutions.map((solution, idx) => (
                      <li key={idx}><CheckCircleIcon /><span>{solution}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section expertise-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Capabilities</span>
            <h2 className="section-title">Cross-Industry Expertise</h2>
            <p className="section-subtitle">Core capabilities that benefit all industries</p>
          </div>
          <div className="expertise-grid">
            {expertise.map((item, index) => (
              <div key={index} className="expertise-card">
                <div className="expertise-icon">{item.icon}</div>
                <div className="expertise-count">{item.count}</div>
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

export default Industries;

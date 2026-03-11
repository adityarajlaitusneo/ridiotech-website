import './About.css';
import { 
  HandshakeIcon, LightbulbIcon, HeartIcon, ScaleIcon, 
  SearchIcon, PaletteIcon, SettingsIcon, WrenchIcon,
  CheckCircleIcon, UsersIcon, GlobeIcon, ShieldIcon,
  StarIcon, TargetIcon, RocketIcon, ChartIcon
} from '../components/Icons';

function About() {
  const values = [
    {
      icon: <HandshakeIcon />,
      title: 'Partnership First',
      description: 'We invest time to understand your goals, challenges, and culture. Your success drives every decision we make.',
      color: 'blue'
    },
    {
      icon: <LightbulbIcon />,
      title: 'Innovation Excellence',
      description: 'Deep technical expertise combined with creative problem-solving delivers breakthrough solutions.',
      color: 'indigo'
    },
    {
      icon: <HeartIcon />,
      title: 'People-Centric',
      description: 'Respect, growth, and inclusion are at our core. We invest in people for long-term success.',
      color: 'violet'
    },
    {
      icon: <ScaleIcon />,
      title: 'Integrity Always',
      description: 'Ethical standards and positive impact guide everything we do. Trust through transparency.',
      color: 'cyan'
    }
  ];

  const approach = [
    { step: '01', icon: <SearchIcon />, title: 'Discover', description: 'Deep assessment of your needs, goals, and current landscape' },
    { step: '02', icon: <PaletteIcon />, title: 'Design', description: 'Tailored solution architecture aligned with your objectives' },
    { step: '03', icon: <SettingsIcon />, title: 'Deliver', description: 'Agile execution with continuous quality assurance' },
    { step: '04', icon: <WrenchIcon />, title: 'Optimize', description: 'Ongoing improvement and proactive support' }
  ];

  const stats = [
    { number: '12+', label: 'Years of Excellence', icon: <StarIcon /> },
    { number: '200+', label: 'Global Clients', icon: <UsersIcon /> },
    { number: '750+', label: 'Projects Delivered', icon: <RocketIcon /> },
    { number: '99%', label: 'Client Satisfaction', icon: <ChartIcon /> }
  ];

  const team = [
    { role: 'Leadership', count: '20+', description: 'Senior executives with Fortune 500 and Big Tech experience' },
    { role: 'Engineers', count: '150+', description: 'Full-stack, cloud, AI/ML, and DevOps specialists' },
    { role: 'Consultants', count: '75+', description: 'Strategy and digital transformation experts' },
    { role: 'Designers', count: '35+', description: 'UX/UI and product design professionals' }
  ];

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-orb page-hero-orb-1"></div>
          <div className="page-hero-orb page-hero-orb-2"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">About Us</span>
            <h1 className="page-title">Who We Are</h1>
            <p className="page-subtitle">
              A US-based technology partner committed to empowering global businesses through innovation, expertise, and unwavering integrity
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-bar-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stats-bar-item">
                <div className="stats-bar-icon">{stat.icon}</div>
                <div className="stats-bar-content">
                  <span className="stats-bar-number">{stat.number}</span>
                  <span className="stats-bar-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-story">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-tag">Our Story</span>
              <h2>About <span className="text-accent">RidioTech</span></h2>
              <p>
                RidioTech is a premier US-based technology consulting and IT staffing company dedicated to helping enterprises navigate the complexities of digital transformation in an ever-evolving technological landscape.
              </p>
              <p>
                Our team of seasoned professionals brings decades of combined experience across diverse industries and cutting-edge technologies. We don't just deliver projects—we build lasting partnerships that drive sustainable growth and competitive advantage.
              </p>
              <p>
                Headquartered in the United States and serving clients worldwide, we understand the unique challenges and opportunities in the global market. Our commitment to excellence has made us a trusted partner for Fortune 500 companies and innovative startups alike.
              </p>
              <div className="about-highlights">
                <div className="highlight-item">
                  <GlobeIcon />
                  <span>Global Delivery</span>
                </div>
                <div className="highlight-item">
                  <ShieldIcon />
                  <span>Enterprise Security</span>
                </div>
                <div className="highlight-item">
                  <TargetIcon />
                  <span>Results-Driven</span>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="about-visual-card">
                <div className="visual-stat">
                  <span className="visual-stat-number">12+</span>
                  <span className="visual-stat-label">Years of Excellence</span>
                </div>
              </div>
              <div className="about-float-cards">
                <div className="about-float-card float-card-1">
                  <LightbulbIcon />
                  <span>Innovation First</span>
                </div>
                <div className="about-float-card float-card-2">
                  <HandshakeIcon />
                  <span>True Partnership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Team</span>
            <h2 className="section-title">World-Class Talent</h2>
            <p className="section-subtitle">A diverse team of specialists ready to tackle your most complex challenges</p>
          </div>
          <div className="team-grid">
            {team.map((item, index) => (
              <div key={index} className="team-card">
                <div className="team-count">{item.count}</div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
            <p className="section-subtitle">The principles that guide our work and relationships</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className={`value-card value-card-${value.color}`}>
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section promise-section">
        <div className="container">
          <div className="promise-content">
            <div className="promise-text">
              <span className="section-tag">Our Commitment</span>
              <h2>Our <span className="text-accent">Promise</span></h2>
              <p className="promise-description">
                We promise to deliver outcomes, not just services. Every engagement is driven by measurable results, transparent communication, and a relentless focus on your success.
              </p>
              <div className="promise-features">
                <div className="promise-item"><CheckCircleIcon /><span>Measurable Results</span></div>
                <div className="promise-item"><CheckCircleIcon /><span>Transparent Communication</span></div>
                <div className="promise-item"><CheckCircleIcon /><span>Long-Term Partnership</span></div>
                <div className="promise-item"><CheckCircleIcon /><span>Quality Guarantee</span></div>
              </div>
            </div>
            <div className="promise-visual">
              <div className="promise-card">
                <div className="promise-stat">100%</div>
                <div className="promise-label">Commitment to Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Methodology</span>
            <h2 className="section-title">Our Approach</h2>
            <p className="section-subtitle">A proven methodology that delivers consistent results</p>
          </div>
          <div className="approach-grid">
            {approach.map((item, index) => (
              <div key={index} className="approach-card">
                <div className="approach-number">{item.step}</div>
                <div className="approach-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

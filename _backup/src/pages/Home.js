import { useState, useEffect } from 'react';
import './Home.css';
import { 
  CloudIcon, RocketIcon, BriefcaseIcon, PaletteIcon, UsersIcon, ZapIcon,
  TargetIcon, StarIcon, HandshakeIcon, CheckCircleIcon, ArrowRightIcon,
  ShoppingCartIcon, DollarIcon, HeartPulseIcon, FactoryIcon, ServerIcon,
  ShieldIcon, GlobeIcon, ChartIcon, LightbulbIcon, RefreshIcon, SparklesIcon
} from '../components/Icons';
import TechCarousel from '../components/TechCarousel';

function Home({ setCurrentPage }) {
  const [counters, setCounters] = useState({ clients: 0, projects: 0, experts: 0, satisfaction: 0 });
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible['stats-section']) {
      const targets = { clients: 200, projects: 750, experts: 300, satisfaction: 99 };
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;

      const timer = setInterval(() => {
        setCounters(prev => ({
          clients: Math.min(prev.clients + Math.ceil(targets.clients / steps), targets.clients),
          projects: Math.min(prev.projects + Math.ceil(targets.projects / steps), targets.projects),
          experts: Math.min(prev.experts + Math.ceil(targets.experts / steps), targets.experts),
          satisfaction: Math.min(prev.satisfaction + Math.ceil(targets.satisfaction / steps), targets.satisfaction)
        }));
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const services = [
    { icon: <CloudIcon />, title: 'Cloud Architecture', description: 'Enterprise-grade cloud infrastructure with multi-cloud strategy and seamless migration', tag: 'Infrastructure' },
    { icon: <RocketIcon />, title: 'Digital Transformation', description: 'Modernize legacy systems and accelerate innovation with cutting-edge technologies', tag: 'Innovation' },
    { icon: <BriefcaseIcon />, title: 'Strategic Consulting', description: 'Align technology investments with business objectives for maximum ROI', tag: 'Strategy' },
    { icon: <PaletteIcon />, title: 'Product Design', description: 'Create exceptional user experiences that drive engagement and conversion', tag: 'Design' },
    { icon: <UsersIcon />, title: 'Elite IT Staffing', description: 'Access world-class technology professionals vetted for excellence', tag: 'Talent' },
    { icon: <ZapIcon />, title: 'DevOps Excellence', description: 'Streamline CI/CD pipelines and achieve deployment velocity at scale', tag: 'Operations' }
  ];

  const features = [
    { icon: <ShieldIcon />, title: 'Enterprise Security', description: 'SOC 2 Type II, HIPAA, GDPR, and ISO 27001 compliant' },
    { icon: <GlobeIcon />, title: 'Global Delivery', description: '24/7 support with teams across multiple time zones' },
    { icon: <RefreshIcon />, title: 'Agile at Scale', description: 'SAFe and Scrum methodologies for enterprise agility' },
    { icon: <SparklesIcon />, title: 'AI-First Approach', description: 'Leverage GenAI, ML, and intelligent automation' }
  ];

  const industries = [
    { icon: <ShoppingCartIcon />, name: 'Retail & E-commerce', projects: '80+' },
    { icon: <DollarIcon />, name: 'Financial Services', projects: '65+' },
    { icon: <HeartPulseIcon />, name: 'Healthcare & Life Sciences', projects: '55+' },
    { icon: <FactoryIcon />, name: 'Manufacturing & IoT', projects: '45+' },
    { icon: <ServerIcon />, name: 'Technology & SaaS', projects: '90+' }
  ];

  const process = [
    { num: '01', title: 'Discovery', description: 'Deep dive into your business landscape and objectives', icon: <TargetIcon /> },
    { num: '02', title: 'Strategy', description: 'Craft a tailored roadmap with clear milestones', icon: <LightbulbIcon /> },
    { num: '03', title: 'Execution', description: 'Agile delivery with continuous integration', icon: <RocketIcon /> },
    { num: '04', title: 'Optimization', description: 'Continuous improvement and proactive support', icon: <ChartIcon /> }
  ];

  const testimonials = [
    { quote: 'RidioTech transformed our entire cloud infrastructure, reducing costs by 45% while improving performance 3x.', author: 'CTO, Fortune 500 Retail Company', rating: 5 },
    { quote: 'Their engineering team integrated seamlessly with ours. The quality of talent is exceptional.', author: 'VP Engineering, Series C FinTech', rating: 5 },
    { quote: 'From strategy to execution, they delivered beyond our expectations. A true technology partner.', author: 'Director of Digital, Healthcare Enterprise', rating: 5 }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient-orb hero-orb-1"></div>
          <div className="hero-gradient-orb hero-orb-2"></div>
          <div className="hero-gradient-orb hero-orb-3"></div>
          <div className="hero-grid-pattern"></div>
        </div>
        
        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-pulse"></span>
              <span>US-Based Enterprise Solutions</span>
              <ArrowRightIcon />
            </div>
            
            <h1 className="hero-title">
              <span className="hero-title-line">Accelerate Growth with</span>
              <span className="hero-title-gradient">World-Class Technology</span>
              <span className="hero-title-sub">& Elite Talent</span>
            </h1>
            
            <p className="hero-subtitle">
              RidioTech delivers enterprise-grade technology consulting and IT staffing solutions. 
              We partner with global businesses to innovate, scale, and lead in the digital economy.
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary btn-lg" onClick={() => setCurrentPage && setCurrentPage('contact')}>
                Start Your Project
                <ArrowRightIcon />
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => setCurrentPage && setCurrentPage('services')}>
                Explore Solutions
              </button>
            </div>

            <div className="hero-trust-badges">
              <div className="trust-badge">
                <ShieldIcon />
                <span>SOC 2 Certified</span>
              </div>
              <div className="trust-badge">
                <GlobeIcon />
                <span>Global Delivery</span>
              </div>
              <div className="trust-badge">
                <StarIcon />
                <span>99% Satisfaction</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-container">
              <div className="hero-main-card">
                <div className="hero-card-header">
                  <div className="hero-card-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <span className="hero-card-title">Analytics Dashboard</span>
                </div>
                <div className="hero-card-content">
                  <div className="hero-metric">
                    <ChartIcon />
                    <div>
                      <span className="metric-value">+147%</span>
                      <span className="metric-label">Revenue Growth</span>
                    </div>
                  </div>
                  <div className="hero-metric">
                    <UsersIcon />
                    <div>
                      <span className="metric-value">12.5K</span>
                      <span className="metric-label">Active Users</span>
                    </div>
                  </div>
                  <div className="hero-chart-bars">
                    <div className="chart-bar" style={{height: '60%'}}></div>
                    <div className="chart-bar" style={{height: '80%'}}></div>
                    <div className="chart-bar" style={{height: '45%'}}></div>
                    <div className="chart-bar" style={{height: '90%'}}></div>
                    <div className="chart-bar" style={{height: '70%'}}></div>
                    <div className="chart-bar active" style={{height: '100%'}}></div>
                  </div>
                </div>
              </div>
              
              <div className="hero-float-card hero-float-1">
                <CloudIcon />
                <span>Cloud Native</span>
              </div>
              <div className="hero-float-card hero-float-2">
                <ShieldIcon />
                <span>Enterprise Secure</span>
              </div>
              <div className="hero-float-card hero-float-3">
                <ZapIcon />
                <span>Lightning Fast</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Tech Carousel */}
      <TechCarousel />

      {/* Value Props */}
      <section className="section value-props animate-on-scroll" id="value-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Built for Enterprise Excellence</h2>
            <p className="section-subtitle">
              We combine deep technical expertise with a genuine commitment to your business outcomes
            </p>
          </div>
          
          <div className="value-grid">
            <div className="value-card value-card-featured">
              <div className="value-icon"><TargetIcon /></div>
              <h3>End-to-End Solutions</h3>
              <p>From strategy to implementation, we deliver comprehensive technology solutions that drive measurable business outcomes.</p>
              <ul className="value-list">
                <li><CheckCircleIcon /> Full-stack development</li>
                <li><CheckCircleIcon /> Cloud architecture</li>
                <li><CheckCircleIcon /> 24/7 managed services</li>
              </ul>
            </div>
            <div className="value-card">
              <div className="value-icon"><StarIcon /></div>
              <h3>Elite Tech Talent</h3>
              <p>Access rigorously vetted technology professionals who integrate seamlessly with your team.</p>
              <ul className="value-list">
                <li><CheckCircleIcon /> Top 3% of applicants</li>
                <li><CheckCircleIcon /> Flexible engagement</li>
                <li><CheckCircleIcon /> 48-hour deployment</li>
              </ul>
              <div className="value-tag">300+ Experts</div>
            </div>
            <div className="value-card">
              <div className="value-icon"><HandshakeIcon /></div>
              <h3>True Partnership</h3>
              <p>Your success is our success. We build long-term relationships focused on mutual growth and innovation.</p>
              <ul className="value-list">
                <li><CheckCircleIcon /> Dedicated success team</li>
                <li><CheckCircleIcon /> Transparent pricing</li>
                <li><CheckCircleIcon /> Continuous optimization</li>
              </ul>
              <div className="value-tag">99% Retention</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section animate-on-scroll" id="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Solutions</span>
            <h2 className="section-title">Comprehensive Technology Services</h2>
            <p className="section-subtitle">
              Everything you need to transform and scale your technology operations
            </p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-card-top">
                  <div className="service-icon">{service.icon}</div>
                  <span className="service-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="service-link" onClick={() => setCurrentPage && setCurrentPage('services')}>
                  Learn More <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Methodology</span>
            <h2 className="section-title">Proven Delivery Process</h2>
            <p className="section-subtitle">
              A systematic approach that ensures successful project delivery every time
            </p>
          </div>
          
          <div className="process-grid">
            {process.map((step, index) => (
              <div key={index} className="process-card">
                <div className="process-num">{step.num}</div>
                <div className="process-icon">{step.icon}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section animate-on-scroll" id="stats-section">
        <div className="container">
          <div className="stats-content">
            <div className="stats-text">
              <span className="section-tag">By The Numbers</span>
              <h2>Delivering Results That Matter</h2>
              <p>We measure our success by the impact we create for our clients. Here's what we've achieved together across the globe.</p>
              
              <div className="stats-features">
                <div className="stat-feature">
                  <CheckCircleIcon />
                  <span>US-Based Excellence</span>
                </div>
                <div className="stat-feature">
                  <CheckCircleIcon />
                  <span>Global Delivery Network</span>
                </div>
                <div className="stat-feature">
                  <CheckCircleIcon />
                  <span>Enterprise-Grade Quality</span>
                </div>
                <div className="stat-feature">
                  <CheckCircleIcon />
                  <span>Scalable Solutions</span>
                </div>
              </div>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card stat-card-lg">
                <div className="stat-number">{counters.clients}+</div>
                <div className="stat-label">Global Clients</div>
                <div className="stat-bar"><div className="stat-bar-fill" style={{width: '90%'}}></div></div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{counters.projects}+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{counters.experts}+</div>
                <div className="stat-label">Tech Experts</div>
              </div>
              <div className="stat-card stat-card-accent">
                <div className="stat-number">{counters.satisfaction}%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section industries-section animate-on-scroll" id="industries-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Industries</span>
            <h2 className="section-title">Sectors We Transform</h2>
            <p className="section-subtitle">
              Deep domain expertise across diverse industries worldwide
            </p>
          </div>
          
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div key={index} className="industry-card" onClick={() => setCurrentPage && setCurrentPage('industries')}>
                <div className="industry-icon">{industry.icon}</div>
                <h3>{industry.name}</h3>
                <span className="industry-projects">{industry.projects} Projects</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Client Success</span>
            <h2 className="section-title">What Our Partners Say</h2>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">{testimonial.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Ready to Transform Your Business?</h2>
              <p>Let's discuss how RidioTech can help you achieve your technology and talent goals.</p>
            </div>
            <div className="cta-buttons">
              <button className="btn btn-primary btn-lg" onClick={() => setCurrentPage && setCurrentPage('contact')}>
                Schedule a Consultation
                <ArrowRightIcon />
              </button>
              <button className="btn btn-outline" onClick={() => setCurrentPage && setCurrentPage('cases')}>
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

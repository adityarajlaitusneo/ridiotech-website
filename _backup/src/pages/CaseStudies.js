import './CaseStudies.css';
import { CloudIcon, WrenchIcon, UsersIcon, CheckCircleIcon, ArrowRightIcon, StarIcon, ChartIcon, RocketIcon } from '../components/Icons';

function CaseStudies() {
  const caseStudies = [
    {
      icon: <CloudIcon />,
      title: 'Cloud Migration Success',
      subtitle: '40% Performance Improvement for Retail Leader',
      industry: 'E-commerce & Retail',
      challenge: 'A major retail company struggled with legacy infrastructure that couldn\'t handle peak traffic during holiday seasons, resulting in downtime and lost revenue.',
      solution: 'RidioTech designed and executed a comprehensive cloud migration strategy, moving critical workloads to AWS with auto-scaling capabilities and implementing a CDN for global performance.',
      results: [
        { metric: '40%', label: 'Faster Load Times' },
        { metric: '99.99%', label: 'Uptime' },
        { metric: '30%', label: 'Cost Reduction' }
      ],
      testimonial: 'RidioTech transformed our infrastructure and gave us the scalability we needed to grow confidently.',
      author: 'CTO, Major Retail Company',
      color: 'blue'
    },
    {
      icon: <WrenchIcon />,
      title: 'Legacy Modernization',
      subtitle: 'Reducing Maintenance Costs by 30% for Enterprise',
      industry: 'Finance & FinTech',
      challenge: 'A financial services firm was spending excessive resources maintaining outdated systems, limiting their ability to innovate and compete.',
      solution: 'We modernized their core banking platform using microservices architecture, implemented CI/CD pipelines, and trained their team on modern DevOps practices.',
      results: [
        { metric: '30%', label: 'Cost Savings' },
        { metric: '50%', label: 'Faster Deployment' },
        { metric: '2x', label: 'Developer Productivity' }
      ],
      testimonial: 'The modernization project exceeded our expectations. We\'re now able to innovate at the speed our customers demand.',
      author: 'VP of Technology, Financial Services Firm',
      color: 'green'
    },
    {
      icon: <UsersIcon />,
      title: 'Rapid Team Building',
      subtitle: 'Launching FinTech Product in 6 Months',
      industry: 'Technology & SaaS',
      challenge: 'A FinTech startup needed to build a complete engineering team and launch their MVP within 6 months to secure Series A funding.',
      solution: 'RidioTech provided an augmented team of 8 specialists including architects, full-stack developers, and DevOps engineers, working seamlessly with the client\'s core team.',
      results: [
        { metric: '5.5', label: 'Months to Launch' },
        { metric: '$10M', label: 'Series A Raised' },
        { metric: '8', label: 'Team Members' }
      ],
      testimonial: 'RidioTech didn\'t just provide developers—they became part of our team and helped us achieve our vision.',
      author: 'Founder & CEO, FinTech Startup',
      color: 'purple'
    }
  ];

  const stats = [
    { icon: <ChartIcon />, value: '500+', label: 'Projects Completed' },
    { icon: <StarIcon />, value: '98%', label: 'Client Satisfaction' },
    { icon: <UsersIcon />, value: '150+', label: 'Happy Clients' },
    { icon: <RocketIcon />, value: '40%', label: 'Avg. ROI Improvement' }
  ];

  return (
    <div className="case-studies-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-glow"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">Results</span>
            <h1 className="page-title">Success Stories</h1>
            <p className="page-subtitle">
              Real results from real partnerships—see how we've helped businesses transform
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
                  <span className="stats-bar-number">{stat.value}</span>
                  <span className="stats-bar-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section case-studies-content">
        <div className="container">
          {caseStudies.map((study, index) => (
            <div key={index} className={`case-study-card case-study-${study.color}`}>
              <div className="case-study-header">
                <div className="case-icon">{study.icon}</div>
                <div className="case-meta">
                  <span className="case-industry">{study.industry}</span>
                  <h2>{study.title}</h2>
                  <p className="case-subtitle">{study.subtitle}</p>
                </div>
              </div>

              <div className="case-study-body">
                <div className="case-section">
                  <h3>Challenge</h3>
                  <p>{study.challenge}</p>
                </div>

                <div className="case-section">
                  <h3>Solution</h3>
                  <p>{study.solution}</p>
                </div>

                <div className="case-results">
                  <h3>Results</h3>
                  <div className="results-grid">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="result-item">
                        <span className="result-metric">{result.metric}</span>
                        <span className="result-label">{result.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="case-testimonial">
                  <div className="quote-icon">"</div>
                  <p className="testimonial-text">{study.testimonial}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar"></div>
                    <span>{study.author}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    
    </div>
  );
}

export default CaseStudies;

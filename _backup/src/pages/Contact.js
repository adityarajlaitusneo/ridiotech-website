import { useState } from 'react';
import './Contact.css';
import { 
  MapPinIcon, MailIcon, PhoneIcon, ClockIcon, 
  CalendarIcon, UsersIcon, DollarIcon, ArrowRightIcon,
  CheckCircleIcon, GlobeIcon, ShieldIcon
} from '../components/Icons';

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '', company: '', email: '', phone: '',
    service: '', industry: '', message: '', budget: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ fullName: '', company: '', email: '', phone: '', service: '', industry: '', message: '', budget: '' });
      }, 4000);
    }, 1500);
  };

  const contactInfo = [
    { icon: <MapPinIcon />, title: 'Headquarters', value: 'United States', detail: 'Serving clients globally' },
    { icon: <MailIcon />, title: 'Email', value: 'contact@ridiotech.com', detail: 'We respond within 24 hours' },
    { icon: <PhoneIcon />, title: 'Phone', value: '+1 (XXX) XXX-XXXX', detail: 'Mon-Fri, 9AM-6PM EST' },
    { icon: <ClockIcon />, title: 'Response Time', value: '< 24 Hours', detail: 'Average response time' }
  ];

  const benefits = [
    { icon: <CheckCircleIcon />, text: 'Free initial consultation' },
    { icon: <CheckCircleIcon />, text: 'No obligation quote' },
    { icon: <CheckCircleIcon />, text: 'Expert recommendations' },
    { icon: <CheckCircleIcon />, text: 'Flexible engagement models' }
  ];

  const ctaOptions = [
    { icon: <CalendarIcon />, title: 'Schedule a Call', description: 'Book a free 30-minute strategy consultation', action: 'Book Now' },
    { icon: <UsersIcon />, title: 'Request Talent', description: 'Tell us about your staffing requirements', action: 'Get Started' },
    { icon: <DollarIcon />, title: 'Get a Quote', description: 'Receive a detailed project proposal', action: 'Request Quote' }
  ];

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="page-hero-grid"></div>
          <div className="page-hero-orb page-hero-orb-1"></div>
          <div className="page-hero-orb page-hero-orb-2"></div>
        </div>
        <div className="container">
          <div className="page-hero-content">
            <span className="page-badge">Contact Us</span>
            <h1 className="page-title">Let's Build Together</h1>
            <p className="page-subtitle">
              Ready to transform your business? Let's start the conversation and explore how we can help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="benefits-bar">
        <div className="container">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                {benefit.icon}
                <span>{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <span className="section-tag">Reach Out</span>
              <h2>Let's <span className="text-accent">Connect</span></h2>
              <p className="contact-intro">
                Whether you need technology solutions, elite talent, or strategic guidance, we're here to help you achieve your goals.
              </p>

              <div className="contact-details">
                {contactInfo.map((item, index) => (
                  <div key={index} className="contact-item">
                    <div className="contact-icon">{item.icon}</div>
                    <div className="contact-item-content">
                      <span className="contact-label">{item.title}</span>
                      <span className="contact-value">{item.value}</span>
                      <span className="contact-detail">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-trust">
                <div className="trust-item">
                  <GlobeIcon />
                  <span>Global Delivery</span>
                </div>
                <div className="trust-item">
                  <ShieldIcon />
                  <span>Enterprise Security</span>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <div className="form-header">
                <h3>Send Us a Message</h3>
                <p>Fill out the form and we'll get back to you within 24 hours</p>
              </div>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name <span className="required">*</span></label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label>Company <span className="required">*</span></label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Your Company" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email <span className="required">*</span></label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" required />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Service Interest <span className="required">*</span></label>
                    <select name="service" value={formData.service} onChange={handleChange} required>
                      <option value="">Select a service</option>
                      <option value="technology">Technology Services</option>
                      <option value="talent">IT Staffing</option>
                      <option value="consulting">Strategic Consulting</option>
                      <option value="both">Multiple Services</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Budget Range</label>
                    <select name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="">Select budget</option>
                      <option value="under-50k">Under $50K</option>
                      <option value="50k-100k">$50K - $100K</option>
                      <option value="100k-250k">$100K - $250K</option>
                      <option value="250k-500k">$250K - $500K</option>
                      <option value="500k-plus">$500K+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>How Can We Help? <span className="required">*</span></label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project, challenges, and goals..." required></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                  {loading ? <span className="loading-spinner"></span> : <>Send Message <ArrowRightIcon /></>}
                </button>

                {submitted && (
                  <div className="success-message">
                    <CheckCircleIcon /> Thank you! We'll get back to you within 24 hours.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-options">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Quick Actions</span>
            <h2 className="section-title">Other Ways to Connect</h2>
          </div>
          <div className="cta-options-grid">
            {ctaOptions.map((option, index) => (
              <div key={index} className="cta-option-card">
                <div className="cta-option-icon">{option.icon}</div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <button className="btn btn-secondary">
                  {option.action} <ArrowRightIcon />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

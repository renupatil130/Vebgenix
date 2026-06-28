import React from 'react';
import { motion } from 'framer-motion';
import './TechStack.css';

const TechStack = () => {
  const industries = [
    'Startups & Scale-Ups', 'Retail & E-Commerce', 'Professional Services', 'Education & EdTech',
    'Healthcare & Wellness', 'Logistics & Supply Chain', 'Manufacturing', 'Finance & Fintech'
  ];

  const stack = {
    Frontend: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
    Backend: ['Node.js', 'Python', 'PHP / Laravel', 'REST APIs', 'GraphQL'],
    Database: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase'],
    Cloud: ['AWS', 'Vercel', 'Docker', 'CI/CD', 'Linux'],
    Integrations: ['Stripe', 'Twilio', 'Firebase', 'Zapier', 'OAuth 2.0']
  };

  return (
    <section style={{ padding: '60px 80px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
      <div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '40px' }}
        >
          <span className="label-text">Industries We Serve</span>
          <h2 className="section-heading gradient-text" style={{ marginBottom: '24px' }}>Sector Experience</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>We work with businesses across multiple verticals. Our team has delivered systems in every sector — each requiring domain-specific thinking alongside technical execution.</p>
        </motion.div>
          
        <div className="tech-industries-grid">
          {industries.map((ind, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5, backgroundColor: 'var(--glass-hover-bg)' }}
              className="glass-card" 
              style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '24px', borderRadius: '16px' }}
            >
              <span className="number-accent" style={{ margin: 0 }}>0{idx + 1}</span>
              <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-color)' }}>{ind}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

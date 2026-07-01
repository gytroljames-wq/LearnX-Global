import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaTimes, FaSchool, FaUser, FaGift } from 'react-icons/fa';
import { subscriptionPlans } from '../data/subscriptionPlans';
import '../styles/Pricing.css';

function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const basicPlan = subscriptionPlans.find(p => p.id === 'basic');
  const schoolPlan = subscriptionPlans.find(p => p.id === 'premium-school');
  const individualPlan = subscriptionPlans.find(p => p.id === 'premium-individual');

  const comparisonFeatures = [
    { name: 'Number of Labs', basic: '2 Labs', school: '150+ Labs', individual: '150+ Labs' },
    { name: 'Simulations Access', basic: '❌ Limited', school: '✅ Unlimited', individual: '✅ Unlimited' },
    { name: 'Videos & Quizzes', basic: '✅ Limited', school: '✅ Unlimited', individual: '✅ Unlimited' },
    { name: 'Certificates', basic: '❌ No', school: '✅ Yes', individual: '✅ Yes' },
    { name: 'Progress Tracking', basic: '✅ Basic', school: '✅ Advanced', individual: '✅ Advanced' },
    { name: 'Teacher Dashboard', basic: '❌ No', school: '✅ Yes', individual: '❌ No' },
    { name: 'Collaboration Tools', basic: '❌ No', school: '✅ Yes', individual: '✅ Self-Paced' },
    { name: 'Support', basic: '❌ Community', school: '✅ Dedicated', individual: '✅ Email' },
  ];

  return (
    <div className="pricing-container">
      {/* Hero Section */}
      <div className="pricing-hero">
        <h1>Simple, Transparent Pricing</h1>
        <p>Choose the perfect plan for your learning journey</p>
      </div>

      {/* Pricing Cards */}
      <div className="pricing-cards">
        {/* Basic Plan */}
        <div className="pricing-card basic-card">
          <div className="plan-badge">Free Plan</div>
          <div className="plan-icon"><FaGift /></div>
          <h2>{basicPlan.name}</h2>
          <p className="plan-price">{basicPlan.price}</p>
          <p className="plan-description">{basicPlan.description}</p>
          <Link to="/signup?plan=basic" className="btn btn-secondary btn-full">
            Get Started
          </Link>
          <div className="plan-features">
            <h4>Includes:</h4>
            {basicPlan.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <FaCheck className="icon-check" /> {feature}
              </div>
            ))}
            <h4 className="limitations-title">Limitations:</h4>
            {basicPlan.limitations.map((limit, idx) => (
              <div key={idx} className="limitation-item">
                <FaTimes className="icon-times" /> {limit}
              </div>
            ))}
          </div>
        </div>

        {/* School Premium Plan */}
        <div className="pricing-card premium-card featured">
          <div className="plan-badge popular">Most Popular</div>
          <div className="plan-icon"><FaSchool /></div>
          <h2>{schoolPlan.name}</h2>
          <p className="plan-price">Contact Us</p>
          <p className="plan-description">{schoolPlan.description}</p>
          <Link to="/contact?plan=school" className="btn btn-primary btn-full">
            Request Demo
          </Link>
          <div className="plan-features">
            <h4>Includes:</h4>
            {schoolPlan.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <FaCheck className="icon-check" /> {feature}
              </div>
            ))}
          </div>
          <div className="school-info">
            <p><strong>Perfect for:</strong> Schools, colleges, and institutions</p>
            <p><strong>Users:</strong> Teachers & Learners</p>
            <p>{schoolPlan.details}</p>
          </div>
        </div>

        {/* Individual Premium Plan */}
        <div className="pricing-card premium-card">
          <div className="plan-badge">Premium</div>
          <div className="plan-icon"><FaUser /></div>
          <h2>{individualPlan.name}</h2>
          <p className="plan-price">Custom Pricing</p>
          <p className="plan-description">{individualPlan.description}</p>
          <Link to="/contact?plan=individual" className="btn btn-primary btn-full">
            Get Pricing Info
          </Link>
          <div className="plan-features">
            <h4>Includes:</h4>
            {individualPlan.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <FaCheck className="icon-check" /> {feature}
              </div>
            ))}
          </div>
          <div className="individual-info">
            <p><strong>Perfect for:</strong> Individual learners</p>
            <p><strong>Learning:</strong> Self-paced</p>
            <p>{individualPlan.details}</p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="comparison-section">
        <h2>Plan Comparison</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Basic (Free)</th>
              <th>Premium School</th>
              <th>Premium Individual</th>
            </tr>
          </thead>
          <tbody>
            {comparisonFeatures.map((feature, idx) => (
              <tr key={idx}>
                <td className="feature-name">{feature.name}</td>
                <td>{feature.basic}</td>
                <td>{feature.school}</td>
                <td>{feature.individual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-items">
          <div className="faq-item">
            <h4>Can I upgrade from Basic to Premium?</h4>
            <p>Yes! You can upgrade anytime to access all labs and premium features.</p>
          </div>
          <div className="faq-item">
            <h4>Is there a free trial for Premium plans?</h4>
            <p>Yes, we offer a 14-day free trial for Premium School and Individual plans. Contact us for details.</p>
          </div>
          <div className="faq-item">
            <h4>What does the School Plan include?</h4>
            <p>The School Plan includes all labs, teacher dashboards, learner management, and analytics for multiple classes.</p>
          </div>
          <div className="faq-item">
            <h4>Can I cancel my subscription?</h4>
            <p>Yes, you can cancel anytime. No questions asked, no cancellation fees.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;

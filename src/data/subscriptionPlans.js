export const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Basic Account',
    price: 'Free',
    type: 'free',
    description: 'Perfect for trying out LearnX Global',
    features: [
      '2 Free Labs',
      'Access to Pre-Primary content only',
      'View videos and quizzes',
      'Basic progress tracking',
      'Community access'
    ],
    limitations: [
      'Limited to 2 labs only',
      'No simulations access',
      'No certificates',
      'No teacher support'
    ]
  },
  {
    id: 'premium-school',
    name: 'Premium School',
    price: 'Custom',
    type: 'premium',
    description: 'Complete solution for schools and institutions',
    features: [
      'All 150+ Labs Access',
      'Unlimited simulations, videos, and quizzes',
      'Teacher dashboard',
      'Learner management',
      'Class organization',
      'Real-time collaboration',
      'Progress analytics',
      'Certificates generation',
      'Dedicated support',
      'Admin controls',
      'Custom branding'
    ],
    roles: ['teacher', 'learner'],
    details: 'Schools can manage multiple teachers and learners with full curriculum access'
  },
  {
    id: 'premium-individual',
    name: 'Premium Individual',
    price: 'Custom',
    type: 'premium',
    description: 'Self-paced learning for individual students',
    features: [
      'All 150+ Labs Access',
      'All simulations, videos, and quizzes',
      'Self-paced learning path',
      'Personalized recommendations',
      'Progress tracking',
      'Certificates',
      'Mobile access',
      'Lifetime access to completed courses',
      'Email support'
    ],
    roles: ['student'],
    details: 'Individual learners learn at their own pace with personalized learning paths'
  }
];

export const getSubscriptionPlan = (planId) => subscriptionPlans.find(p => p.id === planId);

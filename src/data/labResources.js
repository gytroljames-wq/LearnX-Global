export const labResources = {
  1: { // Photosynthesis
    name: 'Photosynthesis Process',
    description: 'Understand how plants convert sunlight into energy',
    resources: [
      { type: 'simulation', title: 'Interactive Photosynthesis Lab', duration: '15 mins', url: '#' },
      { type: 'video', title: 'How Plants Make Food', duration: '8 mins', url: '#' },
      { type: 'quiz', title: 'Photosynthesis Quiz', questions: 10, url: '#' }
    ]
  },
  2: { // Water Absorption
    name: 'Water Absorption',
    description: 'Discover how different materials absorb water',
    resources: [
      { type: 'simulation', title: 'Material Absorption Test', duration: '12 mins', url: '#' },
      { type: 'video', title: 'Water Absorption Explained', duration: '6 mins', url: '#' },
      { type: 'quiz', title: 'Absorption Properties Quiz', questions: 8, url: '#' }
    ]
  },
  7: { // Photosynthesis Process (Primary)
    name: 'Photosynthesis Process',
    description: 'How plants make food using sunlight',
    resources: [
      { type: 'simulation', title: 'Plant Energy Lab', duration: '20 mins', url: '#' },
      { type: 'video', title: 'Photosynthesis for Kids', duration: '10 mins', url: '#' },
      { type: 'video', title: 'Plants and Sunlight', duration: '7 mins', url: '#' },
      { type: 'quiz', title: 'Photosynthesis Basics', questions: 12, url: '#' }
    ]
  },
  17: { // Newton's Laws
    name: 'Newton\'s Laws of Motion',
    description: 'Force, acceleration, and momentum',
    resources: [
      { type: 'simulation', title: 'Forces and Motion Simulator', duration: '25 mins', url: '#' },
      { type: 'simulation', title: 'Collision Analysis', duration: '20 mins', url: '#' },
      { type: 'video', title: 'Newton\'s First Law Explained', duration: '12 mins', url: '#' },
      { type: 'video', title: 'Understanding Momentum', duration: '15 mins', url: '#' },
      { type: 'quiz', title: 'Newton\'s Laws Quiz', questions: 15, url: '#' },
      { type: 'quiz', title: 'Momentum Calculations', questions: 10, url: '#' }
    ]
  },
};

export function getLabResources(labId) {
  return labResources[labId] || {
    name: 'Unknown Lab',
    description: 'Lab resources not available',
    resources: [
      { type: 'simulation', title: 'Interactive Lab', duration: '20 mins', url: '#' },
      { type: 'video', title: 'Introduction Video', duration: '10 mins', url: '#' },
      { type: 'quiz', title: 'Assessment Quiz', questions: 10, url: '#' }
    ]
  };
}

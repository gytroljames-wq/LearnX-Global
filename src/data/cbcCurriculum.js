export const cbcCurriculum = {
  'pre-primary': {
    name: 'Pre Primary School',
    level: 'PP1 - PP2',
    description: 'Foundation in STEM for Pre-Primary learners',
    subjects: [
      {
        id: 'pp-science',
        name: 'Early Science',
        labs: [
          { id: 1, name: 'Exploring Colours', category: 'science', description: 'Learn about primary and secondary colours' },
          { id: 2, name: 'Water Absorption', category: 'science', description: 'Discover how different materials absorb water' },
          { id: 3, name: 'Sound Exploration', category: 'science', description: 'Explore different sounds in nature' },
        ]
      },
      {
        id: 'pp-math',
        name: 'Early Numeracy',
        labs: [
          { id: 4, name: 'Number Recognition', category: 'math', description: 'Learn numbers 1-10' },
          { id: 5, name: 'Shape Identification', category: 'math', description: 'Identify basic shapes' },
        ]
      },
      {
        id: 'pp-tech',
        name: 'Early Technology',
        labs: [
          { id: 6, name: 'Computer Basics', category: 'technology', description: 'Introduction to computer parts' },
        ]
      }
    ]
  },
  'primary': {
    name: 'Primary School',
    level: 'Grade 1 - Grade 6',
    description: 'Comprehensive STEM curriculum aligned to CBC standards',
    subjects: [
      {
        id: 'primary-science',
        name: 'Science & Technology',
        labs: [
          { id: 7, name: 'Photosynthesis Process', category: 'science', description: 'How plants make food using sunlight' },
          { id: 8, name: 'Water Cycle', category: 'science', description: 'Evaporation, condensation, and precipitation' },
          { id: 9, name: 'Human Body Systems', category: 'science', description: 'Skeleton, muscles, and organs' },
          { id: 10, name: 'Electricity Basics', category: 'science', description: 'Simple circuits and conductors' },
          { id: 11, name: 'Forces and Motion', category: 'science', description: 'Speed, velocity, and acceleration' },
        ]
      },
      {
        id: 'primary-math',
        name: 'Mathematics',
        labs: [
          { id: 12, name: 'Fractions Fundamentals', category: 'math', description: 'Understanding 1/2, 1/3, 1/4' },
          { id: 13, name: 'Geometry Basics', category: 'math', description: 'Angles, triangles, and quadrilaterals' },
          { id: 14, name: 'Data Interpretation', category: 'math', description: 'Reading and creating graphs' },
        ]
      },
      {
        id: 'primary-tech',
        name: 'Digital Literacy',
        labs: [
          { id: 15, name: 'Introduction to Coding', category: 'technology', description: 'Basic programming concepts' },
          { id: 16, name: 'Internet Safety', category: 'technology', description: 'Safe online practices' },
        ]
      }
    ]
  },
  'junior': {
    name: 'Junior School',
    level: 'Grade 7 - Grade 9',
    description: 'Intermediate STEM with deeper scientific understanding',
    subjects: [
      {
        id: 'junior-physics',
        name: 'Physics',
        labs: [
          { id: 17, name: 'Newtons Laws of Motion', category: 'physics', description: 'Force, acceleration, and momentum' },
          { id: 18, name: 'Simple Machines', category: 'physics', description: 'Levers, pulleys, and inclined planes' },
          { id: 19, name: 'Waves and Sound', category: 'physics', description: 'Frequency, wavelength, and amplitude' },
          { id: 20, name: 'Electricity and Magnetism', category: 'physics', description: 'Electric fields and magnetic properties' },
        ]
      },
      {
        id: 'junior-chemistry',
        name: 'Chemistry',
        labs: [
          { id: 21, name: 'Atomic Structure', category: 'chemistry', description: 'Protons, neutrons, and electrons' },
          { id: 22, name: 'Chemical Reactions', category: 'chemistry', description: 'Acids, bases, and neutralization' },
          { id: 23, name: 'States of Matter', category: 'chemistry', description: 'Solid, liquid, and gas transitions' },
        ]
      },
      {
        id: 'junior-biology',
        name: 'Biology',
        labs: [
          { id: 24, name: 'Cell Structure', category: 'biology', description: 'Plant and animal cell components' },
          { id: 25, name: 'Genetics Basics', category: 'biology', description: 'Heredity and DNA' },
          { id: 26, name: 'Ecosystems', category: 'biology', description: 'Food chains and biodiversity' },
        ]
      },
      {
        id: 'junior-tech',
        name: 'Computer Science',
        labs: [
          { id: 27, name: 'Programming Fundamentals', category: 'technology', description: 'Python basics and algorithms' },
          { id: 28, name: 'Web Design', category: 'technology', description: 'HTML, CSS, and JavaScript' },
        ]
      }
    ]
  },
  'senior': {
    name: 'Senior School',
    level: 'Grade 10 - Grade 12',
    description: 'Advanced STEM with exam preparation',
    subjects: [
      {
        id: 'senior-physics',
        name: 'Physics',
        labs: [
          { id: 29, name: 'Thermodynamics', category: 'physics', description: 'Heat, temperature, and entropy' },
          { id: 30, name: 'Quantum Physics', category: 'physics', description: 'Photons and wave-particle duality' },
          { id: 31, name: 'Relativity Basics', category: 'physics', description: 'Special relativity concepts' },
          { id: 32, name: 'Nuclear Physics', category: 'physics', description: 'Radioactivity and fission' },
        ]
      },
      {
        id: 'senior-chemistry',
        name: 'Chemistry',
        labs: [
          { id: 33, name: 'Organic Chemistry', category: 'chemistry', description: 'Hydrocarbons and functional groups' },
          { id: 34, name: 'Electrochemistry', category: 'chemistry', description: 'Batteries and redox reactions' },
          { id: 35, name: 'Equilibrium', category: 'chemistry', description: 'Chemical equilibrium and Le Chatelier\'s principle' },
        ]
      },
      {
        id: 'senior-biology',
        name: 'Biology',
        labs: [
          { id: 36, name: 'Photosynthesis & Respiration', category: 'biology', description: 'Energy transfer in cells' },
          { id: 37, name: 'Human Physiology', category: 'biology', description: 'Nervous and endocrine systems' },
          { id: 38, name: 'Evolution', category: 'biology', description: 'Natural selection and adaptation' },
        ]
      },
      {
        id: 'senior-tech',
        name: 'Advanced Computing',
        labs: [
          { id: 39, name: 'Full Stack Development', category: 'technology', description: 'Frontend and backend development' },
          { id: 40, name: 'Artificial Intelligence', category: 'technology', description: 'Machine learning basics' },
        ]
      }
    ]
  }
};

export const getSchoolLevel = (levelId) => cbcCurriculum[levelId];
export const getAllLevels = () => Object.keys(cbcCurriculum);

import React from 'react';
import { Link } from 'react-router-dom';
import { FaBaby, FaChild, FaUsers, FaGraduationCap } from 'react-icons/fa';
import '../styles/SelectLevel.css';

function SelectSchoolLevel() {
  const levels = [
    {
      id: 'pre-primary',
      name: 'Pre Primary School',
      shortName: 'PP1 - PP2',
      description: 'Foundation in STEM for Pre-Primary learners',
      icon: <FaBaby />,
      color: '#FF6B6B',
      labs: 6,
      subjects: ['Early Science', 'Early Numeracy', 'Early Technology']
    },
    {
      id: 'primary',
      name: 'Primary School',
      shortName: 'Grade 1 - Grade 6',
      description: 'Comprehensive STEM curriculum aligned to CBC standards',
      icon: <FaChild />,
      color: '#4ECDC4',
      labs: 34,
      subjects: ['Science & Technology', 'Mathematics', 'Digital Literacy']
    },
    {
      id: 'junior',
      name: 'Junior School',
      shortName: 'Grade 7 - Grade 9',
      description: 'Intermediate STEM with deeper scientific understanding',
      icon: <FaUsers />,
      color: '#45B7D1',
      labs: 44,
      subjects: ['Physics', 'Chemistry', 'Biology', 'Computer Science']
    },
    {
      id: 'senior',
      name: 'Senior School',
      shortName: 'Grade 10 - Grade 12',
      description: 'Advanced STEM with exam preparation',
      icon: <FaGraduationCap />,
      color: '#96CEB4',
      labs: 40,
      subjects: ['Physics', 'Chemistry', 'Biology', 'Advanced Computing']
    },
  ];

  return (
    <div className="select-level-container">
      <div className="select-level-header">
        <h1>Choose Your School Level</h1>
        <p>Select the appropriate CBC curriculum level to get started</p>
      </div>

      <div className="levels-grid">
        {levels.map(level => (
          <Link key={level.id} to={`/curriculum/${level.id}`} className="level-card-link">
            <div className="level-card" style={{ borderTopColor: level.color }}>
              <div className="level-icon" style={{ color: level.color }}>
                {level.icon}
              </div>
              <h2>{level.name}</h2>
              <p className="level-short">{level.shortName}</p>
              <p className="level-description">{level.description}</p>
              <div className="level-stats">
                <span className="stat">{level.labs} Labs</span>
                <span className="stat">{level.subjects.length} Subjects</span>
              </div>
              <div className="level-subjects">
                {level.subjects.map((subject, idx) => (
                  <span key={idx} className="subject-tag">{subject}</span>
                ))}
              </div>
              <button className="btn btn-primary">Explore →</button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SelectSchoolLevel;

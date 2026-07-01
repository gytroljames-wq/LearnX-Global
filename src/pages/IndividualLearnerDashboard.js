import React, { useState } from 'react';
import { FaBook, FaVideo, FaFlask, FaQuestionCircle, FaChartLine, FaCertificate } from 'react-icons/fa';
import '../styles/Dashboard.css';

function IndividualLearnerDashboard() {
  const [selectedLevel, setSelectedLevel] = useState('primary');
  const [learningPath, setLearningPath] = useState([
    { id: 1, name: 'Photosynthesis', level: 'primary', progress: 85, type: 'lab' },
    { id: 2, name: 'Water Cycle', level: 'primary', progress: 60, type: 'lab' },
    { id: 3, name: 'Newton\'s Laws', level: 'junior', progress: 30, type: 'lab' },
  ]);

  const [stats, setStats] = useState({
    coursesCompleted: 5,
    certificatesEarned: 2,
    hoursLearned: 42,
    averageScore: 82,
  });

  const levels = [
    { id: 'pre-primary', name: 'Pre-Primary', labs: 6 },
    { id: 'primary', name: 'Primary', labs: 34 },
    { id: 'junior', name: 'Junior', labs: 44 },
    { id: 'senior', name: 'Senior', labs: 40 },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Self-Paced Learning Journey</h1>
        <p>Learn at your own pace with personalized recommendations</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <FaBook className="stat-icon" />
          <div>
            <p className="stat-label">Courses Completed</p>
            <p className="stat-value">{stats.coursesCompleted}</p>
          </div>
        </div>
        <div className="stat-card">
          <FaCertificate className="stat-icon" />
          <div>
            <p className="stat-label">Certificates Earned</p>
            <p className="stat-value">{stats.certificatesEarned}</p>
          </div>
        </div>
        <div className="stat-card">
          <FaChartLine className="stat-icon" />
          <div>
            <p className="stat-label">Hours Learned</p>
            <p className="stat-value">{stats.hoursLearned}</p>
          </div>
        </div>
        <div className="stat-card">
          <FaQuestionCircle className="stat-icon" />
          <div>
            <p className="stat-label">Average Score</p>
            <p className="stat-value">{stats.averageScore}%</p>
          </div>
        </div>
      </div>

      {/* Level Selection */}
      <div className="level-selection">
        <h2>Select Your Learning Level</h2>
        <div className="level-buttons">
          {levels.map(level => (
            <button
              key={level.id}
              className={`level-btn ${selectedLevel === level.id ? 'active' : ''}`}
              onClick={() => setSelectedLevel(level.id)}
            >
              <span className="level-name">{level.name}</span>
              <span className="level-count">{level.labs} Labs</span>
            </button>
          ))}
        </div>
      </div>

      {/* Current Learning Path */}
      <div className="learning-path">
        <h2>My Learning Path</h2>
        <div className="path-items">
          {learningPath.map(item => (
            <div key={item.id} className="path-item">
              <div className="item-icon">
                <FaFlask />
              </div>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-level">Level: {item.level}</p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${item.progress}%` }}></div>
                </div>
                <p className="progress-text">{item.progress}% Complete</p>
              </div>
              <button className="btn btn-primary">Continue</button>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Next Courses */}
      <div className="recommendations">
        <h2>Recommended for You</h2>
        <div className="recommended-grid">
          {[
            { name: 'Electricity Basics', type: 'simulation', difficulty: 'Beginner' },
            { name: 'Forces and Motion', type: 'simulation', difficulty: 'Intermediate' },
            { name: 'Chemical Reactions', type: 'video', difficulty: 'Beginner' },
          ].map((course, idx) => (
            <div key={idx} className="recommendation-card">
              <div className="card-type-badge">
                {course.type === 'simulation' ? <FaFlask /> : <FaVideo />}
                {course.type}
              </div>
              <h3>{course.name}</h3>
              <p className="difficulty">{course.difficulty}</p>
              <button className="btn btn-secondary">Start Learning</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default IndividualLearnerDashboard;

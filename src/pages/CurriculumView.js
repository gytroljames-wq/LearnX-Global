import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaFlask, FaVideo, FaQuestionCircle, FaArrowLeft, FaStar } from 'react-icons/fa';
import { cbcCurriculum, getSchoolLevel } from '../data/cbcCurriculum';
import { getLabResources } from '../data/labResources';
import '../styles/CurriculumView.css';

function CurriculumView() {
  const { levelId } = useParams();
  const [selectedSubject, setSelectedSubject] = useState(0);
  const [selectedLab, setSelectedLab] = useState(null);

  const levelData = getSchoolLevel(levelId);

  if (!levelData) {
    return (
      <div className="error-container">
        <h1>Level not found</h1>
        <Link to="/select-level" className="btn btn-primary">Back to Levels</Link>
      </div>
    );
  }

  const currentSubject = levelData.subjects[selectedSubject];

  return (
    <div className="curriculum-container">
      {/* Header */}
      <div className="curriculum-header">
        <Link to="/select-level" className="back-button">
          <FaArrowLeft /> Back
        </Link>
        <div className="header-content">
          <h1>{levelData.name}</h1>
          <p>{levelData.level}</p>
        </div>
      </div>

      <div className="curriculum-content">
        {/* Sidebar - Subject Selection */}
        <div className="curriculum-sidebar">
          <h3>Subjects</h3>
          <div className="subjects-list">
            {levelData.subjects.map((subject, idx) => (
              <button
                key={subject.id}
                className={`subject-item ${idx === selectedSubject ? 'active' : ''}`}
                onClick={() => {
                  setSelectedSubject(idx);
                  setSelectedLab(null);
                }}
              >
                <span className="subject-name">{subject.name}</span>
                <span className="lab-count">{subject.labs.length}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content - Labs and Resources */}
        <div className="curriculum-main">
          {!selectedLab ? (
            <div className="labs-view">
              <div className="view-header">
                <h2>{currentSubject.name}</h2>
                <p>{currentSubject.labs.length} Labs Available</p>
              </div>

              <div className="labs-list">
                {currentSubject.labs.map(lab => (
                  <div key={lab.id} className="lab-list-item">
                    <div className="lab-info">
                      <h3>{lab.name}</h3>
                      <p className="lab-description">{lab.description}</p>
                    </div>
                    <button
                      className="btn btn-primary"
                      onClick={() => setSelectedLab(lab)}
                    >
                      View Resources
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="lab-detail-view">
              <button
                className="back-to-labs"
                onClick={() => setSelectedLab(null)}
              >
                ← Back to {currentSubject.name}
              </button>

              <div className="lab-header">
                <h2>{selectedLab.name}</h2>
                <p>{selectedLab.description}</p>
              </div>

              {/* Lab Resources */}
              <div className="resources-section">
                <h3>Learning Resources</h3>
                <div className="resources-grid">
                  {getLabResources(selectedLab.id).resources.map((resource, idx) => (
                    <div key={idx} className="resource-card">
                      <div className="resource-header">
                        <span className="resource-type-badge">
                          {resource.type === 'simulation' && <FaFlask />}
                          {resource.type === 'video' && <FaVideo />}
                          {resource.type === 'quiz' && <FaQuestionCircle />}
                          {resource.type}
                        </span>
                      </div>
                      <h4>{resource.title}</h4>
                      <div className="resource-meta">
                        {resource.duration && (
                          <span className="meta-item">⏱️ {resource.duration}</span>
                        )}
                        {resource.questions && (
                          <span className="meta-item">❓ {resource.questions} Questions</span>
                        )}
                      </div>
                      <button className="btn btn-secondary">Access →</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enroll Button */}
              <div className="enroll-section">
                <button className="btn btn-primary btn-large">
                  Enroll in This Lab
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CurriculumView;

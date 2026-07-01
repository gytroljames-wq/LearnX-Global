import React, { useState } from 'react';
import { FaChalkboardUser, FaUsers, FaBook, FaChartLine } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

function SchoolDashboard() {
  const { user, userRole } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (userRole === 'teacher') {
    return <TeacherDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} />;
  } else if (userRole === 'learner') {
    return <LearnerDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} />;
  }

  return null;
}

function TeacherDashboard({ user, activeTab, setActiveTab }) {
  const [classes, setClasses] = useState([
    { id: 1, name: 'Grade 7 Science', students: 32, labsAssigned: 5 },
    { id: 2, name: 'Grade 8 Mathematics', students: 28, labsAssigned: 3 },
  ]);

  const [assignments, setAssignments] = useState([
    { id: 1, lab: 'Photosynthesis', class: 'Grade 7 Science', dueDate: '2026-07-15', completed: 24, total: 32 },
    { id: 2, lab: 'Water Cycle', class: 'Grade 7 Science', dueDate: '2026-07-20', completed: 12, total: 32 },
  ]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <FaChartLine /> Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          <FaChalkboardUser /> My Classes
        </button>
        <button
          className={`tab-button ${activeTab === 'assignments' ? 'active' : ''}`}
          onClick={() => setActiveTab('assignments')}
        >
          <FaBook /> Assignments
        </button>
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <FaChalkboardUser className="stat-icon" />
              <div>
                <p className="stat-label">Total Classes</p>
                <p className="stat-value">2</p>
              </div>
            </div>
            <div className="stat-card">
              <FaUsers className="stat-icon" />
              <div>
                <p className="stat-label">Total Students</p>
                <p className="stat-value">60</p>
              </div>
            </div>
            <div className="stat-card">
              <FaBook className="stat-icon" />
              <div>
                <p className="stat-label">Active Assignments</p>
                <p className="stat-value">8</p>
              </div>
            </div>
            <div className="stat-card">
              <FaChartLine className="stat-icon" />
              <div>
                <p className="stat-label">Avg Completion</p>
                <p className="stat-value">85%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Classes */}
      {activeTab === 'classes' && (
        <div className="dashboard-content">
          <div className="section-header">
            <h2>My Classes</h2>
            <button className="btn btn-primary">+ New Class</button>
          </div>
          <div className="classes-grid">
            {classes.map(cls => (
              <div key={cls.id} className="class-card">
                <h3>{cls.name}</h3>
                <div className="class-info">
                  <p><FaUsers /> {cls.students} Students</p>
                  <p><FaBook /> {cls.labsAssigned} Labs Assigned</p>
                </div>
                <div className="class-actions">
                  <button className="btn btn-secondary">Manage</button>
                  <button className="btn btn-secondary">View Progress</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assignments */}
      {activeTab === 'assignments' && (
        <div className="dashboard-content">
          <div className="section-header">
            <h2>Lab Assignments</h2>
            <button className="btn btn-primary">+ New Assignment</button>
          </div>
          <div className="assignments-list">
            {assignments.map(assignment => (
              <div key={assignment.id} className="assignment-item">
                <div className="assignment-info">
                  <h4>{assignment.lab}</h4>
                  <p className="assignment-class">{assignment.class}</p>
                  <p className="assignment-due">Due: {assignment.dueDate}</p>
                </div>
                <div className="assignment-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${(assignment.completed / assignment.total) * 100}%` }}
                    ></div>
                  </div>
                  <p className="progress-text">
                    {assignment.completed}/{assignment.total} completed
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LearnerDashboard({ user, activeTab, setActiveTab }) {
  const [enrolledLabs, setEnrolledLabs] = useState([
    { id: 1, name: 'Photosynthesis', progress: 75, lastAccessed: '2 hours ago' },
    { id: 2, name: 'Water Cycle', progress: 45, lastAccessed: '1 day ago' },
  ]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Learner Dashboard</h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <FaChartLine /> Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'myLabs' ? 'active' : ''}`}
          onClick={() => setActiveTab('myLabs')}
        >
          <FaBook /> My Labs
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <FaBook className="stat-icon" />
              <div>
                <p className="stat-label">Enrolled Labs</p>
                <p className="stat-value">2</p>
              </div>
            </div>
            <div className="stat-card">
              <FaChartLine className="stat-icon" />
              <div>
                <p className="stat-label">Avg Progress</p>
                <p className="stat-value">60%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'myLabs' && (
        <div className="dashboard-content">
          <h2>My Enrolled Labs</h2>
          <div className="labs-grid">
            {enrolledLabs.map(lab => (
              <div key={lab.id} className="lab-card">
                <h3>{lab.name}</h3>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${lab.progress}%` }}></div>
                </div>
                <p className="progress-text">{lab.progress}% Complete</p>
                <p className="last-accessed">Last accessed: {lab.lastAccessed}</p>
                <button className="btn btn-primary">Continue Learning</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SchoolDashboard;

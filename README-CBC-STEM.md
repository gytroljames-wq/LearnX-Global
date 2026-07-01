# LearnX Global Virtual Lab - CBC-Aligned STEM Platform

## 🎓 Overview

LearnX Global Virtual Lab is a comprehensive STEM education platform aligned with the Competency-Based Curriculum (CBC) standards. It provides interactive virtual laboratories with simulations, videos, and quizzes for students across four educational levels.

## 📚 Educational Levels

The platform is structured around four CBC-aligned school levels:

### 1. **Pre Primary School** (PP1 - PP2)
- 6 interactive labs
- Subjects: Early Science, Early Numeracy, Early Technology
- Focus: Foundation building with visual and hands-on learning

### 2. **Primary School** (Grade 1 - Grade 6)
- 34 comprehensive labs
- Subjects: Science & Technology, Mathematics, Digital Literacy
- Focus: Core STEM concepts with practical applications

### 3. **Junior School** (Grade 7 - Grade 9)
- 44 intermediate labs
- Subjects: Physics, Chemistry, Biology, Computer Science
- Focus: Deeper scientific understanding and problem-solving

### 4. **Senior School** (Grade 10 - Grade 12)
- 40 advanced labs
- Subjects: Physics, Chemistry, Biology, Advanced Computing
- Focus: Exam preparation and advanced concepts

## 💰 Subscription Plans

### 1. Basic Account (Free)
- **Price**: Free
- **Access**: 2 free labs from Pre-Primary
- **Features**:
  - View videos and quizzes
  - Basic progress tracking
  - Community access
- **Limitations**:
  - No simulations
  - No certificates
  - No teacher support
  - Limited to 2 labs only

### 2. Premium School
- **Price**: Custom (Contact for pricing)
- **Access**: All 150+ labs across all levels
- **Users**: Teachers and Learners
- **Features**:
  - Unlimited simulations, videos, and quizzes
  - Teacher dashboard with class management
  - Learner management system
  - Class organization and real-time collaboration
  - Progress analytics and reporting
  - Certificate generation
  - Dedicated support
  - Admin controls
  - Custom branding options
- **Use Case**: Schools, colleges, and educational institutions

### 3. Premium Individual
- **Price**: Custom (Contact for pricing)
- **Access**: All 150+ labs
- **User**: Individual Student
- **Features**:
  - Self-paced learning paths
  - Personalized recommendations
  - All simulations, videos, and quizzes
  - Progress tracking
  - Certificates upon completion
  - Mobile access
  - Lifetime access to completed courses
  - Email support
- **Use Case**: Individual learners learning at their own pace

## 🏫 School Account Features

### Teacher Dashboard
- Create and manage multiple classes
- Assign labs to specific groups
- Track individual student progress
- View completion rates and scores
- Generate performance reports
- Real-time collaboration monitoring
- Manage assignments and due dates

### Learner Dashboard (School)
- View enrolled labs
- Track progress in real-time
- Participate in class assignments
- Collaborate with classmates
- Complete quizzes and simulations
- Access teacher feedback

## 👤 Individual Learner Features

### Self-Paced Learning
- Choose your own learning level (Pre-Primary through Senior School)
- Create personalized learning paths
- Progress through content at your own pace
- Track personal learning journey
- Receive personalized course recommendations

### Learning Resources
Each lab includes three types of resources:

#### Simulations
- Interactive virtual experiments
- Real-time data collection
- Hands-on learning experience
- Experiment variations and exploration
- Duration: 15-25 minutes per simulation

#### Videos
- Concept explanations
- Step-by-step demonstrations
- Expert narration
- Subtitles available
- Duration: 6-15 minutes per video

#### Quizzes
- Knowledge assessment
- Multiple choice questions
- Instant feedback
- Progress tracking
- Questions: 8-15 per quiz

## 🔧 Technical Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router 6.20.0
- **Styling**: Tailwind CSS 3.3.0
- **Charts**: Recharts 2.10.0
- **Icons**: React Icons 4.12.0
- **HTTP Client**: Axios 1.6.0
- **State Management**: React Context API

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── Navbar.css
│   └── Footer.js
├── context/
│   └── AuthContext.js          # User authentication state
├── data/
│   ├── cbcCurriculum.js         # Curriculum data structure
│   ├── labResources.js          # Lab simulations, videos, quizzes
│   └── subscriptionPlans.js     # Subscription plan details
├── pages/
│   ├── Home.js
│   ├── SelectSchoolLevel.js     # Level selection interface
│   ├── CurriculumView.js        # Subject and lab browsing
│   ├── Pricing.js
│   ├── SchoolDashboard.js       # Teacher & Learner dashboards
│   └── IndividualLearnerDashboard.js
├── styles/
│   ├── SelectLevel.css
│   ├── CurriculumView.css
│   ├── Dashboard.css
│   └── Pricing.css
└── App.js
```

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/LearnX-Global.git

# Navigate to the project
cd LearnX-Global

# Switch to the feature branch
git checkout feature/cbc-stem-platform

# Install dependencies
npm install

# Start the development server
npm start
```

### Available Routes

- `/` - Home page
- `/pricing` - Subscription plans
- `/select-level` - Choose educational level
- `/curriculum/:levelId` - View curriculum and labs
- `/school-dashboard` - School account dashboard (Teacher/Learner)
- `/learner-dashboard` - Individual learner dashboard

## 🎯 Key Features

### 1. CBC-Aligned Curriculum
- Content mapped to national CBC standards
- Organized by school levels
- Multiple subjects per level
- Progressive difficulty increase

### 2. Interactive Learning
- Virtual simulations for hands-on learning
- Educational videos with narration
- Assessment quizzes with immediate feedback
- Progress tracking and analytics

### 3. Flexible Account Management
- Multiple account types
- Different roles (Teacher, Learner, Student)
- Customized dashboards for each role
- Scalable for institutions

### 4. Responsive Design
- Mobile-friendly interface
- Tablet optimization
- Desktop full experience
- Cross-browser compatibility

## 📊 Lab Resources Summary

| Resource Type | Purpose | Average Duration | Assessment |
|---|---|---|---|
| Simulation | Hands-on experiment | 15-25 mins | Observation-based |
| Video | Concept learning | 6-15 mins | Optional |
| Quiz | Knowledge check | 10-20 mins | Scored |

## 🎓 Learning Outcomes

### Pre-Primary
- Color and material recognition
- Basic shape identification
- Sound and sensory exploration

### Primary
- Photosynthesis and water cycle
- Human body systems
- Basic electricity and forces
- Fractions and geometry
- Introduction to coding

### Junior
- Newton's Laws and motion
- Chemical reactions and states of matter
- Cell structure and genetics
- Programming fundamentals

### Senior
- Thermodynamics and quantum physics
- Organic chemistry and electrochemistry
- Photosynthesis and human physiology
- Full-stack development and AI basics

## 🔐 Authentication & Authorization

- Account type-based access control
- Role-based dashboards
- School-specific content isolation
- Session management
- Secure subscription verification

## 📝 Future Enhancements

- Backend API integration
- Real-time collaboration features
- Advanced analytics and reporting
- Mobile application
- AR/VR simulation capabilities
- AI-powered personalized learning paths
- Integration with learning management systems (LMS)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For support, contact:
- Email: support@learnxglobal.com
- Website: www.learnxglobal.com

## 📄 License

MIT License - See LICENSE file for details

## 🎉 Credits

Built with React, Tailwind CSS, and a passion for education!


# Undergraduation CRM Dashboard

A comprehensive internal CRM dashboard for managing student interactions on the undergraduation.com platform. This dashboard provides a centralized view of each student's journey, engagement tracking, communication history, and application progress.

## 🚀 Features

### Student Management
- **Student Directory**: Table view with advanced filtering and search capabilities
- **Individual Profiles**: Detailed student profiles with interaction timelines
- **Application Progress**: Visual progress tracking based on application stages
- **AI Student Summaries**: Automated insights and recommendations for each student
- **Student Insights**: AI-powered summaries and engagement analytics

### Communication Tools
- **Communication Log**: Track all emails, calls, SMS, and meetings
- **Follow-up Management**: Schedule and track follow-up communications
- **Internal Notes**: Add, edit, and manage internal team notes
- **Communication Analytics**: Monitor communication effectiveness

### Dashboard & Analytics
- **Overview Dashboard**: Key metrics and statistics
- **Quick Filters**: "Students not contacted in 7 days", "High intent", "Needs essay help"
- **Engagement Tracking**: Monitor student activity and platform usage
- **Progress Visualization**: Charts and graphs for data insights

### Task Management
- **Task Creation**: Create and assign tasks to team members
- **Task Tracking**: Monitor task progress and completion status
- **Priority Management**: Set and track task priorities (urgent, high, medium, low)
- **Due Date Tracking**: Track deadlines and overdue tasks
- **Student-Specific Tasks**: Link tasks to specific students

### Admin Features
- **Role-based Access**: Different permission levels for team members
- **Task Management**: Assign and track tasks
- **Notification System**: Real-time alerts and reminders
- **Settings Management**: Configure integrations and preferences

## 🛠 Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Email Service**: Customer.io integration
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project
- Customer.io account (optional)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/undergraduation-crm.git
cd undergraduation-crm
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Customer.io Configuration (Optional)
CUSTOMERIO_SITE_ID=your_site_id
CUSTOMERIO_API_KEY=your_api_key
```

### 4. Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication and Firestore Database
3. Add your domain to authorized domains in Firebase Auth settings
4. Copy your Firebase configuration to `.env.local`
5. Create a demo user with email: `demo@gmail.com` and password: `demo`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Demo Login

For demonstration purposes, you can use:
- **Email**: `demo@gmail.com`
- **Password**: `demo`

Or any email/password combination as the authentication is configured for demo purposes.

## 🎥 Demo

### Demo Video
A comprehensive demo video showcasing all features is available at: [Demo Video Link]

### Live Demo Features
1. **Dashboard Overview**: Key metrics, charts, and quick filters
2. **Student Management**: Search, filter, and view detailed student profiles
3. **AI Student Summaries**: Automated insights and recommendations
4. **Communication Tools**: Multi-channel communication tracking
5. **Task Management**: Create, assign, and track team tasks
6. **Settings**: Account management and integrations

### Key Demo Points
- ✅ Complete student lifecycle management
- ✅ AI-powered insights and recommendations
- ✅ Professional task management system
- ✅ Multi-channel communication tracking
- ✅ Real-time analytics and reporting
- ✅ Responsive design for all devices

## 📁 Project Structure

```
undergraduation-crm/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── students/           # Student pages
│   │   ├── communications/     # Communication pages
│   │   └── settings/           # Settings pages
│   ├── components/             # React components
│   │   ├── AuthProvider.tsx    # Authentication context
│   │   ├── Layout.tsx          # Main layout component
│   │   ├── Dashboard.tsx       # Dashboard overview
│   │   ├── StudentDirectory.tsx # Student listing
│   │   ├── StudentProfile.tsx  # Individual student view
│   │   └── Communications.tsx  # Communication management
│   ├── lib/
│   │   └── firebase.ts         # Firebase configuration
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── public/                     # Static assets
└── README.md
```

## 🔧 Configuration

### Firebase Setup

1. **Authentication**: Enable Email/Password authentication
2. **Firestore**: Create collections for:
   - `students` - Student profiles and data
   - `interactions` - Student activity logs
   - `communications` - Communication history
   - `notes` - Internal team notes
   - `tasks` - Task management
   - `admins` - Admin user management

### Customer.io Integration

1. Create a Customer.io account
2. Get your Site ID and API Key
3. Add credentials to `.env.local`
4. Configure webhook endpoints for email tracking

## 📊 Data Models

### Student
```typescript
interface Student {
  id: string;
  name: string;
  email: string;
  phone?: string;
  grade: string;
  country: string;
  applicationStatus: 'Exploring' | 'Shortlisting' | 'Applying' | 'Submitted';
  lastActive: Date;
  // ... additional fields
}
```

### Communication
```typescript
interface Communication {
  id: string;
  studentId: string;
  type: 'email' | 'sms' | 'call' | 'meeting';
  direction: 'inbound' | 'outbound';
  content: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  // ... additional fields
}
```

## 🎯 Key Features Explained

### Student Directory
- Advanced search and filtering
- Real-time status updates
- Bulk actions and export capabilities
- Quick access to student profiles

### Individual Student Profiles
- Complete interaction timeline
- Communication history
- Internal notes and tags
- Application progress tracking
- AI-powered insights with engagement analysis
- Automated recommendations and next steps

### Communication Management
- Multi-channel communication tracking
- Automated follow-up scheduling
- Communication templates
- Performance analytics

### Dashboard Analytics
- Real-time metrics and KPIs
- Engagement trend analysis
- Geographic distribution
- Application stage progression

## 🔐 Security

- Firebase Authentication for secure access
- Role-based permissions
- Data encryption in transit and at rest
- Secure API endpoints
- Input validation and sanitization

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Heroku

## 📈 Performance

- Server-side rendering with Next.js
- Optimized bundle size
- Lazy loading for components
- Efficient data fetching
- Caching strategies

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/me` - Get current user

### Student Endpoints
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student details
- `PUT /api/students/:id` - Update student
- `POST /api/students` - Create new student

### Communication Endpoints
- `GET /api/communications` - List communications
- `POST /api/communications` - Send communication
- `PUT /api/communications/:id` - Update communication

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Updates

### Version 1.0.0
- Initial release
- Core CRM functionality
- Student management
- Communication tracking
- Dashboard analytics

### Planned Features
- Advanced AI insights
- Mobile app
- API integrations
- Advanced reporting
- Workflow automation

---

**Note**: This is a demonstration project for the Undergraduation.com technical task. The application includes mock data and simulated functionality for development and testing purposes.
# NotifyMe

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-98.1%25-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=for-the-badge&logo=react)
![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=for-the-badge&logo=next.js)
![Express](https://img.shields.io/badge/Express-5.2.1-green?style=for-the-badge&logo=express)

**Intelligent AI-Powered Notification Management System**

[Features](#features) • [Architecture](#architecture) • [Getting Started](#getting-started) • [Tech Stack](#tech-stack) • [API Documentation](#api-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [System Workflow](#system-workflow)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**NotifyMe** is an advanced notification management system powered by AI and LLMs (Large Language Models). It intelligently processes, categorizes, and tracks notifications with real-time updates. The system utilizes cutting-edge technologies including LangChain, Groq AI, and Google Generative AI to provide smart notification handling and job tracking capabilities.

---

## ✨ Features

- 🤖 **AI-Powered Notifications** - Intelligent notification processing using LLMs
- 🔐 **Secure Authentication** - JWT-based authentication with bcrypt password hashing
- 👤 **User Management** - Comprehensive user profile and account management
- 📊 **Job Tracking** - Real-time job status tracking and monitoring
- 🔄 **Real-time Updates** - WebSocket integration for live notifications
- 💾 **Database Integration** - PostgreSQL with Prisma ORM for robust data management
- 🌐 **CORS & Security** - Secure cross-origin requests with CORS middleware
- 📱 **Responsive UI** - Modern React/Next.js frontend with Tailwind CSS
- 🔗 **Web Scraping** - Puppeteer integration for dynamic content extraction

---

## 🏗️ Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────────┐
│                     NotifyMe System                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐         ┌──────────────────┐                 │
│  │  Frontend    │         │   Backend API    │                 │
│  │  (Next.js)   │◄───────►│   (Express.js)   │                 │
│  └──────────────┘         └──────────────────┘                 │
│                                   │                              │
│                    ┌──────────────┼──────────────┐              │
│                    │              │              │              │
│              ┌─────▼──┐    ┌─────▼──┐    ┌─────▼──┐           │
│              │ WebSocket  │    │  Routes   │    │ Controllers│
│              └──────────┘    └──────────┘    └──────────┘           │
│                    │                    │                           │
│         ┌──────────▼──────────┐    ┌────▼──────────┐              │
│         │  Prisma ORM        │    │  Services      │              │
│         │  (PostgreSQL)       │    │  (AI/Logic)    │              │
│         └────────────────────┘    └────────────────┘              │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   LangChain  │  │  Groq API    │  │  Google AI   │           │
│  │   Integration│  │  Integration │  │  Integration │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                   │
└──────────────────���────────────────────���─────────────────────────┘
```

---

## 📊 System Workflow

```mermaid
graph TD
    A[User Submits Notification] --> B{Authentication Check}
    B -->|Valid| C[Process Notification]
    B -->|Invalid| D[Return 401 Error]
    
    C --> E{Determine Notification Type}
    E -->|Real-time| F[WebSocket Broadcast]
    E -->|Job Tracking| G[Store in Database]
    E -->|AI Processing| H[LLM Analysis]
    
    F --> I[Update User Dashboard]
    G --> J[Job Status Management]
    H --> K[Categorize & Enrich Data]
    
    J --> L{Track Job Progress}
    L -->|Completed| M[Send Completion Notification]
    L -->|In Progress| N[Send Update Notification]
    
    K --> O[Store in PostgreSQL]
    M --> P[User Receives Notification]
    N --> P
    
    I --> P
    O --> Q[Notification Logged]
    P --> R[End]
    Q --> R
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.1.1 | React Framework |
| **React** | 19.2.3 | UI Library |
| **TypeScript** | 5.x | Type Safety |
| **Tailwind CSS** | 4.1.18 | Styling |
| **Framer Motion** | 12.26.2 | Animations |
| **Lucide React** | 0.562.0 | Icons |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Express.js** | 5.2.1 | Web Framework |
| **TypeScript** | 5.9.3 | Type Safety |
| **Prisma** | 7.2.0 | ORM |
| **PostgreSQL** | Latest | Database |
| **JWT** | 9.0.3 | Authentication |
| **bcrypt** | 6.0.0 | Password Hashing |
| **WebSocket (ws)** | 8.19.0 | Real-time Communication |

### AI & ML Integration
| Technology | Version | Purpose |
|-----------|---------|---------|
| **LangChain** | 1.2.7 | AI Orchestration |
| **Groq SDK** | 0.37.0 | AI API Integration |
| **Google Generative AI** | 2.1.7 | AI Models |

### Utilities
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Puppeteer** | 24.37.3 | Web Scraping |
| **Axios** | 1.13.2 | HTTP Requests |
| **Cheerio** | 1.2.0 | HTML Parsing |
| **CORS** | 2.8.5 | Cross-Origin Support |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)
- Git

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/Swayamhp/notifyme.git
cd notifyme
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration:
# DATABASE_URL=postgresql://user:password@localhost:5432/notifyme
# JWT_SECRET=your_secret_key
# GROQ_API_KEY=your_groq_api_key
# GOOGLE_AI_API_KEY=your_google_ai_key

# Setup Prisma
npm run prisma:generate
npm run prisma:migrate

# Start development server
npm run dev
```

#### 3. Frontend Setup

```bash
cd ../my-app

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your configuration:
# NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Start development server
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3001
- **Backend**: http://localhost:3000

---

## 📁 Project Structure

```
notifyme/
├── backend/                          # Express.js Backend
│   ├── src/
│   │   ├── config/                   # Configuration files
│   │   ├── controllers/              # Route controllers
│   │   ├── middleware/               # Custom middleware
│   │   ├── routes/                   # API routes
│   │   │   ├── auth.routes.ts        # Authentication endpoints
│   │   │   ├── user.routes.ts        # User management endpoints
│   │   │   ├── ai.routes.ts          # AI processing endpoints
│   │   │   └── track_job.routes.ts   # Job tracking endpoints
│   │   ├── services/                 # Business logic
│   │   ├── utils/                    # Utility functions
│   │   └── websocket/                # WebSocket handlers
│   │       └── agent.socket.ts       # Agent socket management
│   ├── prisma/                       # Prisma schema
│   ├── lib/                          # Library utilities
│   ├── package.json                  # Dependencies
│   ├── tsconfig.json                 # TypeScript config
│   └── script.ts                     # Entry point
│
├── my-app/                           # Next.js Frontend
│   ├── app/                          # App directory
│   ├── components/                   # React components
│   ├── lib/                          # Frontend utilities
│   ├── public/                       # Static assets
│   ├── package.json                  # Dependencies
│   ├── tsconfig.json                 # TypeScript config
│   └── tailwind.config.ts            # Tailwind configuration
│
└── README.md                         # Project documentation
```

---

## 🔌 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secure_password",
  "name": "John Doe"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secure_password"
}

Response: { token, user }
```

### User Endpoints

#### Get User Profile
```http
GET /api/user/profile
Authorization: Bearer <token>
```

#### Update User Profile
```http
PUT /api/user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "preferences": { ... }
}
```

### AI Processing Endpoints

#### Process Notification
```http
POST /api/ai/process
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "notification content",
  "type": "notification_type"
}
```

### Job Tracking Endpoints

#### Create Job
```http
POST /api/jobs/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Job Title",
  "description": "Job Description"
}
```

#### Get Job Status
```http
GET /api/jobs/:jobId
Authorization: Bearer <token>
```

#### Update Job Status
```http
PUT /api/jobs/:jobId
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "progress": 100
}
```

### WebSocket Events

#### Connect to Real-time Updates
```javascript
const ws = new WebSocket('ws://localhost:3000');

ws.onopen = () => {
  ws.send(JSON.stringify({
    type: 'subscribe',
    userId: 'user_id'
  }));
};

ws.onmessage = (event) => {
  const notification = JSON.parse(event.data);
  console.log('Received:', notification);
};
```

---

## 🔒 Security Features

- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Password Hashing** - bcrypt for secure password storage
- ✅ **CORS Protection** - Restricted to authorized origins
- ✅ **Input Validation** - Server-side validation for all inputs
- ✅ **SQL Injection Prevention** - Prisma ORM protection
- ✅ **Cookie Security** - Secure cookie parsing and management

---

## 📈 Performance Optimizations

- **Database Indexing** - Optimized Prisma queries
- **WebSocket Efficiency** - Real-time communication without polling
- **Caching Strategy** - Intelligent data caching
- **Code Splitting** - Next.js automatic code splitting
- **Lazy Loading** - Component-level lazy loading

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Coding Standards

- Follow TypeScript best practices
- Ensure all code is properly typed
- Write meaningful commit messages
- Add tests for new features
- Keep documentation updated

---

## 🐛 Troubleshooting

### Common Issues

**Issue: PostgreSQL Connection Failed**
```bash
# Check PostgreSQL is running
pg_isready

# Verify DATABASE_URL in .env
echo $DATABASE_URL
```

**Issue: WebSocket Connection Refused**
```bash
# Ensure backend is running on port 3000
lsof -i :3000

# Check WebSocket configuration in backend
```

**Issue: CORS Errors**
```
# Update CORS origins in backend/script.ts
origin: ['http://localhost:3001', 'your-frontend-url'],
```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/)
- [Prisma Documentation](https://www.prisma.io/)
- [LangChain Documentation](https://js.langchain.com/)
- [WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)

---

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Swayam HP**
- GitHub: [@Swayamhp](https://github.com/Swayamhp)
- Repository: [NotifyMe](https://github.com/Swayamhp/notifyme)

---

## 🌟 Show Your Support

Give a ⭐️ if this project helped you! Your support means a lot to us.

---

<div align="center">

**Built with ❤️ using TypeScript, React, and Express.js**

[⬆ Back to Top](#notifyme)

</div>

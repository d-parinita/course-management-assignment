# Tattvera - Course Management Platform

A full-stack course management application built with **Next.js** on the frontend and **Express.js** with **MongoDB** on the backend. This platform allows users to browse courses, apply for courses, create and manage their own courses, and track applications.

---

## 🚀 Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.4 | React framework with App Router |
| React | 19.2.3 | UI library |
| Tailwind CSS | 4.x | Utility-first CSS framework |
| Axios | 1.13.2 | HTTP client for API requests |
| Lucide React | 0.562.0 | Icon library |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Express.js | 5.2.1 | Node.js web framework |
| MongoDB/Mongoose | 9.1.5 | Database & ODM |
| JWT | 9.0.3 | Authentication tokens |
| Bcrypt | 6.0.0 | Password hashing |
| CORS | 2.8.5 | Cross-origin resource sharing |
| dotenv | 17.2.3 | Environment variables |

---

## 📁 Project Structure

```
tattvera/
├── backend/                    # Express.js API Server
│   ├── controllers/            # Request handlers
│   │   ├── authController.js   # Authentication logic
│   │   └── courseController.js # Course management logic
│   ├── middlewares/            # Express middlewares
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/                 # Mongoose schemas
│   │   ├── user.js             # User model
│   │   └── course.js           # Course model
│   ├── routes/                 # API route definitions
│   │   ├── auth.js             # Auth routes (/api/auth)
│   │   └── courses.js          # Course routes (/api/courses)
│   ├── app.js                  # Server entry point
│   ├── package.json            # Backend dependencies
│   └── .env                    # Environment variables
│
├── frontend/                   # Next.js Application
│   ├── src/
│   │   ├── app/                # Next.js App Router pages
│   │   │   ├── page.js         # Home page
│   │   │   ├── layout.js       # Root layout
│   │   │   ├── globals.css     # Global styles
│   │   │   ├── login/          # Login page
│   │   │   ├── signup/         # Signup page
│   │   │   ├── courses/        # All courses page
│   │   │   ├── dashboard/      # User dashboard
│   │   │   └── my-courses/     # User's created courses
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # React context providers
│   │   │   └── AuthContext.js  # Authentication context
│   │   ├── services/           # API service layer
│   │   └── common/             # Shared utilities
│   ├── public/                 # Static assets
│   ├── package.json            # Frontend dependencies
│   └── .env                    # Environment variables
│
└── README.md                   # This file
```

---

## 🔧 Installation & Setup

### Prerequisites
- **Node.js** v18+ 
- **npm** v9+
- **MongoDB** (local installation or MongoDB Atlas)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd tattvera
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
# Create a .env file with the following variables:
```

**Backend `.env` file:**
```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/tattvera
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
# Create a .env file with the following variables:
```

**Frontend `.env` file:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## ▶️ Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
The backend server will start on `http://localhost:8000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will be available at `http://localhost:3000`

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/signin` | User login | No |

### Courses
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/courses/public` | Get all courses | No |
| POST | `/api/courses/apply/:courseId` | Apply to a course | No |
| GET | `/api/courses/my-courses` | Get user's created courses | Yes |
| GET | `/api/courses/my-applicants` | Get applicants for user's courses | Yes |
| GET | `/api/courses/my-applications` | Get courses user applied to | Yes |
| POST | `/api/courses` | Create a new course | Yes |
| PUT | `/api/courses/:id` | Update a course | Yes |
| DELETE | `/api/courses/:id` | Delete a course | Yes |

---

## ✨ Features

### 🔐 Authentication
- User registration with secure password hashing
- JWT-based authentication
- Protected routes and API endpoints

### 📚 Course Management
- **Browse Courses** - View all available courses
- **Apply to Courses** - Submit applications to courses
- **Create Courses** - Authenticated users can create new courses
- **Manage Courses** - Edit and delete your own courses
- **View Applicants** - See who applied to your courses
- **Track Applications** - View courses you've applied to

### 🎨 User Interface
- Modern, responsive design with Tailwind CSS
- Clean component-based architecture
- Smooth animations and transitions
- Dark mode support

---

## 🛠️ Development

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Backend Scripts
```bash
npm start        # Start server with nodemon (auto-reload)
```

---

## 📦 Dependencies

### Frontend
- **next** - React framework
- **react** & **react-dom** - UI library
- **axios** - HTTP client
- **lucide-react** - Icons
- **tailwindcss** - CSS framework

### Backend
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT handling
- **bcrypt** - Password hashing
- **cors** - CORS middleware
- **dotenv** - Environment variables
- **nodemon** - Development auto-reload

---

## 🔒 Environment Variables

### Backend
| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `8000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/tattvera` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key` |

### Frontend
| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000` |

---

## 📝 License

This project is licensed under the ISC License.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

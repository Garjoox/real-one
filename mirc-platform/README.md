# MIRC Platform - Mudug Insight Research Center

A comprehensive research management platform for the Mudug Insight Research Center (MIRC), featuring publications, projects, team management, events, news, careers, and data insights.

## 🏗️ Architecture

This is a full-stack application consisting of:

- **Backend**: Django REST Framework with PostgreSQL
- **Frontend**: React with Vite, Tailwind CSS, and React Query

## 📋 Features

### Research Management
- **Research Areas**: Organize and categorize research domains
- **Publications**: Manage research papers, reports, policy briefs, books, and working papers
- **Projects**: Track ongoing and completed research projects with status, budget, and team assignments
- **Team**: Manage researchers and staff with profiles and roles

### Content & Communication
- **Events**: Schedule and manage conferences, seminars, and workshops
- **News**: Publish research updates, announcements, and opinion pieces
- **Contact**: Handle contact messages and newsletter subscriptions
- **Careers**: Post job openings and manage applications

### Analytics & Insights
- **Dashboard**: Real-time statistics on publications, projects, researchers, and downloads
- **Data Insights**: Interactive charts and visualizations

### User Management
- **Authentication**: JWT-based authentication with role-based access control
- **User Roles**: Super Admin, Research Director, Researcher, Editor
- **Profile Management**: Update user profiles and information

### Internationalization
- **Multi-language Support**: English, Somali, Arabic
- **Theme Support**: Light and dark mode

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 18+
- PostgreSQL 12+
- pip (Python package manager)
- npm or yarn (Node package manager)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

6. Create a superuser:
```bash
python manage.py createsuperuser
```

7. Run the development server:
```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000/api`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your API URL
```

4. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
mirc-platform/
├── backend/
│   ├── apps/
│   │   ├── users/           # User authentication and management
│   │   ├── research_areas/  # Research area management
│   │   ├── publications/    # Publication management
│   │   ├── projects/        # Project management
│   │   ├── team/            # Team member management
│   │   ├── events/          # Event management
│   │   ├── news/            # News and articles
│   │   ├── careers/         # Job postings and applications
│   │   ├── contact/         # Contact messages and settings
│   │   └── dashboard/       # Analytics and statistics
│   ├── mirc/                # Django project settings
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/      # Reusable components (Header, Footer)
    │   ├── contexts/        # React contexts (Auth, Language, Theme)
    │   ├── layouts/         # Page layouts
    │   ├── lib/             # Utilities (axios, utils)
    │   ├── pages/           # Page components
    │   └── main.jsx
    ├── package.json
    ├── tailwind.config.js
    └── .env.example
```

## 🔧 API Documentation

Once the backend is running, access the interactive API documentation:

- **Swagger UI**: `http://localhost:8000/api/docs/`
- **ReDoc**: `http://localhost:8000/api/redoc/`
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`

## 🗄️ Database Models

### Core Models
- **User**: Custom user model with roles and profile information
- **ResearchArea**: Research domains and categories
- **Publication**: Research papers, reports, books with authors and metadata
- **Project**: Research projects with team members and status tracking
- **TeamMember**: Staff and researcher profiles
- **Event**: Conferences, seminars, workshops
- **News**: Articles and updates with tags and comments
- **Career**: Job postings with application tracking
- **ContactMessage**: Contact form submissions
- **Subscriber**: Newsletter subscriptions
- **WebsiteSettings**: Site configuration

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Login**: POST `/api/auth/login/` - Returns access and refresh tokens
2. **Refresh**: POST `/api/auth/token/refresh/` - Refresh access token
3. **Register**: POST `/api/auth/register/` - Create new user account
4. **Profile**: GET `/api/auth/profile/` - Get current user profile

Include the access token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## 🎨 Frontend Technologies

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **TanStack Query**: Data fetching and caching
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Recharts**: Chart library for data visualization
- **Lucide React**: Icon library
- **i18next**: Internationalization framework

## 🔧 Backend Technologies

- **Django 5**: Web framework
- **Django REST Framework**: API framework
- **PostgreSQL**: Database
- **JWT**: Authentication tokens
- **Django CORS Headers**: CORS support
- **Django Filter**: Query filtering
- **Django CKEditor**: Rich text editor
- **Django Taggit**: Tagging system
- **DRF Spectacular**: OpenAPI schema generation
- **Celery**: Task queue (optional)
- **Redis**: Cache and message broker (optional)

## 🚀 Deployment

### Backend Deployment

1. Set `DEBUG=False` in `.env`
2. Configure production database
3. Set `ALLOWED_HOSTS` to your domain
4. Generate static files:
```bash
python manage.py collectstatic
```
5. Use Gunicorn as WSGI server:
```bash
gunicorn mirc.wsgi:application
```

### Frontend Deployment

1. Build for production:
```bash
npm run build
```
2. Deploy the `dist/` folder to your web server

## 📝 Environment Variables

### Backend (.env)
```
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=yourdomain.com
DB_NAME=mirc_db
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
CORS_ALLOWED_ORIGINS=https://yourdomain.com
JWT_ACCESS_TOKEN_LIFETIME=60
JWT_REFRESH_TOKEN_LIFETIME=1440
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-email-password
```

### Frontend (.env)
```
VITE_API_URL=https://yourdomain.com/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

Mudug Insight Research Center (MIRC)

## 📞 Contact

- Email: info@mirc.org
- Phone: +252 123 456 789
- Address: Galkacyo, Mudug, Somalia

## 🙏 Acknowledgments

- Built for the Mudug Insight Research Center
- Dedicated to advancing knowledge and development in the region

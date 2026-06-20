# 🌟 MIRC Platform - Mudug Insight Research Center

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django" />
  <img src="https://img.shields.io/badge/django%20rest-ff1709?style=for-the-badge&logo=django&logoColor=white" alt="DRF" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License" />
</p>

A comprehensive, state-of-the-art research management platform designed for the **Mudug Insight Research Center (MIRC)**. This repository hosts both the robust backend API and the rich interactive frontend dashboard, enabling seamless research administration, data visualization, multi-lingual publication sharing, and community engagement.

---

## 🏗️ Architecture Overview

The MIRC Platform is built on a modern decoupled architecture:

```mermaid
graph TD
    User([User Browser]) <--> |React / Tailwind CSS| Frontend[Vite Frontend Client]
    Frontend <--> |Axios & React Query / JSON Web Tokens| Backend[Django REST Framework]
    Backend <--> |Django ORM| Database[(PostgreSQL / SQLite)]
```

- **Frontend**: A highly responsive React SPA powered by **Vite** and **Tailwind CSS**. It manages client state with **React Query** and client-side routing using **React Router**.
- **Backend**: A RESTful API built on **Django 5** and **Django REST Framework (DRF)**. Features integrated JWT authentication, automated OpenAPI documentation, search/filtering capabilities, and customizable settings.

---

## 📋 Core Features

### 🔍 Research Management
- **Research Areas**: Categorize complex research projects into distinct domains.
- **Publications**: Categorized repository for research papers, books, policy briefs, and reports.
- **Projects**: Lifecycle management of research projects (track budget, team assignments, and progress).
- **Team Bios**: Custom profiles and directory for researchers, staff, and directors.

### 📰 Content & Announcements
- **Events**: Schedule and coordinate workshops, webinars, and conferences.
- **News**: Blog posts, regional updates, and opinion pieces with tags and commenting.
- **Careers**: Active job postings, internship opportunities, and candidate applications.
- **Contact Forms & Newsletters**: Directly handle enquiries and automated newsletter subscription.

### 📊 Insights & Administration
- **Interactive Dashboards**: Real-time stats showing publications, downloads, active projects, and staff counts.
- **Role-Based Access Control (RBAC)**: Fine-grained permissions for *Super Admins*, *Research Directors*, *Researchers*, and *Editors*.
- **Internationalization (i18n)**: Out-of-the-box support for English, Somali, and Arabic.
- **Dark/Light Theme**: Seamless dynamic system-wide theme switching.

---

## 📂 Repository Structure

```
.
├── .gitignore
├── README.md                  # Root README
└── mirc-platform/             # Monorepo containing frontend and backend
    ├── backend/               # Django REST API
    │   ├── apps/              # Django apps (users, research, publications, etc.)
    │   ├── mirc/              # Project settings & URL routing
    │   ├── manage.py          # Django management script
    │   ├── requirements.txt   # Python dependencies
    │   └── .env.example
    └── frontend/              # Vite + React SPA
        ├── src/               # React components, pages, hooks, contexts
        ├── public/            # Static assets
        ├── package.json       # Node package configuration
        ├── tailwind.config.js # Tailwind CSS configuration
        └── .env.example
```

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **pip** and **npm**

---

### 🔧 1. Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd mirc-platform/backend
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```
   Activate it:
   - **Windows (PowerShell)**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux**:
     ```bash
     source venv/bin/activate
     ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Settings**:
   Copy the example environment file and configure variables:
   ```bash
   cp .env.example .env
   ```
   *(Ensure you update keys, database credentials, and SMTP settings inside `.env`)*

5. **Run Migrations & Create Superuser**:
   ```bash
   python manage.py migrate
   ```
   To create your admin account:
   ```bash
   python manage.py createsuperuser
   ```

6. **Start Backend Server**:
   ```bash
   python manage.py runserver
   ```
   The backend API will run at `http://127.0.0.1:8000/api`

---

### 🎨 2. Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd mirc-platform/frontend
   ```

2. **Install node dependencies**:
   ```bash
   npm install
   ```

3. **Environment Settings**:
   ```bash
   cp .env.example .env
   ```
   Make sure `VITE_API_URL` points to your backend instance:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`

---

## 📝 API Documentation

When the backend server is running, you can access interactive documentation pages:
- **Swagger UI**: [http://localhost:8000/api/docs/](http://localhost:8000/api/docs/)
- **ReDoc**: [http://localhost:8000/api/redoc/](http://localhost:8000/api/redoc/)
- **OpenAPI Schema**: [http://localhost:8000/api/schema/](http://localhost:8000/api/schema/)

---

## 🔧 Technologies Used

| Backend | Frontend | Infrastructure / Dev Tools |
| :--- | :--- | :--- |
| **Django 5** & **DRF** | **React 18** | **PostgreSQL** / **SQLite** |
| **Simple JWT** (Auth) | **Vite** | **OpenAPI (DRF Spectacular)** |
| **Django CKEditor** (WYSIWYG) | **React Query** (State management) | **Framer Motion** (Animations) |
| **Django Filter** / **Taggit** | **Tailwind CSS** & **Recharts** | **i18next** (Translation) |

---

## 👥 Contact & Acknowledgments

- **Organization**: Mudug Insight Research Center (MIRC)
- **Email**: info@mirc.org
- **Address**: Galkacyo, Mudug, Somalia
- **Aims**: Dedicated to advancing regional knowledge, developmental research, and data accessibility.

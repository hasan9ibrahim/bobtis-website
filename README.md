# bobtis - Software Development Company Website

A full-fledged, professional website for bobtis, a software development company serving businesses like restaurants, shops, telecom companies, and more.

## 🚀 Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React 18 + Framer Motion |
| **Backend** | FastAPI (Python 3.11) |
| **Database** | MongoDB 7.0 |
| **Deployment** | Docker & Docker Compose |

## 📁 Project Structure

```
bobtis-Website/
├── frontend/                 # React frontend application
│   ├── public/
│   │   └── index.html       # HTML template
│   ├── src/
│   │   ├── App.js          # Main React application
│   │   └── index.js        # React entry point
│   ├── package.json
│   └── Dockerfile
├── backend/                  # FastAPI backend application
│   ├── main.py              # API routes and logic
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## 🛠️ Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed
- At least 4GB of RAM available for containers

### Installation & Running

1. **Clone the repository**
   ```bash
   cd bobtis-Website
   ```

2. **Start all services with Docker**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Stopping the Application

```bash
docker-compose down
```

## ✨ Features

### Frontend
- 🖥️ **Modern Responsive Design** - Beautiful, professional UI with smooth animations
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🎨 **Service Showcase** - 8 different service categories
- 📝 **Contact Form** - Full lead capture with validation
- ⚡ **Smooth Animations** - Powered by Framer Motion

### Backend
- 🔌 **RESTful API** - Clean API endpoints
- 📊 **MongoDB Integration** - Persistent data storage
- ✅ **Input Validation** - Pydantic models for data validation
- 🌐 **CORS Enabled** - Cross-origin requests supported
- 📖 **API Documentation** - Auto-generated with FastAPI

### Database
- 🗄️ **MongoDB 7.0** - NoSQL database for flexible data storage
- 🔐 **Authentication** - Secured database access
- 💾 **Data Persistence** - Volume-mounted storage

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint |
| GET | `/health` | Health check |
| GET | `/api/services` | List all services |
| POST | `/api/contacts` | Submit contact form |
| GET | `/api/contacts` | Get all contacts (admin) |
| GET | `/api/contacts/{id}` | Get single contact |
| DELETE | `/api/contacts/{id}` | Delete contact |

## 🏢 Services Offered

1. **Web Development** - Custom websites and web applications
2. **Mobile Applications** - iOS and Android apps
3. **E-commerce Solutions** - Online stores with payment processing
4. **Restaurant Software** - POS, table management, kitchen displays
5. **Retail Software** - POS, inventory, customer loyalty
6. **Telecom Solutions** - Billing, CRM, network monitoring
7. **Cloud Solutions** - Deployment, migration, infrastructure
8. **UI/UX Design** - User-centered design services

## 🔧 Development

### Manual Backend Setup (Optional)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Manual Frontend Setup (Optional)

```bash
cd frontend
npm install
npm start
```

## 📝 Environment Variables

The application uses these default values (configured in docker-compose.yml):

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGODB_URL` | `mongodb://admin:password123@mongodb:27017` | MongoDB connection |
| `DATABASE_NAME` | `bobtis` | Database name |
| `CORS_ORIGINS` | `http://localhost:3000` | Allowed CORS origins |
| `REACT_APP_API_URL` | `http://localhost:8000` | Backend API URL |

## 📄 License

© 2024 bobtis. All rights reserved.

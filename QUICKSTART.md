# 🚀 Quick Start Guide

Welcome to Smart Logistics AI Agent Suite! This guide will help you get the project running in minutes.

## Prerequisites

Ensure you have the following installed:
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+ (or use Docker)
- Redis (optional, or use Docker)

## Option 1: Docker Setup (Recommended)

The fastest way to get started:

```bash
# Clone the repository
cd smart-logistics-ai

# Start all services
docker-compose up -d

# Wait for services to be ready (about 30 seconds)
docker-compose logs -f

# Access the application
# Frontend: http://localhost:3000
# API Docs: http://localhost:8000/docs
```

## Option 2: Manual Setup

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
copy .env.example .env
# Edit .env with your configuration

# Start the server
python -m uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set up environment
copy .env.example .env.local
# Edit .env.local

# Start development server
npm run dev
```

## Verify Installation

1. **Backend API**: Open http://localhost:8000/docs
   - You should see the interactive API documentation
   
2. **Frontend**: Open http://localhost:3000
   - You should see the dashboard with charts and metrics

## Test the AI Agents

### 1. Route Optimization
```bash
curl -X POST "http://localhost:8000/api/v1/routes/optimize" \
  -H "Content-Type: application/json" \
  -d '{
    "start_point": {"lat": 40.7128, "lon": -74.0060},
    "waypoints": [
      {"lat": 40.7580, "lon": -73.9855},
      {"lat": 40.7489, "lon": -73.9680}
    ]
  }'
```

### 2. Demand Forecasting
```bash
curl "http://localhost:8000/api/v1/warehouses/WH001/forecast?product_id=PROD001&days_ahead=7"
```

### 3. Fleet Management
```bash
curl "http://localhost:8000/api/v1/vehicles/VEH001/maintenance"
```

## Next Steps

- Explore the [API Documentation](http://localhost:8000/docs)
- Check out the frontend features at http://localhost:3000
- Read the full documentation in `/docs`
- Configure your external API keys (Google Maps, OpenAI, etc.)

## Common Issues

### Port Already in Use
```bash
# Find process using port 8000
netstat -ano | findstr :8000
# Kill the process
taskkill /PID <process_id> /F
```

### Database Connection Error
```bash
# Ensure PostgreSQL is running
# Check connection string in .env file
```

### Frontend Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Getting Help

- Check the [FAQ](docs/FAQ.md)
- Open an [issue](https://github.com/yourusername/smart-logistics-ai/issues)
- Join our [Discord community](https://discord.gg/logistics)

Happy coding! 🚀

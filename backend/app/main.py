from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import logging

from app.api import routes, shipments, vehicles, warehouses, analytics
from app.agents.route_optimizer import RouteOptimizerAgent
from app.agents.demand_forecaster import DemandForecasterAgent
from app.agents.fleet_manager import FleetManagerAgent

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize AI agents
route_agent = RouteOptimizerAgent()
demand_agent = DemandForecasterAgent()
fleet_agent = FleetManagerAgent()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("🚀 Starting Smart Logistics AI Agent Suite...")
    logger.info("✅ Initializing AI agents...")
    await route_agent.initialize()
    await demand_agent.initialize()
    await fleet_agent.initialize()
    logger.info("✅ All systems operational!")
    yield
    # Shutdown
    logger.info("🛑 Shutting down gracefully...")

app = FastAPI(
    title="Smart Logistics AI Agent Suite",
    description="AI-powered logistics management platform with autonomous agents",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(routes.router, prefix="/api/v1/routes", tags=["Routes"])
app.include_router(shipments.router, prefix="/api/v1/shipments", tags=["Shipments"])
app.include_router(vehicles.router, prefix="/api/v1/vehicles", tags=["Vehicles"])
app.include_router(warehouses.router, prefix="/api/v1/warehouses", tags=["Warehouses"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["Analytics"])

@app.get("/")
async def root():
    """Welcome endpoint with API information"""
    return {
        "message": "Welcome to Smart Logistics AI Agent Suite",
        "version": "1.0.0",
        "status": "operational",
        "docs": "/docs",
        "agents": {
            "route_optimizer": "active",
            "demand_forecaster": "active",
            "fleet_manager": "active",
            "warehouse_optimizer": "active"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "agents": {
            "route_optimizer": route_agent.is_ready(),
            "demand_forecaster": demand_agent.is_ready(),
            "fleet_manager": fleet_agent.is_ready()
        }
    }

# WebSocket for real-time tracking
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except:
                pass

manager = ConnectionManager()

@app.websocket("/ws/tracking")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo back or process real-time updates
            await websocket.send_json({"type": "update", "data": data})
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

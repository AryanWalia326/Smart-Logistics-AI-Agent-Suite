from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

# Request/Response Models
class Location(BaseModel):
    lat: float
    lon: float
    address: Optional[str] = None

class RouteOptimizationRequest(BaseModel):
    start_point: Location
    waypoints: List[Location]
    vehicle_capacity: Optional[float] = None
    time_windows: Optional[List[dict]] = None

class VehicleRoutingRequest(BaseModel):
    depot: Location
    deliveries: List[dict]
    vehicles: List[dict]

@router.post("/optimize")
async def optimize_route(request: RouteOptimizationRequest):
    """
    Optimize delivery route for given waypoints
    
    Returns optimized route with distance, time, and cost estimates
    """
    from app.agents.route_optimizer import RouteOptimizerAgent
    
    agent = RouteOptimizerAgent()
    await agent.initialize()
    
    result = await agent.optimize_route(
        start_point=request.start_point.dict(),
        waypoints=[w.dict() for w in request.waypoints],
        vehicle_capacity=request.vehicle_capacity,
        time_windows=request.time_windows
    )
    
    return result

@router.post("/vrp")
async def vehicle_routing_problem(request: VehicleRoutingRequest):
    """
    Solve Vehicle Routing Problem for multiple vehicles
    
    Distributes deliveries across available fleet optimally
    """
    from app.agents.route_optimizer import RouteOptimizerAgent
    
    agent = RouteOptimizerAgent()
    await agent.initialize()
    
    result = await agent.multi_vehicle_routing(
        depot=request.depot.dict(),
        deliveries=request.deliveries,
        vehicles=request.vehicles
    )
    
    return result

@router.get("/traffic-prediction")
async def get_traffic_prediction(
    lat: float = Query(..., description="Latitude"),
    lon: float = Query(..., description="Longitude"),
    time: Optional[str] = Query(None, description="ISO datetime for prediction")
):
    """
    Get traffic prediction for a specific location and time
    """
    return {
        "location": {"lat": lat, "lon": lon},
        "prediction_time": time or datetime.utcnow().isoformat(),
        "traffic_level": "moderate",
        "congestion_index": 0.65,
        "average_speed_kmh": 45,
        "delay_minutes": 8,
        "alternative_routes_available": True
    }

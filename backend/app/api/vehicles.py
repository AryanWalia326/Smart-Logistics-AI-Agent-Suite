from fastapi import APIRouter, HTTPException, Path, Query
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
import random

router = APIRouter()

# Mock vehicle database
vehicles_db = [
    {
        "id": "VEH001",
        "name": "Truck Alpha",
        "type": "truck",
        "capacity": 25,
        "status": "active",
        "current_location": {"lat": 40.7128, "lon": -74.0060},
        "driver": "John Doe",
        "mileage": 12500,
        "last_service_date": "2024-10-15"
    },
    {
        "id": "VEH002",
        "name": "Van Beta",
        "type": "van",
        "capacity": 15,
        "status": "active",
        "current_location": {"lat": 40.7580, "lon": -73.9855},
        "driver": "Jane Smith",
        "mileage": 8200,
        "last_service_date": "2024-11-01"
    }
]

@router.get("/")
async def list_vehicles(
    status: Optional[str] = Query(None, description="Filter by status"),
    vehicle_type: Optional[str] = Query(None, description="Filter by type")
):
    """
    List all vehicles in the fleet
    """
    filtered = vehicles_db
    
    if status:
        filtered = [v for v in filtered if v.get("status") == status]
    if vehicle_type:
        filtered = [v for v in filtered if v.get("type") == vehicle_type]
    
    return {
        "total": len(filtered),
        "vehicles": filtered
    }

@router.get("/{vehicle_id}")
async def get_vehicle(vehicle_id: str = Path(..., description="Vehicle ID")):
    """
    Get detailed information about a specific vehicle
    """
    vehicle = next((v for v in vehicles_db if v["id"] == vehicle_id), None)
    
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    return vehicle

@router.get("/{vehicle_id}/track")
async def track_vehicle(vehicle_id: str):
    """
    Get real-time GPS tracking for a vehicle
    """
    vehicle = next((v for v in vehicles_db if v["id"] == vehicle_id), None)
    
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    return {
        "vehicle_id": vehicle_id,
        "vehicle_name": vehicle["name"],
        "current_location": vehicle["current_location"],
        "speed_kmh": random.randint(40, 80),
        "heading_degrees": random.randint(0, 360),
        "status": vehicle["status"],
        "driver": vehicle["driver"],
        "last_update": datetime.utcnow().isoformat(),
        "battery_level": random.randint(60, 100),
        "fuel_level": random.randint(40, 100)
    }

@router.get("/{vehicle_id}/maintenance")
async def get_vehicle_maintenance(vehicle_id: str):
    """
    Get maintenance predictions and history for a vehicle
    """
    from app.agents.fleet_manager import FleetManagerAgent
    
    vehicle = next((v for v in vehicles_db if v["id"] == vehicle_id), None)
    
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    agent = FleetManagerAgent()
    await agent.initialize()
    
    result = await agent.predict_maintenance(
        vehicle_id=vehicle_id,
        mileage=vehicle["mileage"],
        last_service_date=vehicle["last_service_date"]
    )
    
    return result

@router.post("/allocate")
async def allocate_vehicles(request: dict):
    """
    Allocate vehicles to deliveries
    """
    from app.agents.fleet_manager import FleetManagerAgent
    
    agent = FleetManagerAgent()
    await agent.initialize()
    
    result = await agent.allocate_vehicles(
        deliveries=request.get("deliveries", []),
        available_vehicles=vehicles_db,
        constraints=request.get("constraints")
    )
    
    return result

@router.get("/{vehicle_id}/fuel-optimization")
async def optimize_fuel(
    vehicle_id: str,
    distance_km: float = Query(100, description="Trip distance in kilometers")
):
    """
    Get fuel optimization recommendations
    """
    from app.agents.fleet_manager import FleetManagerAgent
    
    vehicle = next((v for v in vehicles_db if v["id"] == vehicle_id), None)
    
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    agent = FleetManagerAgent()
    await agent.initialize()
    
    result = await agent.optimize_fuel_efficiency(
        vehicle_id=vehicle_id,
        route_data={"distance_km": distance_km}
    )
    
    return result

from fastapi import APIRouter, HTTPException, Path, Query
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
import random

router = APIRouter()

# Mock database
shipments_db = []

class ShipmentCreate(BaseModel):
    origin: dict
    destination: dict
    weight_kg: float
    volume_m3: float
    priority: str = "standard"  # standard, express, urgent
    delivery_date: Optional[str] = None

class ShipmentUpdate(BaseModel):
    status: Optional[str] = None
    current_location: Optional[dict] = None
    estimated_delivery: Optional[str] = None

@router.post("/create")
async def create_shipment(shipment: ShipmentCreate):
    """
    Create a new shipment
    
    Generates tracking number and initializes shipment record
    """
    tracking_number = f"TRK{random.randint(100000, 999999)}"
    
    new_shipment = {
        "id": len(shipments_db) + 1,
        "tracking_number": tracking_number,
        **shipment.dict(),
        "status": "pending",
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat()
    }
    
    shipments_db.append(new_shipment)
    
    return {
        "message": "Shipment created successfully",
        "shipment": new_shipment
    }

@router.get("/{tracking_number}")
async def get_shipment(tracking_number: str = Path(..., description="Shipment tracking number")):
    """
    Get shipment details by tracking number
    """
    shipment = next((s for s in shipments_db if s["tracking_number"] == tracking_number), None)
    
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    
    return shipment

@router.get("/")
async def list_shipments(
    status: Optional[str] = Query(None, description="Filter by status"),
    limit: int = Query(50, le=100),
    offset: int = Query(0, ge=0)
):
    """
    List all shipments with optional filtering
    """
    filtered = shipments_db
    
    if status:
        filtered = [s for s in filtered if s.get("status") == status]
    
    return {
        "total": len(filtered),
        "limit": limit,
        "offset": offset,
        "shipments": filtered[offset:offset+limit]
    }

@router.patch("/{shipment_id}")
async def update_shipment(
    shipment_id: int,
    update: ShipmentUpdate
):
    """
    Update shipment status and details
    """
    shipment = next((s for s in shipments_db if s["id"] == shipment_id), None)
    
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    
    update_data = update.dict(exclude_unset=True)
    shipment.update(update_data)
    shipment["updated_at"] = datetime.utcnow().isoformat()
    
    return {
        "message": "Shipment updated successfully",
        "shipment": shipment
    }

@router.get("/{tracking_number}/track")
async def track_shipment(tracking_number: str):
    """
    Get real-time tracking information for shipment
    """
    shipment = next((s for s in shipments_db if s["tracking_number"] == tracking_number), None)
    
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    
    # Simulate tracking history
    tracking_history = [
        {
            "timestamp": datetime.utcnow().isoformat(),
            "status": "in_transit",
            "location": {"lat": 40.7128, "lon": -74.0060, "city": "New York"},
            "description": "Package is in transit"
        },
        {
            "timestamp": datetime.utcnow().isoformat(),
            "status": "departed_facility",
            "location": {"lat": 40.7580, "lon": -73.9855, "city": "Distribution Center"},
            "description": "Departed from distribution center"
        }
    ]
    
    return {
        "tracking_number": tracking_number,
        "current_status": shipment.get("status", "unknown"),
        "estimated_delivery": shipment.get("delivery_date"),
        "tracking_history": tracking_history,
        "current_location": {"lat": 40.7128, "lon": -74.0060},
        "progress_percentage": 65
    }

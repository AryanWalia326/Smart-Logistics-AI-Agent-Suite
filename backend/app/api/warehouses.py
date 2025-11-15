from fastapi import APIRouter, HTTPException, Path, Query
from typing import Optional
from datetime import datetime

router = APIRouter()

warehouses_db = [
    {
        "id": "WH001",
        "name": "Central Warehouse",
        "location": {"lat": 40.7128, "lon": -74.0060, "city": "New York"},
        "capacity": 50000,
        "current_utilization": 35000
    },
    {
        "id": "WH002",
        "name": "West Coast Hub",
        "location": {"lat": 34.0522, "lon": -118.2437, "city": "Los Angeles"},
        "capacity": 40000,
        "current_utilization": 28000
    }
]

@router.get("/")
async def list_warehouses():
    """List all warehouses"""
    return {
        "total": len(warehouses_db),
        "warehouses": warehouses_db
    }

@router.get("/{warehouse_id}")
async def get_warehouse(warehouse_id: str):
    """Get warehouse details"""
    warehouse = next((w for w in warehouses_db if w["id"] == warehouse_id), None)
    
    if not warehouse:
        raise HTTPException(status_code=404, detail="Warehouse not found")
    
    return warehouse

@router.get("/{warehouse_id}/inventory")
async def get_warehouse_inventory(
    warehouse_id: str,
    product_id: Optional[str] = Query(None)
):
    """Get inventory for a warehouse"""
    warehouse = next((w for w in warehouses_db if w["id"] == warehouse_id), None)
    
    if not warehouse:
        raise HTTPException(status_code=404, detail="Warehouse not found")
    
    # Mock inventory data
    inventory = [
        {"product_id": "PROD001", "quantity": 500, "location": "A1"},
        {"product_id": "PROD002", "quantity": 750, "location": "A2"},
        {"product_id": "PROD003", "quantity": 300, "location": "B1"}
    ]
    
    if product_id:
        inventory = [i for i in inventory if i["product_id"] == product_id]
    
    return {
        "warehouse_id": warehouse_id,
        "warehouse_name": warehouse["name"],
        "inventory": inventory,
        "total_items": sum(i["quantity"] for i in inventory)
    }

@router.post("/{warehouse_id}/forecast")
async def forecast_warehouse_demand(
    warehouse_id: str,
    product_id: str = Query(..., description="Product ID"),
    days_ahead: int = Query(7, ge=1, le=30)
):
    """Forecast demand for products in warehouse"""
    from app.agents.demand_forecaster import DemandForecasterAgent
    
    warehouse = next((w for w in warehouses_db if w["id"] == warehouse_id), None)
    
    if not warehouse:
        raise HTTPException(status_code=404, detail="Warehouse not found")
    
    agent = DemandForecasterAgent()
    await agent.initialize()
    
    result = await agent.forecast_demand(
        product_id=product_id,
        warehouse_id=warehouse_id,
        days_ahead=days_ahead
    )
    
    return result

@router.post("/{warehouse_id}/optimize-inventory")
async def optimize_warehouse_inventory(
    warehouse_id: str,
    product_id: str = Query(...),
    current_stock: int = Query(...),
    lead_time_days: int = Query(7)
):
    """Get inventory optimization recommendations"""
    from app.agents.demand_forecaster import DemandForecasterAgent
    
    warehouse = next((w for w in warehouses_db if w["id"] == warehouse_id), None)
    
    if not warehouse:
        raise HTTPException(status_code=404, detail="Warehouse not found")
    
    agent = DemandForecasterAgent()
    await agent.initialize()
    
    result = await agent.inventory_optimization(
        product_id=product_id,
        current_stock=current_stock,
        lead_time_days=lead_time_days
    )
    
    return result

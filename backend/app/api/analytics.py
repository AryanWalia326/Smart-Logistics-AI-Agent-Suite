from fastapi import APIRouter
from datetime import datetime, timedelta
import random

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard_metrics():
    """Get comprehensive dashboard metrics"""
    return {
        "overview": {
            "total_shipments": 1234,
            "active_vehicles": 45,
            "total_warehouses": 12,
            "total_deliveries_today": 287,
            "on_time_delivery_rate": 94.5,
            "average_delivery_time_hours": 18.3
        },
        "revenue": {
            "today": 45230.50,
            "this_week": 312456.75,
            "this_month": 1234567.89,
            "growth_percentage": 12.5
        },
        "fleet_status": {
            "active": 45,
            "maintenance": 3,
            "idle": 7,
            "total": 55,
            "utilization_rate": 81.8
        },
        "shipment_status": {
            "pending": 123,
            "in_transit": 456,
            "delivered": 655,
            "delayed": 12
        },
        "efficiency_metrics": {
            "average_fuel_efficiency_kmpl": 8.5,
            "average_load_capacity_utilization": 78.3,
            "route_optimization_score": 92.1,
            "carbon_emissions_kg_saved": 2345.67
        },
        "alerts": [
            {
                "type": "warning",
                "message": "Vehicle VEH003 requires maintenance",
                "timestamp": datetime.utcnow().isoformat()
            },
            {
                "type": "info",
                "message": "12 shipments delayed due to traffic",
                "timestamp": datetime.utcnow().isoformat()
            }
        ],
        "timestamp": datetime.utcnow().isoformat()
    }

@router.get("/charts/deliveries")
async def get_delivery_trends(days: int = 7):
    """Get delivery trends for charts"""
    data = []
    for i in range(days):
        date = (datetime.now() - timedelta(days=days-i-1)).strftime("%Y-%m-%d")
        data.append({
            "date": date,
            "delivered": random.randint(200, 400),
            "pending": random.randint(50, 150),
            "delayed": random.randint(5, 30)
        })
    
    return {
        "period_days": days,
        "data": data
    }

@router.get("/charts/revenue")
async def get_revenue_trends(days: int = 30):
    """Get revenue trends"""
    data = []
    for i in range(days):
        date = (datetime.now() - timedelta(days=days-i-1)).strftime("%Y-%m-%d")
        data.append({
            "date": date,
            "revenue": random.uniform(30000, 60000),
            "costs": random.uniform(20000, 40000)
        })
    
    return {
        "period_days": days,
        "data": data,
        "total_revenue": sum(d["revenue"] for d in data),
        "total_costs": sum(d["costs"] for d in data)
    }

@router.get("/charts/fleet-utilization")
async def get_fleet_utilization(days: int = 7):
    """Get fleet utilization trends"""
    data = []
    for i in range(days):
        date = (datetime.now() - timedelta(days=days-i-1)).strftime("%Y-%m-%d")
        data.append({
            "date": date,
            "utilization_rate": random.uniform(70, 95),
            "vehicles_active": random.randint(40, 50),
            "total_distance_km": random.randint(5000, 8000)
        })
    
    return {
        "period_days": days,
        "data": data
    }

@router.get("/performance/drivers")
async def get_driver_performance():
    """Get driver performance metrics"""
    drivers = [
        {
            "id": "DRV001",
            "name": "John Doe",
            "deliveries_completed": 145,
            "on_time_rate": 96.5,
            "average_rating": 4.8,
            "fuel_efficiency_score": 92.3
        },
        {
            "id": "DRV002",
            "name": "Jane Smith",
            "deliveries_completed": 132,
            "on_time_rate": 94.2,
            "average_rating": 4.7,
            "fuel_efficiency_score": 89.1
        }
    ]
    
    return {
        "total_drivers": len(drivers),
        "drivers": drivers
    }

@router.get("/predictions/demand")
async def get_demand_predictions():
    """Get demand predictions across all products"""
    return {
        "next_7_days": {
            "total_predicted_demand": 2500,
            "confidence": 92.5,
            "trend": "increasing"
        },
        "top_products": [
            {"product_id": "PROD001", "predicted_demand": 800},
            {"product_id": "PROD002", "predicted_demand": 650},
            {"product_id": "PROD003", "predicted_demand": 550}
        ],
        "seasonal_factors": {
            "current_season": "autumn",
            "multiplier": 1.15
        }
    }

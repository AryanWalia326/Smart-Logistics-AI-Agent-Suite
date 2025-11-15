"""
Fleet Manager Agent
Manages vehicle allocation, maintenance scheduling, and driver assignments
"""
import asyncio
import random
from typing import List, Dict, Optional
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

class FleetManagerAgent:
    """
    AI Agent for fleet management:
    - Vehicle allocation optimization
    - Predictive maintenance scheduling
    - Driver assignment and routing
    - Fuel optimization
    """
    
    def __init__(self):
        self.ready = False
        self.fleet_status = {}
        
    async def initialize(self):
        """Initialize the fleet manager agent"""
        logger.info("Initializing Fleet Manager Agent...")
        await asyncio.sleep(0.1)
        self.ready = True
        logger.info("✓ Fleet Manager Agent ready")
        
    def is_ready(self) -> bool:
        return self.ready
    
    async def allocate_vehicles(
        self,
        deliveries: List[Dict],
        available_vehicles: List[Dict],
        constraints: Optional[Dict] = None
    ) -> Dict:
        """
        Allocate vehicles to deliveries optimally
        
        Args:
            deliveries: List of delivery requests
            available_vehicles: Fleet of available vehicles
            constraints: Additional constraints (time windows, capacity)
            
        Returns:
            Vehicle allocation plan
        """
        logger.info(f"Allocating {len(available_vehicles)} vehicles for {len(deliveries)} deliveries")
        
        await asyncio.sleep(0.4)
        
        # Simple allocation algorithm (in production, use optimization solver)
        allocations = []
        remaining_deliveries = deliveries.copy()
        
        for vehicle in available_vehicles:
            if not remaining_deliveries:
                break
                
            # Calculate vehicle capacity
            max_deliveries = vehicle.get('capacity', 20)
            assigned_deliveries = []
            
            # Assign deliveries to vehicle
            while remaining_deliveries and len(assigned_deliveries) < max_deliveries:
                delivery = remaining_deliveries.pop(0)
                assigned_deliveries.append(delivery)
            
            if assigned_deliveries:
                allocations.append({
                    "vehicle_id": vehicle['id'],
                    "vehicle_name": vehicle['name'],
                    "vehicle_type": vehicle.get('type', 'truck'),
                    "assigned_deliveries": len(assigned_deliveries),
                    "capacity_utilization": round((len(assigned_deliveries) / max_deliveries) * 100, 1),
                    "estimated_distance_km": sum(d.get('distance', 10) for d in assigned_deliveries),
                    "estimated_duration_hours": round(sum(d.get('duration', 30) for d in assigned_deliveries) / 60, 1),
                    "deliveries": assigned_deliveries
                })
        
        return {
            "total_deliveries": len(deliveries),
            "vehicles_allocated": len(allocations),
            "vehicles_available": len(available_vehicles),
            "unassigned_deliveries": len(remaining_deliveries),
            "average_utilization": round(sum(a['capacity_utilization'] for a in allocations) / len(allocations), 1) if allocations else 0,
            "allocations": allocations,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    async def predict_maintenance(
        self,
        vehicle_id: str,
        mileage: int,
        last_service_date: str,
        sensor_data: Optional[Dict] = None
    ) -> Dict:
        """
        Predict maintenance requirements using ML models
        
        Args:
            vehicle_id: Vehicle identifier
            mileage: Current mileage
            last_service_date: Date of last service
            sensor_data: IoT sensor readings
            
        Returns:
            Maintenance predictions and recommendations
        """
        logger.info(f"Predicting maintenance for vehicle {vehicle_id}")
        
        await asyncio.sleep(0.2)
        
        # Calculate days since last service
        last_service = datetime.fromisoformat(last_service_date)
        days_since_service = (datetime.now() - last_service).days
        
        # Simple rule-based prediction (in production, use ML model)
        maintenance_score = min(100, (mileage / 100) + (days_since_service / 10))
        
        # Predict next maintenance date
        if mileage >= 15000 or days_since_service >= 180:
            urgency = "urgent"
            days_until_service = 7
        elif mileage >= 10000 or days_since_service >= 120:
            urgency = "soon"
            days_until_service = 30
        else:
            urgency = "normal"
            days_until_service = 90
        
        next_service_date = datetime.now() + timedelta(days=days_until_service)
        
        # Component health predictions
        components = [
            {"name": "Engine", "health": 100 - (mileage / 200), "status": "good" if mileage < 15000 else "check"},
            {"name": "Brakes", "health": 100 - (mileage / 150), "status": "good" if mileage < 12000 else "warning"},
            {"name": "Tires", "health": 100 - (mileage / 300), "status": "good" if mileage < 20000 else "replace"},
            {"name": "Battery", "health": 100 - (days_since_service / 3), "status": "good" if days_since_service < 180 else "check"}
        ]
        
        return {
            "vehicle_id": vehicle_id,
            "current_mileage": mileage,
            "days_since_last_service": days_since_service,
            "maintenance_score": round(maintenance_score, 1),
            "urgency": urgency,
            "next_service_date": next_service_date.strftime("%Y-%m-%d"),
            "days_until_service": days_until_service,
            "component_health": [
                {**c, "health": round(max(0, min(100, c["health"])), 1)}
                for c in components
            ],
            "estimated_service_cost_usd": random.randint(200, 800),
            "recommended_actions": self._get_maintenance_recommendations(urgency),
            "timestamp": datetime.utcnow().isoformat()
        }
    
    def _get_maintenance_recommendations(self, urgency: str) -> List[str]:
        """Get maintenance recommendations based on urgency"""
        if urgency == "urgent":
            return [
                "Schedule immediate service appointment",
                "Check engine oil and filters",
                "Inspect brake system",
                "Verify tire pressure and tread depth"
            ]
        elif urgency == "soon":
            return [
                "Plan service within 30 days",
                "Monitor fluid levels",
                "Check for warning lights"
            ]
        else:
            return [
                "Continue regular monitoring",
                "Follow standard service schedule"
            ]
    
    async def optimize_fuel_efficiency(
        self,
        vehicle_id: str,
        route_data: Dict,
        driving_behavior: Optional[Dict] = None
    ) -> Dict:
        """
        Analyze and optimize fuel efficiency
        """
        logger.info(f"Optimizing fuel efficiency for vehicle {vehicle_id}")
        
        await asyncio.sleep(0.3)
        
        # Calculate current efficiency
        distance = route_data.get('distance_km', 100)
        fuel_consumed = distance * 0.08  # 8L/100km baseline
        
        # Analyze driving behavior
        efficiency_factors = {
            "route_optimization": 0.85,  # 15% savings from optimal route
            "speed_management": 0.92,    # 8% savings from optimal speed
            "traffic_avoidance": 0.90,   # 10% savings from avoiding traffic
            "vehicle_maintenance": 0.95   # 5% savings from good maintenance
        }
        
        optimized_fuel = fuel_consumed * np.prod(list(efficiency_factors.values()))
        potential_savings = fuel_consumed - optimized_fuel
        
        return {
            "vehicle_id": vehicle_id,
            "distance_km": distance,
            "current_fuel_consumption_liters": round(fuel_consumed, 2),
            "optimized_fuel_consumption_liters": round(optimized_fuel, 2),
            "potential_savings_liters": round(potential_savings, 2),
            "potential_savings_percentage": round((potential_savings / fuel_consumed) * 100, 1),
            "estimated_cost_savings_usd": round(potential_savings * 1.5, 2),  # $1.5 per liter
            "efficiency_factors": {
                k: {"multiplier": v, "savings_percent": round((1-v)*100, 1)}
                for k, v in efficiency_factors.items()
            },
            "recommendations": [
                "Use recommended routes from route optimizer",
                "Maintain steady speed between 60-80 km/h",
                "Avoid rapid acceleration and braking",
                "Keep vehicle well-maintained"
            ],
            "timestamp": datetime.utcnow().isoformat()
        }

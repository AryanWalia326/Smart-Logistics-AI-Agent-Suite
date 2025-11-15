import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
} from '@mui/material'
import {
  Navigation,
  PlayArrow,
  Stop,
  Route as RouteIcon,
  Speed,
  Timer,
  LocalShipping,
  Star,
  Refresh,
} from '@mui/icons-material'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Mock route data - India routes centered around Chandigarh
const generateRoutes = () => [
  {
    id: 1,
    name: 'Chandigarh to Delhi Express',
    vehicle: 'TRK-001',
    status: 'active',
    distance: '248 km',
    duration: '4h 15m',
    stops: 8,
    efficiency: 94,
    waypoints: [
      [30.7333, 76.7794], // Chandigarh
      [30.5928, 76.8489], // Mohali
      [30.3752, 76.7821], // Patiala
      [29.9457, 76.8178], // Kurukshetra
      [29.5816, 77.0488], // Panipat
      [28.9845, 77.7064], // Meerut
      [28.7041, 77.1025], // Delhi
    ],
  },
  {
    id: 2,
    name: 'Chandigarh to Amritsar Loop',
    vehicle: 'TRK-002',
    status: 'completed',
    distance: '225 km',
    duration: '3h 45m',
    stops: 12,
    efficiency: 89,
    waypoints: [
      [30.7333, 76.7794], // Chandigarh
      [30.9010, 76.5222], // Rupnagar
      [31.0820, 76.2673], // Hoshiarpur
      [31.3260, 75.5762], // Jalandhar
      [31.6340, 74.8723], // Amritsar
      [31.3260, 75.5762], // Jalandhar
      [30.7333, 76.7794], // Chandigarh
    ],
  },
  {
    id: 3,
    name: 'Chandigarh to Shimla Hill Route',
    vehicle: 'TRK-003',
    status: 'pending',
    distance: '115 km',
    duration: '3h 20m',
    stops: 5,
    efficiency: 97,
    waypoints: [
      [30.7333, 76.7794], // Chandigarh
      [30.8398, 76.8721], // Panchkula
      [30.9762, 77.0734], // Kalka
      [31.1048, 77.1734], // Shimla Road
      [31.1048, 77.1734], // Shimla
      [30.7333, 76.7794], // Chandigarh
    ],
  },
  {
    id: 4,
    name: 'Punjab Industrial Corridor',
    vehicle: 'TRK-004',
    status: 'active',
    distance: '285 km',
    duration: '5h 10m',
    stops: 15,
    efficiency: 91,
    waypoints: [
      [30.7333, 76.7794], // Chandigarh
      [30.9010, 75.8573], // Ludhiana
      [30.6782, 76.7273], // Mohali
      [31.3260, 75.5762], // Jalandhar
      [30.2033, 74.4593], // Bathinda
      [30.7333, 76.7794], // Chandigarh
    ],
  },
]

const vehicleLocations = [
  { id: 1, name: 'TRK-001', position: [29.5816, 77.0488] as [number, number], status: 'active' }, // Panipat
  { id: 2, name: 'TRK-002', position: [30.7333, 76.7794] as [number, number], status: 'idle' }, // Chandigarh
  { id: 3, name: 'TRK-003', position: [31.1048, 77.1734] as [number, number], status: 'active' }, // Shimla
  { id: 4, name: 'TRK-004', position: [30.9010, 75.8573] as [number, number], status: 'active' }, // Ludhiana
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'success'
    case 'completed':
      return 'info'
    case 'pending':
      return 'warning'
    default:
      return 'default'
  }
}

const getRouteColor = (status: string) => {
  switch (status) {
    case 'active':
      return '#0ba360'
    case 'completed':
      return '#4facfe'
    case 'pending':
      return '#ffa726'
    default:
      return '#666'
  }
}

export default function Routes() {
  const [routes, setRoutes] = useState(generateRoutes())
  const [selectedRoute, setSelectedRoute] = useState(routes[0])
  const [isSimulating, setIsSimulating] = useState(false)

  const handleRefresh = () => {
    setRoutes(generateRoutes())
  }

  const handleSimulate = () => {
    setIsSimulating(!isSimulating)
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Route Optimization
          </Typography>
          <Typography variant="body1" color="text.secondary">
            AI-powered route planning with real-time tracking
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={handleRefresh}
            sx={{ borderRadius: 2 }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={isSimulating ? <Stop /> : <PlayArrow />}
            onClick={handleSimulate}
            sx={{
              background: isSimulating
                ? 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)'
                : 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
              borderRadius: 2,
            }}
          >
            {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Map View */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              p: 0,
              borderRadius: 3,
              overflow: 'hidden',
              height: 600,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            }}
          >
            <MapContainer
              center={[30.7333, 76.7794]}
              zoom={8}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Draw routes */}
              {routes.map((route) => (
                <Polyline
                  key={route.id}
                  positions={route.waypoints as [number, number][]}
                  pathOptions={{
                    color: getRouteColor(route.status),
                    weight: route.id === selectedRoute.id ? 5 : 3,
                    opacity: route.id === selectedRoute.id ? 1 : 0.6,
                  }}
                />
              ))}

              {/* Vehicle markers */}
              {vehicleLocations.map((vehicle) => (
                <Marker key={vehicle.id} position={vehicle.position}>
                  <Popup>
                    <Box sx={{ p: 1 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {vehicle.name}
                      </Typography>
                      <Chip
                        label={vehicle.status}
                        size="small"
                        color={getStatusColor(vehicle.status) as any}
                        sx={{ mt: 1 }}
                      />
                    </Box>
                  </Popup>
                </Marker>
              ))}

              {/* Chandigarh Hub location */}
              <Circle
                center={[30.7333, 76.7794]}
                radius={5000}
                pathOptions={{ color: '#667eea', fillColor: '#667eea', fillOpacity: 0.3 }}
              />
            </MapContainer>
          </Paper>

          {/* Route Stats */}
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                <CardContent sx={{ py: 2 }}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <RouteIcon />
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        {routes.length}
                      </Typography>
                      <Typography variant="caption">Active Routes</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)', color: 'white' }}>
                <CardContent sx={{ py: 2 }}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Speed />
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        92%
                      </Typography>
                      <Typography variant="caption">Avg Efficiency</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
                <CardContent sx={{ py: 2 }}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Timer />
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        12h
                      </Typography>
                      <Typography variant="caption">Total Time</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                <CardContent sx={{ py: 2 }}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Navigation />
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        873km
                      </Typography>
                      <Typography variant="caption">Total Distance</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Routes List */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 2,
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              height: 600,
              overflow: 'auto',
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Route Details
            </Typography>
            <List>
              {routes.map((route) => (
                <ListItem
                  key={route.id}
                  onClick={() => setSelectedRoute(route)}
                  sx={{
                    mb: 1,
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: '2px solid',
                    borderColor:
                      selectedRoute.id === route.id ? 'primary.main' : 'transparent',
                    backgroundColor:
                      selectedRoute.id === route.id ? 'rgba(102, 126, 234, 0.08)' : 'transparent',
                    transition: 'all 0.2s',
                    '&:hover': {
                      backgroundColor: 'rgba(102, 126, 234, 0.04)',
                    },
                  }}
                >
                  <ListItemIcon>
                    <Avatar
                      sx={{
                        background: `linear-gradient(135deg, ${getRouteColor(route.status)}, ${getRouteColor(route.status)}dd)`,
                      }}
                    >
                      <LocalShipping />
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="subtitle1" fontWeight={600}>
                          {route.name}
                        </Typography>
                        <Chip
                          label={route.status}
                          size="small"
                          color={getStatusColor(route.status) as any}
                        />
                      </Box>
                    }
                    secondary={
                      <Box mt={1}>
                        <Typography variant="caption" display="block">
                          Vehicle: {route.vehicle}
                        </Typography>
                        <Box display="flex" gap={2} mt={0.5}>
                          <Typography variant="caption">📍 {route.stops} stops</Typography>
                          <Typography variant="caption">⏱️ {route.duration}</Typography>
                          <Typography variant="caption">📏 {route.distance}</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
                          <Star sx={{ fontSize: 14, color: '#ffa726' }} />
                          <Typography variant="caption" fontWeight={600}>
                            {route.efficiency}% efficient
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>

            {selectedRoute && (
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
                }}
              >
                <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                  Selected: {selectedRoute.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Optimized route using AI algorithms with real-time traffic analysis.
                </Typography>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<Navigation />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 2,
                  }}
                >
                  Start Navigation
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

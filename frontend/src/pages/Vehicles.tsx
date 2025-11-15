import { useState } from 'react'
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  LinearProgress,
  Paper,
  IconButton,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material'
import {
  DirectionsCar,
  LocalShipping,
  Speed,
  Favorite,
  BatteryFull,
  Search,
  Add,
  MyLocation,
  Settings,
  Warning,
} from '@mui/icons-material'

interface Vehicle {
  id: string
  name: string
  type: string
  status: 'active' | 'idle' | 'maintenance' | 'charging'
  location: string
  fuel: number
  health: number
  speed: number
  distance: string
  nextMaintenance: string
  driver: string
}

const generateVehicles = (): Vehicle[] => [
  {
    id: '1',
    name: 'PB-10-TRK-2845',
    type: 'Tata Prima 4940.S',
    status: 'active',
    location: 'Panipat → Delhi',
    fuel: 85,
    health: 94,
    speed: 68,
    distance: '45,234 km',
    nextMaintenance: '1,200 km',
    driver: 'Rajesh Kumar',
  },
  {
    id: '2',
    name: 'HR-26-TRK-5621',
    type: 'Ashok Leyland 1920',
    status: 'idle',
    location: 'Chandigarh Hub',
    fuel: 92,
    health: 88,
    speed: 0,
    distance: '38,450 km',
    nextMaintenance: '2,800 km',
    driver: 'Amit Singh',
  },
  {
    id: '3',
    name: 'PB-03-VAN-8934',
    type: 'Mahindra Bolero Pickup',
    status: 'active',
    location: 'Shimla → Chandigarh',
    fuel: 67,
    health: 96,
    speed: 45,
    distance: '28,120 km',
    nextMaintenance: '800 km',
    driver: 'Priya Sharma',
  },
  {
    id: '4',
    name: 'PB-08-TRK-3127',
    type: 'Eicher Pro 6031',
    status: 'active',
    location: 'Ludhiana → Jalandhar',
    fuel: 73,
    health: 91,
    speed: 72,
    distance: '52,890 km',
    nextMaintenance: '3,500 km',
    driver: 'Vikram Gupta',
  },
  {
    id: '5',
    name: 'PB-65-TRK-7452',
    type: 'BharatBenz 1617R',
    status: 'maintenance',
    location: 'Mohali Service Center',
    fuel: 45,
    health: 72,
    speed: 0,
    distance: '61,234 km',
    nextMaintenance: 'In Progress',
    driver: 'Suresh Patel',
  },
  {
    id: '6',
    name: 'PB-02-VAN-4219',
    type: 'Tata Ace Gold',
    status: 'idle',
    location: 'Amritsar Warehouse',
    fuel: 88,
    health: 95,
    speed: 0,
    distance: '19,560 km',
    nextMaintenance: '4,200 km',
    driver: 'Neha Verma',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'success'
    case 'idle':
      return 'info'
    case 'maintenance':
      return 'warning'
    case 'charging':
      return 'primary'
    default:
      return 'default'
  }
}

export default function Vehicles() {
  const [vehicles] = useState<Vehicle[]>(generateVehicles())
  const [searchTerm, setSearchTerm] = useState('')

  const filteredVehicles = vehicles.filter((vehicle) =>
    vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.driver.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const stats = {
    total: vehicles.length,
    active: vehicles.filter((v) => v.status === 'active').length,
    idle: vehicles.filter((v) => v.status === 'idle').length,
    maintenance: vehicles.filter((v) => v.status === 'maintenance').length,
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Fleet Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track your vehicles across Punjab and NCR
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 2,
            px: 3,
          }}
        >
          New Vehicle
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            className="fade-in-up"
            sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              color: 'white',
              transition: 'all 0.3s',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 12px 30px rgba(102, 126, 234, 0.4)',
              },
            }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <LocalShipping sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.total}
                  </Typography>
                  <Typography variant="caption">Total Fleet</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <DirectionsCar sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.active}
                  </Typography>
                  <Typography variant="caption">Active</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Speed sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.idle}
                  </Typography>
                  <Typography variant="caption">Idle</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #ffa726 0%, #fb8c00 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Settings sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.maintenance}
                  </Typography>
                  <Typography variant="caption">Maintenance</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <TextField
          fullWidth
          placeholder="Search vehicles by name or driver..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />
      </Paper>

      {/* Vehicles Grid */}
      <Grid container spacing={3}>
        {filteredVehicles.map((vehicle, index) => (
          <Grid 
            item 
            xs={12} 
            md={6} 
            lg={4} 
            key={vehicle.id}
            sx={{
              animation: 'fadeInUp 0.6s ease-out',
              animationDelay: `${index * 0.1}s`,
              animationFillMode: 'both',
            }}
          >
            <Card
              className="fade-in-up"
              sx={{
                borderRadius: 3,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                border: '1px solid rgba(102, 126, 234, 0.1)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-12px) scale(1.02)',
                  boxShadow: '0 20px 40px rgba(102, 126, 234, 0.25)',
                  border: '1px solid rgba(102, 126, 234, 0.3)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                  transition: 'left 0.5s',
                },
                '&:hover::before': {
                  left: '100%',
                },
              }}
            >
              <CardContent>
                {/* Header */}
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                    >
                      <DirectionsCar sx={{ fontSize: 28 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight={700}>
                        {vehicle.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {vehicle.type}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    label={vehicle.status.toUpperCase()}
                    color={getStatusColor(vehicle.status) as any}
                    size="small"
                    sx={{ 
                      fontWeight: 600,
                      animation: vehicle.status === 'active' ? 'pulse 2s infinite' : 'none',
                      boxShadow: vehicle.status === 'active' ? '0 0 20px rgba(76, 175, 80, 0.4)' : 'none',
                    }}
                  />
                </Box>

                {/* Driver & Location */}
                <Box mb={2}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Driver: {vehicle.driver}
                  </Typography>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <MyLocation sx={{ fontSize: 16, color: 'primary.main' }} />
                    <Typography variant="body2" fontWeight={500}>
                      {vehicle.location}
                    </Typography>
                  </Box>
                </Box>

                {/* Metrics */}
                <Grid container spacing={2} mb={2}>
                  <Grid item xs={6}>
                    <Box>
                      <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                        <BatteryFull sx={{ fontSize: 16, color: vehicle.fuel > 70 ? '#0ba360' : '#ffa726' }} />
                        <Typography variant="caption">Fuel</Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={vehicle.fuel}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            background: vehicle.fuel > 70 ? 'linear-gradient(90deg, #0ba360 0%, #3cba92 100%)' : 'linear-gradient(90deg, #ffa726 0%, #fb8c00 100%)',
                            borderRadius: 3,
                          },
                        }}
                      />
                      <Typography variant="caption" fontWeight={600}>
                        {vehicle.fuel}%
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box>
                      <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                        <Favorite sx={{ fontSize: 16, color: vehicle.health > 85 ? '#0ba360' : '#f5576c' }} />
                        <Typography variant="caption">Health</Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={vehicle.health}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            background: vehicle.health > 85 ? 'linear-gradient(90deg, #0ba360 0%, #3cba92 100%)' : 'linear-gradient(90deg, #f5576c 0%, #f093fb 100%)',
                            borderRadius: 3,
                          },
                        }}
                      />
                      <Typography variant="caption" fontWeight={600}>
                        {vehicle.health}%
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                {/* Stats */}
                <Grid container spacing={1} mb={2}>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                      <Typography variant="h6" fontWeight={700} color="primary">
                        {vehicle.speed}
                      </Typography>
                      <Typography variant="caption">km/h</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                      <Typography variant="caption" color="text.secondary">
                        Distance
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {vehicle.distance}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1, textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                      <Typography variant="caption" color="text.secondary">
                        Maintenance
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {vehicle.nextMaintenance}
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                {/* Actions */}
                <Box display="flex" gap={1}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    sx={{ borderRadius: 2 }}
                  >
                    Track
                  </Button>
                  <IconButton
                    size="small"
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                    }}
                  >
                    <Settings fontSize="small" />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

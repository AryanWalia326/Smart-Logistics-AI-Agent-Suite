import { useEffect, useState } from 'react'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  LinearProgress,
  Chip,
  IconButton,
} from '@mui/material'
import {
  TrendingUp,
  LocalShipping,
  Speed,
  CheckCircle,
  Refresh,
  AttachMoney,
} from '@mui/icons-material'
import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'

// Mock data generators
const generateMockMetrics = () => ({
  overview: {
    total_shipments: 1247 + Math.floor(Math.random() * 50),
    active_vehicles: 84 + Math.floor(Math.random() * 10),
    on_time_delivery_rate: 96.5,
    average_delivery_time_hours: 18.3,
  },
  fleet_status: {
    active: 64,
    maintenance: 12,
    idle: 8,
    utilization_rate: 87.2,
  },
  revenue: {
    today: 45230,
    this_week: 289450,
    this_month: 1234580,
    growth_percentage: 24.5,
  },
})

const generateDeliveryData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return days.map(day => ({
    date: day,
    delivered: Math.floor(Math.random() * 100) + 50,
    pending: Math.floor(Math.random() * 30) + 10,
    delayed: Math.floor(Math.random() * 10) + 2,
  }))
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState(generateMockMetrics())
  const [deliveryData, setDeliveryData] = useState(generateDeliveryData())
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  useEffect(() => {
    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      setMetrics(generateMockMetrics())
      setLastUpdated(new Date())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setLoading(true)
    setTimeout(() => {
      setMetrics(generateMockMetrics())
      setDeliveryData(generateDeliveryData())
      setLastUpdated(new Date())
      setLoading(false)
    }, 800)
  }

  if (loading && !metrics) {
    return <LinearProgress />
  }

  const fleetData = [
    { name: 'Active', value: metrics.fleet_status.active, color: '#0ba360' },
    { name: 'Maintenance', value: metrics.fleet_status.maintenance, color: '#f5576c' },
    { name: 'Idle', value: metrics.fleet_status.idle, color: '#ffa726' },
  ]

  return (
    <Box sx={{ animation: 'fadeInUp 0.6s ease-out', position: 'relative' }}>
      {/* Spotlight effect */}
      <Box
        sx={{
          position: 'absolute',
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'pulse 8s ease-in-out infinite',
        }}
      />
      
      {/* Header with Refresh */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography 
            variant="h3" 
            fontWeight={800} 
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #667eea 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your logistics operations at a glance
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#0ba360', animation: 'pulse 2s infinite' }} />
            Live · Updated {lastUpdated.toLocaleTimeString()}
          </Typography>
        </Box>
        <IconButton
          onClick={handleRefresh}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            '&:hover': { transform: 'rotate(180deg)', transition: 'transform 0.5s' },
            width: 56,
            height: 56,
          }}
        >
          <Refresh />
        </IconButton>
      </Box>

      {/* Key Metrics with Gradients */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': { 
                transform: 'translateY(-12px) scale(1.05)', 
                boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                bottom: '-50%',
                left: '-50%',
                background: 'linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255,255,255,0.2) 50%, rgba(229, 172, 142, 0))',
                transform: 'rotateZ(60deg) translate(-5em, 7.5em)',
              },
              '&:hover::after': {
                animation: 'shimmer 1.5s ease-in-out',
              },
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography sx={{ opacity: 0.9 }} gutterBottom>
                    Total Shipments
                  </Typography>
                  <Typography variant="h3" fontWeight={700}>
                    {metrics.overview.total_shipments}
                  </Typography>
                  <Chip
                    icon={<TrendingUp />}
                    label="+12.5%"
                    size="small"
                    sx={{ mt: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                  />
                </Box>
                <LocalShipping sx={{ fontSize: 48, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': { 
                transform: 'translateY(-12px) scale(1.05)', 
                boxShadow: '0 20px 40px rgba(11, 163, 96, 0.4)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                bottom: '-50%',
                left: '-50%',
                background: 'linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255,255,255,0.2) 50%, rgba(229, 172, 142, 0))',
                transform: 'rotateZ(60deg) translate(-5em, 7.5em)',
              },
              '&:hover::after': {
                animation: 'shimmer 1.5s ease-in-out',
              },
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography sx={{ opacity: 0.9 }} gutterBottom>
                    Deliveries Today
                  </Typography>
                  <Chip
                    icon={<TrendingUp />}
                    label="+8.2%"
                    size="small"
                    sx={{ mt: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                  />
                </Box>
                <Speed sx={{ fontSize: 48, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': { 
                transform: 'translateY(-12px) scale(1.05)', 
                boxShadow: '0 20px 40px rgba(79, 172, 254, 0.4)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                bottom: '-50%',
                left: '-50%',
                background: 'linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255,255,255,0.2) 50%, rgba(229, 172, 142, 0))',
                transform: 'rotateZ(60deg) translate(-5em, 7.5em)',
              },
              '&:hover::after': {
                animation: 'shimmer 1.5s ease-in-out',
              },
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography sx={{ opacity: 0.9 }} gutterBottom>
                    On-Time Delivery
                  </Typography>
                  <Typography variant="h3" fontWeight={700}>
                    {metrics.overview.on_time_delivery_rate}%
                  </Typography>
                  <Chip
                    icon={<TrendingUp />}
                    label="+2.1%"
                    size="small"
                    sx={{ mt: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                  />
                </Box>
                <CheckCircle sx={{ fontSize: 48, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': { 
                transform: 'translateY(-12px) scale(1.05)', 
                boxShadow: '0 20px 40px rgba(245, 87, 108, 0.4)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                bottom: '-50%',
                left: '-50%',
                background: 'linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255,255,255,0.2) 50%, rgba(229, 172, 142, 0))',
                transform: 'rotateZ(60deg) translate(-5em, 7.5em)',
              },
              '&:hover::after': {
                animation: 'shimmer 1.5s ease-in-out',
              },
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography sx={{ opacity: 0.9 }} gutterBottom>
                    Revenue Today
                  </Typography>
                  <Typography variant="h3" fontWeight={700}>
                    ₹{(metrics.revenue.today / 1000).toFixed(1)}K
                  </Typography>
                  <Chip
                    icon={<TrendingUp />}
                    label="+24.5%"
                    size="small"
                    sx={{ mt: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                  />
                </Box>
                <AttachMoney sx={{ fontSize: 48, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'box-shadow 0.3s',
              '&:hover': { boxShadow: '0 8px 30px rgba(0,0,0,0.12)' },
            }}
          >
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" fontWeight={700}>
                Delivery Trends
              </Typography>
              <Chip label="Last 7 Days" size="small" color="primary" />
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={deliveryData}>
                <defs>
                  <linearGradient id="colorDelivered" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ba360" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0ba360" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffa726" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ffa726" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorDelayed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f5576c" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f5576c" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: 8,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="delivered"
                  stroke="#0ba360"
                  fillOpacity={1}
                  fill="url(#colorDelivered)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="pending"
                  stroke="#ffa726"
                  fillOpacity={1}
                  fill="url(#colorPending)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="delayed"
                  stroke="#f5576c"
                  fillOpacity={1}
                  fill="url(#colorDelayed)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              height: '100%',
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Fleet Status
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={fleetData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {fleetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Box mt={2}>
              <Typography variant="body2" color="text.secondary" align="center">
                Fleet Utilization: {metrics.fleet_status.utilization_rate}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={metrics.fleet_status.utilization_rate}
                sx={{
                  mt: 1,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: 'rgba(0,0,0,0.1)',
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(90deg, #0ba360 0%, #3cba92 100%)',
                    borderRadius: 4,
                  },
                }}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

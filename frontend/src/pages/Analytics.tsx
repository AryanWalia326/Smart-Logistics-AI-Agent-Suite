import { useState } from 'react'
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  Button,
  ButtonGroup,
  Chip,
} from '@mui/material'
import {
  TrendingUp,
  AttachMoney,
  LocalShipping,
  Speed,
  Download,
  Print,
  Share,
} from '@mui/icons-material'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 850000, cost: 420000, profit: 430000 },
  { month: 'Feb', revenue: 920000, cost: 450000, profit: 470000 },
  { month: 'Mar', revenue: 1050000, cost: 480000, profit: 570000 },
  { month: 'Apr', revenue: 1180000, cost: 520000, profit: 660000 },
  { month: 'May', revenue: 1350000, cost: 580000, profit: 770000 },
  { month: 'Jun', revenue: 1480000, cost: 620000, profit: 860000 },
]

const performanceData = [
  { week: 'Week 1', deliveries: 245, onTime: 235, delayed: 10 },
  { week: 'Week 2', deliveries: 268, onTime: 258, delayed: 10 },
  { week: 'Week 3', deliveries: 295, onTime: 285, delayed: 10 },
  { week: 'Week 4', deliveries: 312, onTime: 305, delayed: 7 },
]

const routeEfficiency = [
  { name: 'Chandigarh-Delhi', efficiency: 94, color: '#0ba360' },
  { name: 'Mohali-Amritsar', efficiency: 89, color: '#4facfe' },
  { name: 'Ludhiana-Jalandhar', efficiency: 91, color: '#667eea' },
  { name: 'Chandigarh-Shimla', efficiency: 97, color: '#ffa726' },
]

const customerSatisfaction = [
  { rating: 'Excellent', value: 65, color: '#0ba360' },
  { rating: 'Good', value: 25, color: '#4facfe' },
  { rating: 'Average', value: 8, color: '#ffa726' },
  { rating: 'Poor', value: 2, color: '#f5576c' },
]

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('6months')

  const kpiData = [
    {
      title: 'Total Revenue',
      value: '₹78.3 Cr',
      change: '+24.5%',
      trend: 'up',
      icon: <AttachMoney />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Deliveries',
      value: '1,247',
      change: '+12.3%',
      trend: 'up',
      icon: <LocalShipping />,
      gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
    },
    {
      title: 'Avg. Efficiency',
      value: '92.8%',
      change: '+3.2%',
      trend: 'up',
      icon: <Speed />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'Profit Margin',
      value: '58.1%',
      change: '+5.7%',
      trend: 'up',
      icon: <TrendingUp />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
  ]

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Business Analytics
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track your performance and growth
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<Print />}
            sx={{ borderRadius: 2 }}
          >
            Print
          </Button>
          <Button
            variant="outlined"
            startIcon={<Share />}
            sx={{ borderRadius: 2 }}
          >
            Share
          </Button>
          <Button
            variant="contained"
            startIcon={<Download />}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 2,
            }}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Time Range Selector */}
      <Box mb={3}>
        <ButtonGroup variant="outlined">
          <Button
            onClick={() => setTimeRange('7days')}
            variant={timeRange === '7days' ? 'contained' : 'outlined'}
          >
            7 Days
          </Button>
          <Button
            onClick={() => setTimeRange('1month')}
            variant={timeRange === '1month' ? 'contained' : 'outlined'}
          >
            1 Month
          </Button>
          <Button
            onClick={() => setTimeRange('6months')}
            variant={timeRange === '6months' ? 'contained' : 'outlined'}
          >
            6 Months
          </Button>
          <Button
            onClick={() => setTimeRange('1year')}
            variant={timeRange === '1year' ? 'contained' : 'outlined'}
          >
            1 Year
          </Button>
        </ButtonGroup>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {kpiData.map((kpi, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              className="fade-in-up"
              sx={{
                background: kpi.gradient,
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': { 
                  transform: 'translateY(-12px) scale(1.05)',
                  boxShadow: '0 20px 50px rgba(102, 126, 234, 0.4)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                  opacity: 0,
                  transition: 'opacity 0.3s',
                },
                '&:hover::before': {
                  opacity: 1,
                  animation: 'pulse 2s infinite',
                },
              }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography sx={{ opacity: 0.9 }} gutterBottom>
                      {kpi.title}
                    </Typography>
                    <Typography variant="h3" fontWeight={700}>
                      {kpi.value}
                    </Typography>
                    <Chip
                      icon={<TrendingUp />}
                      label={kpi.change}
                      size="small"
                      sx={{
                        mt: 1,
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                      }}
                    />
                  </Box>
                  <Box sx={{ fontSize: 48, opacity: 0.8 }}>{kpi.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Revenue & Profit Analysis */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={8}>
          <Paper 
            className="fade-in-up"
            sx={{ 
              p: 3, 
              borderRadius: 2, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              border: '1px solid rgba(102, 126, 234, 0.1)',
              transition: 'all 0.3s',
              position: 'relative',
              overflow: 'hidden',
              '&:hover': {
                boxShadow: '0 8px 30px rgba(102, 126, 234, 0.15)',
                transform: 'translateY(-4px)',
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent)',
                transition: 'left 0.6s',
              },
              '&:hover::before': {
                left: '100%',
              },
            }}>
            <Typography variant="h6" fontWeight={700} gutterBottom sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Revenue & Profit Analysis
            </Typography>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ba360" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0ba360" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#667eea"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#0ba360"
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', height: '100%' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Customer Satisfaction
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={customerSatisfaction}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.rating}: ${entry.value}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {customerSatisfaction.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Performance & Efficiency */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Delivery Performance
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Bar dataKey="onTime" fill="#0ba360" radius={[8, 8, 0, 0]} />
                <Bar dataKey="delayed" fill="#f5576c" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Route Efficiency
            </Typography>
            <Box sx={{ pt: 2 }}>
              {routeEfficiency.map((route, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2" fontWeight={600}>
                      {route.name}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color={route.color}>
                      {route.efficiency}%
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: '100%',
                      height: 12,
                      backgroundColor: 'rgba(0,0,0,0.1)',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: `${route.efficiency}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${route.color}, ${route.color}dd)`,
                        transition: 'width 1s ease',
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

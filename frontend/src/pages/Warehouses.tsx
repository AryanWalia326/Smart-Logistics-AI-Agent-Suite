import { useState } from 'react'
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Avatar,
} from '@mui/material'
import {
  Warehouse,
  Inventory,
  TrendingUp,
  LocalShipping,
  Add,
  CheckCircle,
  Warning,
  Info,
} from '@mui/icons-material'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'

interface WarehouseData {
  id: string
  name: string
  location: string
  capacity: number
  occupied: number
  status: 'optimal' | 'near-full' | 'critical'
  items: number
  inbound: number
  outbound: number
  value: string
}

const generateWarehouses = (): WarehouseData[] => [
  {
    id: '1',
    name: 'LogistiQ Central Hub',
    location: 'Industrial Area Phase-1, Chandigarh',
    capacity: 5000,
    occupied: 3850,
    status: 'optimal',
    items: 2450,
    inbound: 180,
    outbound: 220,
    value: '₹12.5 Cr',
  },
  {
    id: '2',
    name: 'LogistiQ NCR Mega Hub',
    location: 'Mundka Industrial Area, Delhi NCR',
    capacity: 8000,
    occupied: 7200,
    status: 'near-full',
    items: 4850,
    inbound: 320,
    outbound: 280,
    value: '₹28.3 Cr',
  },
  {
    id: '3',
    name: 'LogistiQ Mohali Facility',
    location: 'Export Promotion Industrial Park, Mohali',
    capacity: 3500,
    occupied: 2100,
    status: 'optimal',
    items: 1680,
    inbound: 95,
    outbound: 120,
    value: '₹8.7 Cr',
  },
  {
    id: '4',
    name: 'Ludhiana Industrial',
    location: 'Ludhiana, Punjab',
    capacity: 6000,
    occupied: 5650,
    status: 'critical',
    items: 3920,
    inbound: 245,
    outbound: 190,
    value: '₹19.2 Cr',
  },
  {
    id: '5',
    name: 'Amritsar Regional',
    location: 'Amritsar, Punjab',
    capacity: 4000,
    occupied: 2800,
    status: 'optimal',
    items: 1950,
    inbound: 140,
    outbound: 165,
    value: '₹11.4 Cr',
  },
]

const inventoryData = [
  { category: 'Electronics', value: 2850, color: '#667eea' },
  { category: 'Clothing', value: 1920, color: '#0ba360' },
  { category: 'Food Items', value: 3450, color: '#4facfe' },
  { category: 'Machinery', value: 1680, color: '#ffa726' },
  { category: 'Others', value: 2950, color: '#f5576c' },
]

const monthlyActivity = [
  { month: 'Jan', inbound: 1200, outbound: 1100 },
  { month: 'Feb', inbound: 1400, outbound: 1250 },
  { month: 'Mar', inbound: 1650, outbound: 1580 },
  { month: 'Apr', inbound: 1800, outbound: 1720 },
  { month: 'May', inbound: 1950, outbound: 1850 },
  { month: 'Jun', inbound: 2100, outbound: 2020 },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'optimal':
      return 'success'
    case 'near-full':
      return 'warning'
    case 'critical':
      return 'error'
    default:
      return 'default'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'optimal':
      return <CheckCircle fontSize="small" />
    case 'near-full':
      return <Warning fontSize="small" />
    case 'critical':
      return <Warning fontSize="small" />
    default:
      return <Info fontSize="small" />
  }
}

export default function Warehouses() {
  const [warehouses] = useState<WarehouseData[]>(generateWarehouses())

  const totalStats = {
    warehouses: warehouses.length,
    totalCapacity: warehouses.reduce((sum, w) => sum + w.capacity, 0),
    totalOccupied: warehouses.reduce((sum, w) => sum + w.occupied, 0),
    totalItems: warehouses.reduce((sum, w) => sum + w.items, 0),
    totalValue: '₹80.1 Cr',
  }

  const utilizationRate = ((totalStats.totalOccupied / totalStats.totalCapacity) * 100).toFixed(1)

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Warehouse Operations
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Monitor inventory across 5 distribution centers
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
          New Warehouse
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            className="fade-in-up"
            sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s',
              '&:hover': {
                transform: 'translateY(-8px) scale(1.05)',
                boxShadow: '0 15px 35px rgba(102, 126, 234, 0.5)',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                bottom: '-50%',
                left: '-50%',
                background: 'linear-gradient(to bottom, rgba(229, 172, 142, 0), rgba(255,255,255,0.15) 50%, rgba(229, 172, 142, 0))',
                transform: 'rotateZ(60deg) translate(-5em, 7.5em)',
                animation: 'shimmer 3s infinite',
              },
            }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Warehouse sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {totalStats.warehouses}
                  </Typography>
                  <Typography variant="caption">Warehouses</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Inventory sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {totalStats.totalItems.toLocaleString()}
                  </Typography>
                  <Typography variant="caption">Total Items</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <TrendingUp sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {utilizationRate}%
                  </Typography>
                  <Typography variant="caption">Utilization</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <LocalShipping sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {totalStats.totalValue}
                  </Typography>
                  <Typography variant="caption">Total Value</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Monthly Activity
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Bar dataKey="inbound" fill="#667eea" radius={[8, 8, 0, 0]} />
                <Bar dataKey="outbound" fill="#0ba360" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Stock by Category
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.category}: ${entry.value}`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {inventoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Warehouses Table */}
      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: 2, 
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb, #4facfe)',
            backgroundSize: '200% 100%',
            animation: 'gradient-shift 3s linear infinite',
          },
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Warehouse</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Storage</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Usage</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Items</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Activity</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Value</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {warehouses.map((warehouse) => (
              <TableRow
                key={warehouse.id}
                className="fade-in-up"
                sx={{ 
                  transition: 'all 0.3s',
                  '&:hover': { 
                    backgroundColor: 'rgba(102, 126, 234, 0.08)',
                    transform: 'scale(1.01)',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
                  },
                }}
              >
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                    >
                      <Warehouse />
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>
                      {warehouse.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>{warehouse.location}</TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {warehouse.occupied.toLocaleString()} / {warehouse.capacity.toLocaleString()} m²
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ minWidth: 120 }}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="caption">
                        {((warehouse.occupied / warehouse.capacity) * 100).toFixed(1)}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={(warehouse.occupied / warehouse.capacity) * 100}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'rgba(0,0,0,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background:
                            warehouse.status === 'optimal'
                              ? 'linear-gradient(90deg, #0ba360 0%, #3cba92 100%)'
                              : warehouse.status === 'near-full'
                              ? 'linear-gradient(90deg, #ffa726 0%, #fb8c00 100%)'
                              : 'linear-gradient(90deg, #f5576c 0%, #f093fb 100%)',
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>{warehouse.items.toLocaleString()}</TableCell>
                <TableCell>
                  <Typography variant="caption" display="block">
                    ↓ {warehouse.inbound} In
                  </Typography>
                  <Typography variant="caption" display="block">
                    ↑ {warehouse.outbound} Out
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600} color="success.main">
                    {warehouse.value}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(warehouse.status)}
                    label={warehouse.status.toUpperCase()}
                    color={getStatusColor(warehouse.status) as any}
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

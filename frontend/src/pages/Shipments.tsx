import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Button,
  Grid,
  Card,
  CardContent,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Avatar,
  Tooltip,
} from '@mui/material'
import {
  Search,
  FilterList,
  MoreVert,
  Add,
  LocalShipping,
  CheckCircle,
  Schedule,
  Warning,
  Cancel,
  Visibility,
  Edit,
  Delete,
  Print,
  Download,
  Inventory,
} from '@mui/icons-material'

interface Shipment {
  id: string
  trackingNumber: string
  origin: string
  destination: string
  customer: string
  status: 'pending' | 'in-transit' | 'delivered' | 'delayed' | 'cancelled'
  weight: string
  value: string
  estimatedDelivery: string
  vehicle: string
  items: number
  progress: number
}

const generateShipments = (): Shipment[] => [
  {
    id: '1',
    trackingNumber: 'LGQ-IND-241115-001',
    origin: 'Chandigarh Hub',
    destination: 'Delhi Central',
    customer: 'Rajesh Kumar',
    status: 'in-transit',
    weight: '245 kg',
    value: '₹45,000',
    estimatedDelivery: '2 hours',
    vehicle: 'PB-10-TRK-2845',
    items: 12,
    progress: 65,
  },
  {
    id: '2',
    trackingNumber: 'LGQ-IND-241115-002',
    origin: 'Mohali Warehouse',
    destination: 'Amritsar Store',
    customer: 'Priya Singh',
    status: 'delivered',
    weight: '180 kg',
    value: '₹32,500',
    estimatedDelivery: 'Delivered',
    vehicle: 'HR-26-TRK-5621',
    items: 8,
    progress: 100,
  },
  {
    id: '3',
    trackingNumber: 'LGQ-IND-241114-089',
    origin: 'Chandigarh Hub',
    destination: 'Shimla Mall',
    customer: 'Amit Sharma',
    status: 'pending',
    weight: '320 kg',
    value: '₹67,800',
    estimatedDelivery: '5 hours',
    vehicle: 'PB-03-VAN-8934',
    items: 15,
    progress: 0,
  },
  {
    id: '4',
    trackingNumber: 'LGQ-IND-241114-078',
    origin: 'Ludhiana Factory',
    destination: 'Jalandhar Market',
    customer: 'Neha Verma',
    status: 'in-transit',
    weight: '150 kg',
    value: '₹29,500',
    estimatedDelivery: '3 hours',
    vehicle: 'PB-08-TRK-3127',
    items: 7,
    progress: 40,
  },
  {
    id: '5',
    trackingNumber: 'SHP-2024-005',
    origin: 'Panchkula Center',
    destination: 'Patiala Store',
    customer: 'Suresh Patel',
    status: 'delayed',
    weight: '275 kg',
    value: '₹54,200',
    estimatedDelivery: '6 hours',
    vehicle: 'TRK-001',
    items: 18,
    progress: 30,
  },
  {
    id: '6',
    trackingNumber: 'SHP-2024-006',
    origin: 'Chandigarh Hub',
    destination: 'Kurukshetra',
    customer: 'Anita Chopra',
    status: 'in-transit',
    weight: '195 kg',
    value: '₹41,300',
    estimatedDelivery: '4 hours',
    vehicle: 'TRK-002',
    items: 10,
    progress: 55,
  },
  {
    id: '7',
    trackingNumber: 'LGQ-IND-241114-203',
    origin: 'Mohali Warehouse',
    destination: 'Panipat Hub',
    customer: 'Vikram Gupta',
    status: 'delivered',
    weight: '380 kg',
    value: '₹72,500',
    estimatedDelivery: 'Delivered',
    vehicle: 'PB-08-TRK-3127',
    items: 22,
    progress: 100,
  },
  {
    id: '8',
    trackingNumber: 'SHP-2024-008',
    origin: 'Chandigarh Hub',
    destination: 'Bathinda',
    customer: 'Rohit Malhotra',
    status: 'pending',
    weight: '510 kg',
    value: '₹95,600',
    estimatedDelivery: '7 hours',
    vehicle: 'TRK-004',
    items: 28,
    progress: 0,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered':
      return 'success'
    case 'in-transit':
      return 'info'
    case 'pending':
      return 'warning'
    case 'delayed':
      return 'error'
    case 'cancelled':
      return 'default'
    default:
      return 'default'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'delivered':
      return <CheckCircle fontSize="small" />
    case 'in-transit':
      return <LocalShipping fontSize="small" />
    case 'pending':
      return <Schedule fontSize="small" />
    case 'delayed':
      return <Warning fontSize="small" />
    case 'cancelled':
      return <Cancel fontSize="small" />
    default:
      return <Schedule fontSize="small" />
  }
}

export default function Shipments() {
  const [shipments] = useState<Shipment[]>(generateShipments())
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, shipment: Shipment) => {
    setAnchorEl(event.currentTarget)
    setSelectedShipment(shipment)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleViewDetails = () => {
    setDetailsOpen(true)
    handleMenuClose()
  }

  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch =
      shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === 'all' || shipment.status === filterStatus

    return matchesSearch && matchesFilter
  })

  const stats = {
    total: shipments.length,
    delivered: shipments.filter((s) => s.status === 'delivered').length,
    inTransit: shipments.filter((s) => s.status === 'in-transit').length,
    pending: shipments.filter((s) => s.status === 'pending').length,
    delayed: shipments.filter((s) => s.status === 'delayed').length,
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Shipments
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track and manage all shipments in real-time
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
          New Shipment
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Inventory sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.total}
                  </Typography>
                  <Typography variant="caption">Total</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ background: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <CheckCircle sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.delivered}
                  </Typography>
                  <Typography variant="caption">Delivered</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <LocalShipping sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.inTransit}
                  </Typography>
                  <Typography variant="caption">In Transit</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ background: 'linear-gradient(135deg, #ffa726 0%, #fb8c00 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Schedule sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.pending}
                  </Typography>
                  <Typography variant="caption">Pending</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1}>
                <Warning sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stats.delayed}
                  </Typography>
                  <Typography variant="caption">Delayed</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filter */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search by tracking number, customer, or destination..."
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
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display="flex" gap={1} flexWrap="wrap">
              <Chip
                label="All"
                onClick={() => setFilterStatus('all')}
                color={filterStatus === 'all' ? 'primary' : 'default'}
                icon={<FilterList />}
              />
              <Chip
                label="In Transit"
                onClick={() => setFilterStatus('in-transit')}
                color={filterStatus === 'in-transit' ? 'info' : 'default'}
              />
              <Chip
                label="Delivered"
                onClick={() => setFilterStatus('delivered')}
                color={filterStatus === 'delivered' ? 'success' : 'default'}
              />
              <Chip
                label="Pending"
                onClick={() => setFilterStatus('pending')}
                color={filterStatus === 'pending' ? 'warning' : 'default'}
              />
              <Chip
                label="Delayed"
                onClick={() => setFilterStatus('delayed')}
                color={filterStatus === 'delayed' ? 'error' : 'default'}
              />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Shipments Table */}
      <TableContainer
        component={Paper}
        sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Tracking Number</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Route</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Progress</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Weight</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Value</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>ETA</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredShipments.map((shipment) => (
              <TableRow
                key={shipment.id}
                sx={{
                  '&:hover': { backgroundColor: 'rgba(102, 126, 234, 0.04)' },
                  transition: 'background-color 0.2s',
                }}
              >
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        fontSize: 14,
                      }}
                    >
                      {shipment.items}
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>
                      {shipment.trackingNumber}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>{shipment.customer}</TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" fontWeight={500}>
                      {shipment.origin}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      → {shipment.destination}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(shipment.status)}
                    label={shipment.status.replace('-', ' ').toUpperCase()}
                    color={getStatusColor(shipment.status) as any}
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ minWidth: 100 }}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="caption">{shipment.progress}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={shipment.progress}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'rgba(0,0,0,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: `linear-gradient(90deg, ${
                            shipment.status === 'delivered'
                              ? '#0ba360'
                              : shipment.status === 'delayed'
                              ? '#f5576c'
                              : '#4facfe'
                          }, ${
                            shipment.status === 'delivered'
                              ? '#3cba92'
                              : shipment.status === 'delayed'
                              ? '#f093fb'
                              : '#00f2fe'
                          })`,
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>{shipment.weight}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600} color="success.main">
                    {shipment.value}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip label={shipment.estimatedDelivery} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Tooltip title="More actions">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, shipment)}
                    >
                      <MoreVert />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Actions Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleViewDetails}>
          <Visibility fontSize="small" sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Edit fontSize="small" sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Print fontSize="small" sx={{ mr: 1 }} />
          Print Label
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Download fontSize="small" sx={{ mr: 1 }} />
          Download Invoice
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <Delete fontSize="small" sx={{ mr: 1 }} />
          Cancel Shipment
        </MenuItem>
      </Menu>

      {/* Details Dialog */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" fontWeight={700}>
              Shipment Details
            </Typography>
            <Chip
              icon={getStatusIcon(selectedShipment?.status || '')}
              label={selectedShipment?.status.replace('-', ' ').toUpperCase()}
              color={getStatusColor(selectedShipment?.status || '') as any}
            />
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedShipment && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="caption" color="text.secondary">
                  Tracking Number
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {selectedShipment.trackingNumber}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="caption" color="text.secondary">
                  Customer
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {selectedShipment.customer}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="caption" color="text.secondary">
                  Origin
                </Typography>
                <Typography variant="body1">{selectedShipment.origin}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="caption" color="text.secondary">
                  Destination
                </Typography>
                <Typography variant="body1">{selectedShipment.destination}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="caption" color="text.secondary">
                  Weight
                </Typography>
                <Typography variant="body1">{selectedShipment.weight}</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="caption" color="text.secondary">
                  Value
                </Typography>
                <Typography variant="body1" color="success.main" fontWeight={600}>
                  {selectedShipment.value}
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="caption" color="text.secondary">
                  Items
                </Typography>
                <Typography variant="body1">{selectedShipment.items} items</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">
                  Delivery Progress
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <LinearProgress
                    variant="determinate"
                    value={selectedShipment.progress}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: 5,
                      },
                    }}
                  />
                  <Typography variant="h4" fontWeight={700} sx={{ mt: 1 }}>
                    {selectedShipment.progress}%
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
          <Button
            variant="contained"
            sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            Track Live
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

// import React from 'react'
// import {
//   Box,
//   Card,
//   Typography,
//   Stack,
//   Grid,
//   Chip,
// } from '@mui/material'
// import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
// import InventoryIcon from '@mui/icons-material/Inventory'
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
// import PeopleIcon from '@mui/icons-material/People'
// import TrendingUpIcon from '@mui/icons-material/TrendingUp'
// import TrendingDownIcon from '@mui/icons-material/TrendingDown'

// const KPICard = ({ title, value, change, changeColor, icon: Icon, iconBgColor }) => (
//   <Card
//     sx={{
//       padding: '24px',
//       borderRadius: '16px',
//       boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
//       backgroundColor: '#ffffff',
//       width: '100%',
//       height: '100%',
//       boxSizing: 'border-box',
//     }}
//   >
//     <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//       <Box sx={{ flex: 1 }}>
//         <Typography
//           sx={{
//             fontSize: '14px',
//             fontWeight: 400,
//             color: '#6b7280',
//             mb: 1,
//           }}
//         >
//           {title}
//         </Typography>
//         <Typography
//           sx={{
//             fontSize: '32px',
//             fontWeight: 700,
//             color: '#1f2937',
//             lineHeight: 1.2,
//             mb: 1,
//           }}
//         >
//           {value}
//         </Typography>
//         <Stack direction="row" spacing={0.5} alignItems="center">
//           {changeColor === '#dc2626' ? (
//             <TrendingDownIcon sx={{ fontSize: '16px', color: changeColor }} />
//           ) : (
//             <TrendingUpIcon sx={{ fontSize: '16px', color: changeColor }} />
//           )}
//           <Typography
//             sx={{
//               fontSize: '14px',
//               fontWeight: 500,
//               color: changeColor,
//             }}
//           >
//             {change}
//           </Typography>
//         </Stack>
//       </Box>
//       <Box
//         sx={{
//           width: '64px',
//           height: '64px',
//           borderRadius: '12px',
//           backgroundColor: iconBgColor,
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           flexShrink: 0,
//           ml: 2,
//         }}
//       >
//         <Icon sx={{ fontSize: '32px', color: '#ffffff' }} />
//       </Box>
//     </Box>
//   </Card>
// )

// const StatusChip = ({ label, color }) => (
//   <Chip
//     label={label}
//     sx={{
//       backgroundColor: color === 'green' ? '#d1fae5' : color === 'blue' ? '#dbeafe' : '#fef3c7',
//       color: color === 'green' ? '#065f46' : color === 'blue' ? '#1e40af' : '#92400e',
//       fontSize: '12px',
//       fontWeight: 500,
//       height: '24px',
//       borderRadius: '12px',
//       '& .MuiChip-label': {
//         padding: '0 12px',
//       },
//     }}
//   />
// )

// const Sellerdashboard = () => {
//   const recentOrders = [
//     {
//       id: '#ORD-001',
//       store: 'Ram Stores',
//       product: 'Tomatoes',
//       quantity: '50 kg',
//       price: '₹2,500',
//       status: 'Delivered',
//       statusColor: 'green',
//     },
//     {
//       id: '#ORD-002',
//       store: 'Fresh Mart',
//       product: 'Potatoes',
//       quantity: '100 kg',
//       price: '₹3,000',
//       status: 'In Transit',
//       statusColor: 'blue',
//     },
//     {
//       id: '#ORD-003',
//       store: 'Green Grocers',
//       product: 'Onions',
//       quantity: '75 kg',
//       price: '₹2,250',
//       status: 'Pending',
//       statusColor: 'yellow',
//     },
//     {
//       id: '#ORD-004',
//       store: 'City Market',
//       product: 'Carrots',
//       quantity: '30 kg',
//       price: '₹1,800',
//       status: 'Delivered',
//       statusColor: 'green',
//     },
//   ]

//   const topProducts = [
//     {
//       rank: 1,
//       name: 'Fresh Tomatoes',
//       quantity: '450 kg sold',
//       revenue: '₹22,500',
//       image: '🍅',
//     },
//     {
//       rank: 2,
//       name: 'Spinach',
//       quantity: '320 kg sold',
//       revenue: '₹19,200',
//       image: '🥬',
//     },
//     {
//       rank: 3,
//       name: 'Potatoes',
//       quantity: '600 kg sold',
//       revenue: '₹18,000',
//       image: '🥔',
//     },
//     {
//       rank: 4,
//       name: 'Carrots',
//       quantity: '280 kg sold',
//       revenue: '₹16,800',
//       image: '🥕',
//     },
//   ]

//   return (
//     <Box sx={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
//       {/* KPI Cards Row */}
//       <Grid 
//         container 
//         spacing={3} 
//         sx={{ 
//           width: '100%', 
//           maxWidth: '100%',
//           mb: 4,
//           boxSizing: 'border-box',
//         }}
//       >
//         <Grid item xs={12} sm={6} lg={4}>
//           <KPICard
//             title="Total Revenue"
//             value="₹45,231"
//             change="+20.1%"
//             changeColor="#22c55e"
//             icon={AttachMoneyIcon}
//             iconBgColor="#86efac"
//           />
//         </Grid>
//         <Grid item xs={12} sm={6} lg={4}>
//           <KPICard
//             title="Active Products"
//             value="24"
//             change="+4 new"
//             changeColor="#22c55e"
//             icon={InventoryIcon}
//             iconBgColor="#93c5fd"
//           />
//         </Grid>
//         <Grid item xs={12} sm={6} lg={4}>
//           <KPICard
//             title="Total Orders"
//             value="156"
//             change="+12.5%"
//             changeColor="#22c55e"
//             icon={ShoppingCartIcon}
//             iconBgColor="#c4b5fd"
//           />
//         </Grid>
//         <Grid item xs={12} sm={6} lg={4}>
//           <KPICard
//             title="Active Buyers"
//             value="42"
//             change="-2.3%"
//             changeColor="#dc2626"
//             icon={PeopleIcon}
//             iconBgColor="#fdba74"
//           />
//         </Grid>
//       </Grid>

//       {/* Content Cards Row */}
//       <Grid 
//         container 
//         spacing={3} 
//         sx={{ 
//           width: '100%',
//           maxWidth: '100%',
//           boxSizing: 'border-box',
//         }}
//       >
//         {/* Recent Orders Card */}
//         <Grid item xs={12} lg={6}>
//           <Card
//             sx={{
//               padding: '24px',
//               borderRadius: '16px',
//               boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
//               backgroundColor: '#ffffff',
//               width: '100%',
//               height: '100%',
//               boxSizing: 'border-box',
//             }}
//           >
//             <Box sx={{ mb: 3 }}>
//               <Typography
//                 sx={{
//                   fontSize: '20px',
//                   fontWeight: 700,
//                   color: '#1f2937',
//                   mb: 0.5,
//                 }}
//               >
//                 Recent Orders
//               </Typography>
//               <Typography
//                 sx={{
//                   fontSize: '14px',
//                   fontWeight: 400,
//                   color: '#6b7280',
//                 }}
//               >
//                 Your latest transactions
//               </Typography>
//             </Box>
//             <Stack spacing={0}>
//               {recentOrders.map((order, index) => (
//                 <Box
//                   key={index}
//                   sx={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'flex-start',
//                     padding: '16px 0',
//                     borderBottom: index < recentOrders.length - 1 ? '1px solid #e5e7eb' : 'none',
//                   }}
//                 >
//                   <Box sx={{ flex: 1, minWidth: 0 }}>
//                     <Stack spacing={0.5}>
//                       <Stack direction="row" spacing={1.5} alignItems="center">
//                         <Typography
//                           sx={{
//                             fontSize: '14px',
//                             fontWeight: 600,
//                             color: '#1f2937',
//                           }}
//                         >
//                           {order.id}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             fontSize: '14px',
//                             fontWeight: 400,
//                             color: '#6b7280',
//                           }}
//                         >
//                           {order.store}
//                         </Typography>
//                       </Stack>
//                       <Stack direction="row" spacing={1.5} alignItems="center">
//                         <Typography
//                           sx={{
//                             fontSize: '14px',
//                             fontWeight: 500,
//                             color: '#1f2937',
//                           }}
//                         >
//                           {order.product}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             fontSize: '14px',
//                             fontWeight: 400,
//                             color: '#6b7280',
//                           }}
//                         >
//                           {order.quantity}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             fontSize: '14px',
//                             fontWeight: 600,
//                             color: '#1f2937',
//                           }}
//                         >
//                           {order.price}
//                         </Typography>
//                       </Stack>
//                     </Stack>
//                   </Box>
//                   <Box sx={{ ml: 2, flexShrink: 0, alignSelf: 'flex-start', pt: 0.5 }}>
//                     <StatusChip label={order.status} color={order.statusColor} />
//                   </Box>
//                 </Box>
//               ))}
//             </Stack>
//           </Card>
//         </Grid>

//         {/* Top Selling Products Card */}
//         <Grid item xs={12} lg={6}>
//           <Card
//             sx={{
//               padding: '24px',
//               borderRadius: '16px',
//               boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
//               backgroundColor: '#ffffff',
//               width: '100%',
//               height: '100%',
//               boxSizing: 'border-box',
//             }}
//           >
//             <Box sx={{ mb: 3 }}>
//               <Typography
//                 sx={{
//                   fontSize: '20px',
//                   fontWeight: 700,
//                   color: '#1f2937',
//                   mb: 0.5,
//                 }}
//               >
//                 Top Selling Products
//               </Typography>
//               <Typography
//                 sx={{
//                   fontSize: '14px',
//                   fontWeight: 400,
//                   color: '#6b7280',
//                 }}
//               >
//                 Best performers this month
//               </Typography>
//             </Box>
//             <Stack spacing={0}>
//               {topProducts.map((product, index) => (
//                 <Box
//                   key={index}
//                   sx={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 2,
//                     padding: '16px 0',
//                     borderBottom: index < topProducts.length - 1 ? '1px solid #e5e7eb' : 'none',
//                   }}
//                 >
//                   <Typography
//                     sx={{
//                       fontSize: '16px',
//                       fontWeight: 600,
//                       color: '#1f2937',
//                       minWidth: '32px',
//                       flexShrink: 0,
//                     }}
//                   >
//                     #{product.rank}
//                   </Typography>
//                   <Box
//                     sx={{
//                       width: '48px',
//                       height: '48px',
//                       borderRadius: '50%',
//                       backgroundColor: '#f3f4f6',
//                       display: 'flex',
//                       justifyContent: 'center',
//                       alignItems: 'center',
//                       fontSize: '24px',
//                       flexShrink: 0,
//                       overflow: 'hidden',
//                     }}
//                   >
//                     {product.image}
//                   </Box>
//                   <Box sx={{ flex: 1, minWidth: 0 }}>
//                     <Typography
//                       sx={{
//                         fontSize: '14px',
//                         fontWeight: 600,
//                         color: '#1f2937',
//                         mb: 0.5,
//                         lineHeight: 1.3,
//                       }}
//                     >
//                       {product.name}
//                     </Typography>
//                     <Typography
//                       sx={{
//                         fontSize: '14px',
//                         fontWeight: 400,
//                         color: '#6b7280',
//                         lineHeight: 1.3,
//                       }}
//                     >
//                       {product.quantity}
//                     </Typography>
//                   </Box>
//                   <Typography
//                     sx={{
//                       fontSize: '16px',
//                       fontWeight: 600,
//                       color: '#22c55e',
//                       flexShrink: 0,
//                       textAlign: 'right',
//                     }}
//                   >
//                     {product.revenue}
//                   </Typography>
//                 </Box>
//               ))}
//             </Stack>
//           </Card>
//         </Grid>
//       </Grid>
//     </Box>
//   )
// }

// export default Sellerdashboard


import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Avatar,
  Container,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  AttachMoney,
  Inventory2,
  ShoppingCart,
  People,
} from '@mui/icons-material';

// Stat Card Component
const StatCard = ({ title, value, trend, trendValue, icon, iconBgColor }) => {
  const isPositive = trend === 'up';
  
  return (
    <Card
      sx={{
        height: '100%',
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
        borderRadius: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.12)',
        },
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.875rem',
                fontWeight: 500,
                mb: 1,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                mb: 1,
              }}
            >
              {value}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {isPositive ? (
                <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
              ) : (
                <TrendingDown sx={{ fontSize: 16, color: 'error.main' }} />
              )}
              <Typography
                variant="body2"
                sx={{
                  color: isPositive ? 'success.main' : 'error.main',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                }}
              >
                {trendValue}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              backgroundColor: iconBgColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

// Order Item Component
const OrderItem = ({ orderId, store, product, quantity, amount, status }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return { bg: '#e7f8f0', color: '#0f9d58' };
      case 'in transit':
        return { bg: '#e3f2fd', color: '#1976d2' };
      case 'pending':
        return { bg: '#fff8e1', color: '#f9a825' };
      default:
        return { bg: '#f5f5f5', color: '#757575' };
    }
  };

  const statusStyle = getStatusColor(status);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        py: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:last-child': {
          borderBottom: 'none',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, flex: 1 }}>
        <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {orderId}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
          {store}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, flex: 1, px: 2 }}>
        <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.primary' }}>
          {product}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
          {quantity}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-end', flex: 1 }}>
        <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {amount}
        </Typography>
        <Chip
          label={status}
          size="small"
          sx={{
            backgroundColor: statusStyle.bg,
            color: statusStyle.color,
            fontWeight: 600,
            fontSize: '0.75rem',
            height: 24,
            '& .MuiChip-label': {
              px: 1.5,
            },
          }}
        />
      </Box>
    </Box>
  );
};

// Top Product Item Component
const TopProductItem = ({ rank, image, name, quantitySold, revenue }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        py: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:last-child': {
          borderBottom: 'none',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
            color: 'text.secondary',
            minWidth: 32,
          }}
        >
          #{rank}
        </Typography>
        <Avatar
          src={image}
          alt={name}
          variant="rounded"
          sx={{
            width: 48,
            height: 48,
            borderRadius: 1.5,
          }}
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
            {name}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
            {quantitySold}
          </Typography>
        </Box>
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          color: 'success.main',
        }}
      >
        {revenue}
      </Typography>
    </Box>
  );
};

// Main Dashboard Component
const SellerDashboard = () => {
  // Dashboard Stats Data
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹45,231',
      trend: 'up',
      trendValue: '+20.1%',
      icon: <AttachMoney sx={{ fontSize: 28, color: '#0f9d58' }} />,
      iconBgColor: '#e7f8f0',
    },
    {
      title: 'Active Products',
      value: '24',
      trend: 'up',
      trendValue: '+4 new',
      icon: <Inventory2 sx={{ fontSize: 28, color: '#4285f4' }} />,
      iconBgColor: '#e3f2fd',
    },
    {
      title: 'Total Orders',
      value: '156',
      trend: 'up',
      trendValue: '+12.5%',
      icon: <ShoppingCart sx={{ fontSize: 28, color: '#8b5cf6' }} />,
      iconBgColor: '#f3e5f5',
    },
    {
      title: 'Active Buyers',
      value: '42',
      trend: 'down',
      trendValue: '-2.3%',
      icon: <People sx={{ fontSize: 28, color: '#ff9800' }} />,
      iconBgColor: '#fff3e0',
    },
  ];

  // Recent Orders Data
  const recentOrders = [
    {
      orderId: '#ORD-001',
      store: 'Ram Stores',
      product: 'Tomatoes',
      quantity: '50 kg',
      amount: '₹2,500',
      status: 'Delivered',
    },
    {
      orderId: '#ORD-002',
      store: 'Fresh Mart',
      product: 'Potatoes',
      quantity: '100 kg',
      amount: '₹3,000',
      status: 'In Transit',
    },
    {
      orderId: '#ORD-003',
      store: 'Green Grocers',
      product: 'Onions',
      quantity: '75 kg',
      amount: '₹2,250',
      status: 'Pending',
    },
    {
      orderId: '#ORD-004',
      store: 'City Market',
      product: 'Carrots',
      quantity: '30 kg',
      amount: '₹1,800',
      status: 'Delivered',
    },
  ];

  // Top Selling Products Data
  const topProducts = [
    {
      rank: 1,
      image: '/api/placeholder/48/48',
      name: 'Fresh Tomatoes',
      quantitySold: '450 kg sold',
      revenue: '₹22,500',
    },
    {
      rank: 2,
      image: '/api/placeholder/48/48',
      name: 'Spinach',
      quantitySold: '320 kg sold',
      revenue: '₹19,200',
    },
    {
      rank: 3,
      image: '/api/placeholder/48/48',
      name: 'Potatoes',
      quantitySold: '600 kg sold',
      revenue: '₹18,000',
    },
    {
      rank: 4,
      image: '/api/placeholder/48/48',
      name: 'Carrots',
      quantitySold: '280 kg sold',
      revenue: '₹16,800',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
        py: 4,
      }}
    >
      <Container maxWidth="xl">
        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...stat} />
            </Grid>
          ))}
        </Grid>

        {/* Recent Orders and Top Products */}
        <Grid container spacing={3}>
          {/* Recent Orders Section */}
          <Grid item xs={12} lg={7}>
            <Card
              sx={{
                boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
                borderRadius: 2,
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      mb: 0.5,
                    }}
                  >
                    Recent Orders
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                    }}
                  >
                    Your latest transactions
                  </Typography>
                </Box>
                <Box>
                  {recentOrders.map((order, index) => (
                    <OrderItem key={index} {...order} />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Top Selling Products Section */}
          <Grid item xs={12} lg={5}>
            <Card
              sx={{
                boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
                borderRadius: 2,
                height: '100%',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      mb: 0.5,
                    }}
                  >
                    Top Selling Products
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                    }}
                  >
                    Best performers this month
                  </Typography>
                </Box>
                <Box>
                  {topProducts.map((product, index) => (
                    <TopProductItem key={index} {...product} />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SellerDashboard;

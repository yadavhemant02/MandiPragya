import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Box,
  Typography,
  Stack,
  Button,
  Divider,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import InventoryIcon from '@mui/icons-material/Inventory'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AnalyticsIcon from '@mui/icons-material/Analytics'
import SettingsIcon from '@mui/icons-material/Settings'
import LogoutIcon from '@mui/icons-material/Logout'

const SproutIcon = ({ size = 30 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 30 30" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Ground Line */}
    <path 
      d="M9 21 L21 21" 
      stroke="#ffffff" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    {/* Stem */}
    <path 
      d="M15 21 L15 13" 
      stroke="#ffffff" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    {/* Left Leaf - Teardrop shape */}
    <path 
      d="M15 13 Q13 10 11 11 Q13 11 15 13" 
      stroke="#ffffff" 
      strokeWidth="2" 
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right Leaf - Teardrop shape */}
    <path 
      d="M15 13 Q17 10 19 11 Q17 11 15 13" 
      stroke="#ffffff" 
      strokeWidth="2" 
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const SellerSideBar = ({ onLogout }) => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, path: '/seller/dashboard' },
    { id: 'products', label: 'Products', icon: InventoryIcon, path: '/seller/product-list' },
    { id: 'orders', label: 'Orders', icon: ShoppingCartIcon, path: '/seller/orders' },
    { id: 'analytics', label: 'Analytics', icon: AnalyticsIcon, path: '/seller/analytics' },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, path: '/seller/settings' },
  ]

  // Determine active item based on current location
  const getActiveItem = () => {
    const currentPath = location.pathname
    const activeItem = menuItems.find(item => currentPath === item.path)
    return activeItem?.id || 'dashboard'
  }

  const activeItem = getActiveItem()

  const handleItemClick = (path) => {
    navigate(path)
  }

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout()
    } else {
      // Default logout behavior - navigate to login
      navigate('/auth')
    }
  }

  return (
    <Box
      sx={{
        width: '280px',
        height: '100vh',
        backgroundColor: '#ffffff',
        borderLeft: '3px solid #e3f2fd',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Roboto', 'Open Sans', 'Lato', sans-serif",
        padding: '24px 16px',
        overflow: 'hidden',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {/* Top Section - Logo and Brand */}
      <Box sx={{ mb: 3, flexShrink: 0 }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
          <Box
            sx={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#22c55e',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <SproutIcon size={30} />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#1f2937',
                lineHeight: 1.2,
                mb: 0,
                whiteSpace: 'nowrap',
                overflow: 'visible',
                textOverflow: 'clip',
              }}
            >
              Fresh Mandi
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '14px',
                fontWeight: 400,
                color: '#4b5563',
                lineHeight: 1.2,
                mb: 0,
                whiteSpace: 'nowrap',
                overflow: 'visible',
                textOverflow: 'clip',
              }}
            >
              Seller Portal
            </Typography>
          </Box>
        </Stack>
        <Divider sx={{ mt: 2, borderColor: '#e5e7eb' }} />
      </Box>

      {/* Navigation Section */}
      <Stack 
        spacing={1} 
        sx={{ 
          flex: 1, 
          overflowY: 'auto',
          overflowX: 'visible',
          minHeight: 0,
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#d1d5db',
            borderRadius: '3px',
          },
        }}
      >
        {menuItems.map((item) => {
          const IconComponent = item.icon
          const isActive = activeItem === item.id

          return (
            <Button
              key={item.id}
              onClick={() => handleItemClick(item.path)}
              startIcon={<IconComponent />}
              fullWidth
              sx={{
                justifyContent: 'flex-start',
                padding: '12px 16px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: isActive ? 600 : 400,
                textTransform: 'none',
                backgroundColor: isActive ? '#22c55e' : 'transparent',
                color: isActive ? '#ffffff' : '#1f2937',
                whiteSpace: 'nowrap',
                overflow: 'visible',
                textOverflow: 'clip',
                '&:hover': {
                  backgroundColor: isActive ? '#16a34a' : '#f3f4f6',
                  color: isActive ? '#ffffff' : '#1f2937',
                },
                '& .MuiSvgIcon-root': {
                  fontSize: '20px',
                  color: isActive ? '#ffffff' : '#1f2937',
                  flexShrink: 0,
                },
              }}
            >
              {item.label}
            </Button>
          )
        })}
      </Stack>

      {/* Bottom Section - Logout Button */}
      <Box sx={{ mt: 'auto', pt: 2, flexShrink: 0 }}>
        <Button
          onClick={handleLogoutClick}
          startIcon={<LogoutIcon />}
          fullWidth
          sx={{
            justifyContent: 'flex-start',
            padding: '12px 16px',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 400,
            textTransform: 'none',
            color: '#dc2626',
            border: '1px solid #dc2626',
            backgroundColor: 'transparent',
            whiteSpace: 'nowrap',
            overflow: 'visible',
            textOverflow: 'clip',
            '&:hover': {
              backgroundColor: '#fee2e2',
              borderColor: '#dc2626',
            },
            '& .MuiSvgIcon-root': {
              fontSize: '20px',
              color: '#dc2626',
              flexShrink: 0,
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  )
}

export default SellerSideBar


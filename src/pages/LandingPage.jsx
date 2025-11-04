import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, CircularProgress, Stack } from '@mui/material'

const SproutIcon = ({ size = 50 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 50 50" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Ground Line */}
    <path 
      d="M15 35 L35 35" 
      stroke="#ffffff" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    {/* Stem */}
    <path 
      d="M25 35 L25 22" 
      stroke="#ffffff" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    {/* Left Leaf - Teardrop shape */}
    <path 
      d="M25 22 Q22 18 19 20 Q22 19 25 22" 
      stroke="#ffffff" 
      strokeWidth="2.5" 
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right Leaf - Teardrop shape */}
    <path 
      d="M25 22 Q28 18 31 20 Q28 19 25 22" 
      stroke="#ffffff" 
      strokeWidth="2.5" 
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const LandingPage = () => {
  const navigate = useNavigate()

  useEffect(() => {
    // Navigate after 4 seconds
    const timer = setTimeout(() => {
      navigate('/auth')
    }, 4000) // 4 seconds

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(180deg, #86efac 0%, #22c55e 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 0,
        padding: 0,
        fontFamily: "'Roboto', 'Open Sans', 'Lato', sans-serif",
      }}
    >
      <Stack
        direction="column"
        spacing={2.5}
        alignItems="center"
        justifyContent="center"
      >
        {/* Logo with Sprout Icon */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            mb: 1.25,
          }}
        >
          <Box
            sx={{
              width: '120px',
              height: '120px',
              borderRadius: '16px',
              backgroundColor: '#22c55e',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <SproutIcon size={50} />
          </Box>
        </Box>

        {/* Main Title */}
        <Typography
          variant="h1"
          sx={{
            fontSize: '48px',
            fontWeight: 700,
            color: '#ffffff',
            textAlign: 'center',
            letterSpacing: '1px',
            mb: 0,
          }}
        >
          Fresh Mandi
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body1"
          sx={{
            fontSize: '18px',
            fontWeight: 400,
            color: '#ffffff',
            textAlign: 'center',
            letterSpacing: '0.5px',
            mb: 0,
          }}
        >
          Seller & Farmer Platform
        </Typography>

        {/* Loading Spinner */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            mt: 2.5,
          }}
        >
          <CircularProgress
            size={40}
            thickness={4}
            sx={{
              color: '#ffffff',
              '& .MuiCircularProgress-circle': {
                strokeLinecap: 'round',
              },
            }}
          />
        </Box>
      </Stack>
    </Box>
  )
}

export default LandingPage
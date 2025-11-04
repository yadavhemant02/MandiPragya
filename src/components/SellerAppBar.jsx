import React from 'react'
import {
  Box,
  Typography,
  Stack,
  Avatar,
} from '@mui/material'

const SellerAppBar = ({ 
  pageTitle = 'Overview',
  userName = 'John Farmer',
  companyName = 'Green Farm Produce'
}) => {
  // Get initials from username
  const getInitials = (name) => {
    if (!name) return 'U'
    const names = name.split(' ')
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: '#ffffff',
        padding: '20px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #e5e7eb',
        fontFamily: "'Roboto', 'Open Sans', 'Lato', sans-serif",
        boxSizing: 'border-box',
        overflow: 'visible',
        minHeight: '72px',
      }}
    >
      {/* Left Section - Page Title */}
      <Typography
        variant="h1"
        sx={{
          fontSize: '28px',
          fontWeight: 700,
          color: '#1f2937',
          m: 0,
          whiteSpace: 'nowrap',
          overflow: 'visible',
          textOverflow: 'clip',
          lineHeight: 1.2,
        }}
      >
        {pageTitle}
      </Typography>

      {/* Right Section - User Information */}
      <Stack direction="row" spacing={2} alignItems="center" sx={{ flexShrink: 0 }}>
        <Stack spacing={0} alignItems="flex-end" sx={{ minWidth: 0 }}>
          <Typography
            variant="body1"
            sx={{
              fontSize: '16px',
              fontWeight: 500,
              color: '#1f2937',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'visible',
              textOverflow: 'clip',
            }}
          >
            {userName}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: '14px',
              fontWeight: 400,
              color: '#6b7280',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'visible',
              textOverflow: 'clip',
            }}
          >
            {companyName}
          </Typography>
        </Stack>
        <Avatar
          sx={{
            width: '48px',
            height: '48px',
            backgroundColor: '#22c55e',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '18px',
            flexShrink: 0,
          }}
        >
          {getInitials(userName)}
        </Avatar>
      </Stack>
    </Box>
  )
}

export default SellerAppBar


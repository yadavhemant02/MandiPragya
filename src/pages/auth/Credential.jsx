import React, { useState, useRef, useEffect } from 'react'
import {
  Box,
  Typography,
  Card,
  Stack,
  Button,
  TextField,
  InputAdornment,
  ButtonGroup,
} from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import LockIcon from '@mui/icons-material/Lock'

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

const RightArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M4 6 L8 6 M8 6 L6.5 4.5 M8 6 L6.5 7.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Credential = () => {
  const [activeTab, setActiveTab] = useState('login')
  const [loginMethod, setLoginMethod] = useState('phone') // 'phone' or 'email'
  const [showOTP, setShowOTP] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const otpInputRefs = useRef([])
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // After successful login, show OTP screen
    if (activeTab === 'login') {
      setShowOTP(true)
    }
  }

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return // Only allow single digit
    const newOtp = [...otp]
    newOtp[index] = value.replace(/[^0-9]/g, '') // Only allow numbers
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpPaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6)
    const newOtp = [...otp]
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pastedData[i] || ''
    }
    setOtp(newOtp)
    const nextIndex = Math.min(pastedData.length, 5)
    otpInputRefs.current[nextIndex]?.focus()
  }

  const handleVerifyOTP = () => {
    const otpString = otp.join('')
    if (otpString.length === 6) {
      // Handle OTP verification here
      console.log('OTP Verified:', otpString)
      // After successful verification, navigate to dashboard or next screen
    }
  }

  const handleResendOTP = () => {
    setOtp(['', '', '', '', '', ''])
    otpInputRefs.current[0]?.focus()
    // Handle resend OTP logic here
    console.log('Resending OTP...')
  }

  // Auto-focus first OTP input when screen appears
  useEffect(() => {
    if (showOTP) {
      setTimeout(() => {
        otpInputRefs.current[0]?.focus()
      }, 100)
    }
  }, [showOTP])

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(180deg,rgb(213, 250, 231) 0%,rgb(190, 249, 222) 100%)',
        display: 'flex',
        fontFamily: "'Roboto', 'Open Sans', 'Lato', sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* Left Section */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: { xs: '40px', md: '60px 80px' },
          marginLeft:'30px'
        }}
      >
        <Box
          sx={{
            maxWidth: '600px',
            width: '100%',
          }}
        >
          {/* Logo and Brand */}
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 7.5 }}>
            <Box
              sx={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#22c55e',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <SproutIcon size={30} />
            </Box>
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#1f2937',
                  lineHeight: 1.2,
                  mb: 0,
                }}
              >
                Fresh Mandi
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#4b5563',
                  lineHeight: 1.2,
                  mb: 0,
                }}
              >
                Seller & Farmer
              </Typography>
            </Box>
          </Stack>

          {/* Main Heading */}
          <Typography
            variant="h1"
            sx={{
              fontSize: '48px',
              fontWeight: 700,
              color: '#1f2937',
              mb: 2.5,
              lineHeight: 1.2,
            }}
          >
            Grow Your Business
          </Typography>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              fontSize: '16px',
              fontWeight: 400,
              color: '#6b7280',
              mb: 5,
              lineHeight: 1.6,
            }}
          >
            Connect directly with buyers, manage your inventory, and track your sales all in one place.
          </Typography>

          {/* Features List */}
          <Stack spacing={2.5}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '15%',
                  backgroundColor: '#22c55e',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                <RightArrowIcon />
              </Box>
              <Typography
                sx={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#6b7280',
                }}
              >
                Real-time product bidding
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '15%',
                  backgroundColor: '#22c55e',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                <RightArrowIcon />
              </Box>
              <Typography
                sx={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#6b7280',
                }}
              >
                Direct buyer connections
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '15%',
                  backgroundColor: '#22c55e',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                <RightArrowIcon />
              </Box>
              <Typography
                sx={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#6b7280',
                }}
              >
                Inventory management
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Box>

      {/* Right Section */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: { xs: '20px', md: '40px' },
          marginRight:'30px'
        }}
      >
        {showOTP ? (
          // OTP Verification Card
          <Card
            sx={{
              borderRadius: '24px',
              padding: '48px',
              width: '100%',
              maxWidth: '480px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
              backgroundColor: '#ffffff',
            }}
          >
            <Stack spacing={3} alignItems="center">
              {/* Title */}
              <Typography
                variant="h2"
                sx={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#1f2937',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                Verify OTP
              </Typography>

              {/* Instruction Text */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: '17px',
                  fontWeight: 400,
                  color: '#6b7280',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                We've sent a 6-digit code to {formData.phoneNumber || formData.email}
              </Typography>

              {/* OTP Input Fields */}
              <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ width: '100%', mb: 1 }}>
                {otp.map((digit, index) => (
                  <TextField
                    key={index}
                    inputRef={(el) => (otpInputRefs.current[index] = el)}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    onPaste={handleOtpPaste}
                    inputProps={{
                      maxLength: 1,
                      style: {
                        textAlign: 'center',
                        fontSize: '24px',
                        fontWeight: 600,
                        padding: '12px',
                      },
                    }}
                    sx={{
                      width: '56px',
                      height: '56px',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        backgroundColor: '#f5f5f5',
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                          borderWidth: '1px',
                        },
                        '&:hover fieldset': {
                          borderColor: '#d1d5db',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#22c55e',
                          borderWidth: '2px',
                        },
                      },
                      '& .MuiOutlinedInput-input': {
                        padding: 0,
                      },
                    }}
                  />
                ))}
              </Stack>

              {/* Resend OTP Link */}
              <Button
                onClick={handleResendOTP}
                sx={{
                  color: '#22c55e',
                  fontSize: '16px',
                  fontWeight: 500,
                  textTransform: 'none',
                  padding: 0,
                  minWidth: 'auto',
                  '&:hover': {
                    backgroundColor: 'transparent',
                    textDecoration: 'underline',
                  },
                }}
              >
                Resend OTP
              </Button>
            </Stack>

            {/* Verify Button - Outside the Stack */}
            <Button
              onClick={handleVerifyOTP}
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: '#22c55e',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '14px 24px',
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'none',
                mt: 3,
                '&:hover': {
                  backgroundColor: '#16a34a',
                },
              }}
            >
              Verify & Continue
            </Button>
          </Card>
        ) : (
          // Login/Signup Card
          <Card
            sx={{
              borderRadius: '24px',
              padding: '48px',
              width: '100%',
              maxWidth: '480px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: '32px',
                fontWeight: 700,
                color: '#1f2937',
                mb: 1,
              }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: '16px',
                fontWeight: 400,
                color: '#6b7280',
                mb: 4,
              }}
            >
              Enter your details to continue
            </Typography>

          {/* Tabs */}
          <ButtonGroup
            variant="outlined"
            sx={{
              width: '100%',
              mb: 4,
              '& .MuiButton-root': {
                flex: 1,
                padding: '12px 24px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 500,
                textTransform: 'none',
                border: 'none',
                '&:not(:first-of-type)': {
                  borderLeft: 'none',
                },
              },
            }}
          >
            <Button
              onClick={() => setActiveTab('login')}
              sx={{
                backgroundColor: activeTab === 'login' ? '#f3f4f6' : '#ffffff',
                color: activeTab === 'login' ? '#1f2937' : '#9ca3af',
                '&:hover': {
                  backgroundColor: activeTab === 'login' ? '#f3f4f6' : '#ffffff',
                },
              }}
            >
              Login
            </Button>
            <Button
              onClick={() => setActiveTab('signup')}
              sx={{
                backgroundColor: activeTab === 'signup' ? '#f3f4f6' : '#ffffff',
                color: activeTab === 'signup' ? '#1f2937' : '#9ca3af',
                '&:hover': {
                  backgroundColor: activeTab === 'signup' ? '#f3f4f6' : '#ffffff',
                },
              }}
            >
              Sign Up
            </Button>
          </ButtonGroup>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              {activeTab === 'signup' && (
                <Box>
                  <TextField
                    fullWidth
                    name="fullName"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required={activeTab === 'signup'}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        paddingLeft: '16px',
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: '#9ca3af' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography
                    component="label"
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#374151',
                      mt: 1,
                      display: 'block',
                    }}
                  >
                    Full Name
                  </Typography>
                </Box>
              )}

              {/* Show phone field in login mode if loginMethod is 'phone', always show in signup */}
              {(activeTab === 'signup' || (activeTab === 'login' && loginMethod === 'phone')) && (
                <Box>
                  <TextField
                    fullWidth
                    type="tel"
                    name="phoneNumber"
                    placeholder="+91 98765 43210"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required={activeTab === 'signup' || (activeTab === 'login' && loginMethod === 'phone')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        paddingLeft: '16px',
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon sx={{ color: '#9ca3af' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography
                    component="label"
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#374151',
                      mt: 1,
                      display: 'block',
                    }}
                  >
                    Phone Number
                  </Typography>
                </Box>
              )}

              {/* Show email field in login mode if loginMethod is 'email', always show in signup */}
              {(activeTab === 'signup' || (activeTab === 'login' && loginMethod === 'email')) && (
                <Box>
                  <TextField
                    fullWidth
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required={activeTab === 'signup' || (activeTab === 'login' && loginMethod === 'email')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        paddingLeft: '16px',
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: '#9ca3af' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography
                    component="label"
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#374151',
                      mt: 1,
                      display: 'block',
                    }}
                  >
                    Email
                  </Typography>
                </Box>
              )}

              {/* Show password field only when login with email */}
              {activeTab === 'login' && loginMethod === 'email' && (
                <Box>
                  <TextField
                    fullWidth
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required={activeTab === 'login' && loginMethod === 'email'}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        paddingLeft: '16px',
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: '#9ca3af' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography
                    component="label"
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#374151',
                      mt: 1,
                      display: 'block',
                    }}
                  >
                    Password
                  </Typography>
                </Box>
              )}

              {/* Toggle login method link - shown only in login mode */}
              {activeTab === 'login' && (
                <Box sx={{ textAlign: 'center', mt: 1 }}>
                  <Button
                    onClick={() => setLoginMethod(loginMethod === 'phone' ? 'email' : 'phone')}
                    sx={{
                      color: '#22c55e',
                      fontSize: '14px',
                      fontWeight: 500,
                      textTransform: 'none',
                      padding: 0,
                      minWidth: 'auto',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {loginMethod === 'phone' ? 'Login with Email' : 'Login with Number'}
                  </Button>
                </Box>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: '#22c55e',
                  color: '#ffffff',
                  borderRadius: '12px',
                  padding: '14px 24px',
                  fontSize: '16px',
                  fontWeight: 600,
                  textTransform: 'none',
                  mt: 1,
                  '&:hover': {
                    backgroundColor: '#16a34a',
                  },
                }}
              >
                {activeTab === 'login' ? 'Login' : 'Create Account'}
              </Button>
            </Stack>
          </Box>
          </Card>
        )}
      </Box>
    </Box>
  )
}

export default Credential
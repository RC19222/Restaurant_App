import React from 'react'
import { Box, Typography, Button } from '@mui/material' // updated
import { Link } from 'react-router-dom'
import Banner from '../images/banner.jpeg' // adjust path/filename as needed

function Home() {
  
  return (
    <>
      <Box className='custom-box'sx={{
        height:'90vh',
        display:'flex',
        flexDirection:'column',
        justifyContent:'center',
        alignItems:'flecxstart',
        backgroundImage:`url(${Banner})`,
        backgroundSize:'cover',
        backgroundPosition:'center',
        px:2,
      
         // to offset fixed header height
      }}>
        <div className='name'><h1>Food Website</h1></div>
        <Box
        className='info-box'
          sx={{
            display:'flex',
            flexDirection:'column',
            gap:2,
            justifyContent:'center',
            alignItems:'flex-start',              // changed: was { xs:'center', sm:'flex-start' }
            textAlign:'left',                     // changed: was { xs:'center', sm:'left' }
            backgroundColor:'rgba(255, 255, 255, 0.75)',
            padding:{ xs: '16px 18px', sm:'24px 28px' },
            borderRadius:'12px',
            backdropFilter:'blur(2px)',
            maxWidth: { sm: '420px' },
            width:'100%',
             mt: '-100px',  // 👈 move up
             ml: '100px',   // 👈 move right
            
          }}>
            <Typography variant="h4" color="black" sx={{ fontWeight:700, lineHeight:1.15 }}>
              Kick Out Your Cravings
            </Typography>
            <Button
              component={Link}
              to="/menu"
              variant="contained"
              color="primary"
              sx={{
                textTransform:'uppercase',
                letterSpacing:'.5px',
                fontWeight:600,
                px:3,
                borderRadius:'30px',
              }}
            >
              Order Now
            </Button>
        </Box>
      </Box>
      <Box
      sx={{display:{sm:'none'},height:'64px',color:'white',backgroundColor:'red'}}
      >
        This is text
      </Box>

    </>
  )
}

export default Home

import React from 'react'
import { Box ,Typography} from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import TelegramIcon from '@mui/icons-material/Telegram';
function Footer() {
  return (
    <>

        <Box sx={{position:'fixed',bottom:0,width:'100%',backgroundColor:'black',}}>
            <Box sx={{display:'flex',justifyContent:'center','& svg:hover':{cursor:'pointer',color:'goldenrod',transform:'translateY(5px)',transition:'all'}}}>
                <InstagramIcon sx={{color:'white',fontSize:'40px',marginTop:'10px',marginLeft:'10px'}}/>
                <XIcon sx={{color:'white',fontSize:'40px',marginTop:'10px',marginLeft:'10px'}}/>
                <TelegramIcon sx={{color:'white',fontSize:'40px',marginTop:'10px',marginLeft:'10px'}}/>
            </Box>
            <Typography variant='h6' align='center' sx={{color:'white',padding:'10px 0px'}}>
                All rights reserved &copy; My Restaurant 2025

            </Typography>

        </Box>
    </>
  )
}

export default Footer
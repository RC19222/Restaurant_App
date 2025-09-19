import React from 'react'
import { AppBar, Box, Typography, Toolbar, IconButton ,Drawer, Divider} from '@mui/material'
import { NavLink } from 'react-router-dom'
import '../../styling/nav.css'
import FoodBankIcon from '@mui/icons-material/FoodBank'
import MenuIcon from '@mui/icons-material/Menu'

function Header() {
  const [bool,setBool] = React.useState(false);

  //handleToggler

  const handleToggler=()=>{
    setBool(!bool);
  }
  //component
  const drawer=()=>{
    return (
      <>
      
      
      
      
      <Typography
              variant="h6"
              className="brand-title"
              sx={{ display: 'flex', alignItems: 'center', color: 'black' }} // Text & icon white
            >
              <FoodBankIcon sx={{ mr: 1, color: 'white' }} /> {/* Corrected icon color */}
              My Restaurant
            </Typography>
            <Divider/>
     <Box sx={{ display: { sm: 'block' } ,backgroundColor: 'white',width: '150px'}} className="nav-container">
              <ul className="mobile-menu">
                <li>
                  <NavLink to="/" end>Home</NavLink>
                </li>
                <li>
                  <NavLink to="/menu">Menu</NavLink>
                </li>
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
                <li>
                  <NavLink to="/contact">Contact</NavLink>
                </li>
              </ul>
            </Box>
            
      </>
    )
  }
  return (
    <>
      {/* <Box className="home-root"> */}
        <AppBar
          position="static"
          component="nav"
          className="home-appbar"
          sx={{ backgroundColor: "black" }}
        >
          <Toolbar className="home-toolbar">
            {/* Menu Button for Mobile */}
            <IconButton
              aria-label="menu"
              sx={{ mr: 2, display: { sm: 'none' }, color: 'white' }}  // Corrected color
              edge='start'
              onClick={handleToggler}
            >
              <MenuIcon />
            </IconButton>

            {/* Brand Title */}
            <Typography
              variant="h6"
              className="brand-title"
              sx={{ display: 'flex', alignItems: 'center', color: 'white' }} // Text & icon white
            >
              <FoodBankIcon sx={{ mr: 1, color: 'white' }} /> {/* Corrected icon color */}
              My Restaurant
            </Typography>
          



            {/* Navigation Links */}
            {/* //xs:none : to hide mobile view in normal page*/}
            <Box sx={{ display: { xs: 'none', sm: 'block' } }} className="nav-container">
              <ul className="navigation-menu">
                <li>
                  <NavLink to="/" end>Home</NavLink>
                </li>
                <li>
                  <NavLink to="/menu">Menu</NavLink>
                </li>
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
                <li>
                  <NavLink to="/contact">Contact</NavLink>
                </li>
              </ul>
            </Box>
          </Toolbar>
        </AppBar>
        
          <Drawer open={bool} onClose={handleToggler}
          anchor="left"
          sx={{ display: { xs: 'block', sm: 'none' },
          "& .MuiDrawer-paper": { boxSizing: 'border-box', width: 200 }
          }}>
            {drawer()}
          </Drawer>
        {/* </Box> */}
        
      
      
    </>
  )
}

export default Header

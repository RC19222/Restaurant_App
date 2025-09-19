import React from 'react'
import { Box ,Paper,Table,TableContainer,Typography,TableHead,TableRow, TableCell} from '@mui/material'
function Contact() {
  return (
    <>
    <Box >


      <Typography variant='h4' sx={{fontWeight:700,ml:'20px',mt:'20px'}}>

        Contact Us
      </Typography>
    </Box>
    <TableContainer component={{Paper}}>
      <Table aria-label='contact-table'> 
        <TableHead>
          <TableRow>
            <TableCell>
              Contact Details
            </TableCell>
            
          </TableRow>
        </TableHead>


      </Table>

    </TableContainer>


    
    </>
  )
}

export default Contact
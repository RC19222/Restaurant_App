import React from "react";
import { Container, Typography, Box, Card, CardContent, Grid } from "@mui/material";

export default function About() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Heading */}
      <Typography variant="h3" align="center" gutterBottom fontWeight="bold">
        About Us
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" paragraph>
        We are passionate about delivering quality experiences through our product.
        Our mission is to make your life easier, one step at a time.
      </Typography>

      {/* Team Section */}
      <Box mt={6}>
        <Typography variant="h4" align="center" gutterBottom>
          Our Team
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {["Akshay", "Sonia", "Rahul"].map((member, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  textAlign: "center",
                  borderRadius: 4,
                  boxShadow: 3,
                  transition: "transform 0.3s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              >
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {member}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {index === 0 ? "Founder & CEO" : index === 1 ? "Designer" : "Developer"}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Mission Section */}
      <Box mt={6} textAlign="center">
        <Typography variant="h4" gutterBottom>
          Our Mission
        </Typography>
        <Typography variant="body1" color="text.secondary" maxWidth="sm" mx="auto">
          We aim to build a community around our product where users feel heard,
          valued, and supported. Our team is committed to constantly improving
          and innovating to make a real difference.
        </Typography>
      </Box>
    </Container>
  );
}

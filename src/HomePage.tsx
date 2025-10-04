import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box, Grid, Card, CardContent, CardMedia, Divider } from '@mui/material';
import { products } from './products';

function HomePage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {/* Elegant Navigation */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: 'white',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', py: 2 }}>
          <Box sx={{ flex: 1 }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: 'primary.main',
              textDecoration: 'none',
              fontWeight: 300,
              letterSpacing: '0.2em',
              fontSize: '1.1rem',
            }}
          >
            MODEST MOVES
          </Typography>
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
            <Button
              color="primary"
              component={Link}
              to="/"
              sx={{
                '&:hover': { backgroundColor: 'transparent', color: 'secondary.main' }
              }}
            >
              Home
            </Button>
            <Button
              color="primary"
              sx={{
                '&:hover': { backgroundColor: 'transparent', color: 'secondary.main' }
              }}
            >
              Collections
            </Button>
            <Button
              color="primary"
              sx={{
                '&:hover': { backgroundColor: 'transparent', color: 'secondary.main' }
              }}
            >
              About
            </Button>
            <Button
              color="primary"
              sx={{
                '&:hover': { backgroundColor: 'transparent', color: 'secondary.main' }
              }}
            >
              Contact
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 50%, rgba(201, 166, 104, 0.05) 0%, transparent 50%)',
          }
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', position: 'relative', py: 10 }}>
            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                mb: 3,
                animation: 'fadeInUp 1s ease-out',
                '@keyframes fadeInUp': {
                  from: { opacity: 0, transform: 'translateY(30px)' },
                  to: { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              Refined Elegance
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
              <Divider
                sx={{
                  width: '80px',
                  borderColor: 'secondary.main',
                  borderWidth: '1px',
                }}
              />
            </Box>
            <Typography
              variant="h5"
              component="p"
              color="text.secondary"
              sx={{
                mb: 6,
                maxWidth: '600px',
                mx: 'auto',
                fontWeight: 300,
                lineHeight: 1.8,
                animation: 'fadeInUp 1s ease-out 0.2s both',
                '@keyframes fadeInUp': {
                  from: { opacity: 0, transform: 'translateY(30px)' },
                  to: { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              Discover timeless pieces crafted with exceptional attention to detail,
              where modesty meets contemporary sophistication
            </Typography>
            <Button
              variant="outlined"
              size="large"
              color="primary"
              sx={{
                px: 6,
                py: 1.5,
                fontSize: '0.875rem',
                animation: 'fadeInUp 1s ease-out 0.4s both',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                },
                '@keyframes fadeInUp': {
                  from: { opacity: 0, transform: 'translateY(30px)' },
                  to: { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              Explore Collection
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Featured Products Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="h2"
            component="h2"
            gutterBottom
            sx={{ mb: 2 }}
          >
            Curated Collection
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Divider
              sx={{
                width: '60px',
                borderColor: 'secondary.main',
                borderWidth: '1px',
              }}
            />
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '500px', mx: 'auto' }}>
            Each piece is thoughtfully designed to embody grace, sophistication, and timeless beauty
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {products.map((product, index) => (
            <Grid item xs={12} sm={6} md={4} key={product.name}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  animation: `fadeInUp 0.8s ease-out ${index * 0.15}s both`,
                  '@keyframes fadeInUp': {
                    from: { opacity: 0, transform: 'translateY(30px)' },
                    to: { opacity: 1, transform: 'translateY(0)' }
                  }
                }}
                component={Link}
                to={`/products/${encodeURIComponent(product.name)}`}
              >
                <CardMedia
                  component="img"
                  height="400"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    objectFit: 'cover',
                  }}
                />
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', py: 4 }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                      mb: 2,
                      fontWeight: 400,
                    }}
                  >
                    {product.name}
                  </Typography>
                  <Typography
                    variant="h6"
                    color="secondary.main"
                    sx={{
                      fontWeight: 500,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {product.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Brand Promise Section */}
      <Box
        sx={{
          backgroundColor: '#1a1a1a',
          color: 'white',
          py: 12,
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              component="h2"
              gutterBottom
              sx={{
                mb: 3,
                color: 'white',
              }}
            >
              The Art of Modest Luxury
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
              <Divider
                sx={{
                  width: '60px',
                  borderColor: 'secondary.main',
                  borderWidth: '1px',
                }}
              />
            </Box>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 2,
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1.1rem',
              }}
            >
              We believe that true elegance is timeless. Our collection celebrates the beauty
              of modesty through impeccable craftsmanship, luxurious fabrics, and designs that
              transcend fleeting trends. Each piece is created to empower you with confidence
              and grace.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          px: 2,
          backgroundColor: 'white',
          borderTop: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ letterSpacing: '0.2em', mb: 2 }}>
                MODEST MOVES
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Timeless elegance for the modern woman
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '0.875rem', mb: 2 }}>
                CUSTOMER CARE
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Contact Us
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Shipping & Returns
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Size Guide
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '0.875rem', mb: 2 }}>
                CONNECT
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Instagram
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Pinterest
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'secondary.main' } }}>
                  Newsletter
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="body2" align="center" color="text.secondary">
            © {new Date().getFullYear()} Modest Moves. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
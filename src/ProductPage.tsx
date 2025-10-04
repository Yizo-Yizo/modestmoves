import React from 'react';
import { useParams } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box, Grid, Divider, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { products } from './products';

function ProductPage() {
  const { productName } = useParams<{ productName: string }>();
  const product = products.find(p => p.name === (productName && decodeURIComponent(productName)));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {/* Navigation */}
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

      <Container component="main" sx={{ flex: '1 0 auto', py: 8 }}>
        <IconButton
          component={Link}
          to="/"
          sx={{
            mb: 4,
            color: 'primary.main',
            '&:hover': { color: 'secondary.main' }
          }}
        >
          <ArrowBackIcon />
          <Typography variant="body2" sx={{ ml: 1 }}>
            Back to Collection
          </Typography>
        </IconButton>

        {product ? (
          <Grid container spacing={8}>
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  width: '100%',
                  height: '700px',
                  backgroundColor: '#f5f5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ position: 'sticky', top: 100 }}>
                <Typography
                  variant="h3"
                  component="h1"
                  gutterBottom
                  sx={{ mb: 3, fontWeight: 300 }}
                >
                  {product.name}
                </Typography>

                <Typography
                  variant="h4"
                  color="secondary.main"
                  sx={{
                    mb: 4,
                    fontWeight: 400,
                  }}
                >
                  {product.price}
                </Typography>

                <Divider sx={{ mb: 4 }} />

                <Typography
                  variant="body1"
                  paragraph
                  sx={{
                    mb: 4,
                    lineHeight: 2,
                    color: 'text.secondary',
                  }}
                >
                  {product.description}
                </Typography>

                <Box sx={{ mb: 4 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    Size
                  </Typography>
                  <Grid container spacing={2}>
                    {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                      <Grid item key={size}>
                        <Button
                          variant="outlined"
                          sx={{
                            minWidth: '60px',
                            '&:hover': {
                              backgroundColor: 'primary.main',
                              color: 'white',
                            }
                          }}
                        >
                          {size}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{
                    mb: 2,
                    py: 2,
                    backgroundColor: 'primary.main',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    }
                  }}
                >
                  Add to Cart
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  size="large"
                  sx={{ py: 2 }}
                >
                  Add to Wishlist
                </Button>

                <Box sx={{ mt: 6 }}>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    <strong>Composition:</strong> Premium fabric blend
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    <strong>Care:</strong> Dry clean only
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    <strong>Made in:</strong> Italy
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h4" gutterBottom>
              Product Not Found
            </Typography>
            <Button
              variant="outlined"
              component={Link}
              to="/"
              sx={{ mt: 3 }}
            >
              Return to Collection
            </Button>
          </Box>
        )}
      </Container>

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

export default ProductPage;
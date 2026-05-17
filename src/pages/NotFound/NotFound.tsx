import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 3,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 96,
          height: 96,
          borderRadius: 4,
          background: 'linear-gradient(135deg, #6C63FF22, #43D9A222)',
          border: '1px solid rgba(108,99,255,0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        <SentimentDissatisfiedIcon sx={{ fontSize: 48, color: 'primary.main' }} />
      </Box>

      <Typography
        variant="h1"
        fontWeight={900}
        sx={{ fontSize: { xs: 72, sm: 96 }, lineHeight: 1, color: 'primary.main' }}
      >
        404
      </Typography>

      <Typography variant="h5" fontWeight={700} mt={1} mb={1}>
        Page not found
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={4} maxWidth={340}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={() => navigate('/')}
        sx={{ borderRadius: 3, px: 4, boxShadow: '0 8px 24px rgba(108,99,255,0.35)' }}
      >
        Back to Dashboard
      </Button>
    </Box>
  );
}

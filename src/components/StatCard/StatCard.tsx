import { Card, CardContent, Typography, Box, Skeleton } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: number;
  icon: React.ReactNode;
  accent: string;
  loading?: boolean;
}

export function StatCard({ title, value, subtitle, change, icon, accent, loading }: StatCardProps) {
  if (loading) {
    return (
      <Card>
        <CardContent>
          <Skeleton height={100} />
        </CardContent>
      </Card>
    );
  }

  const positive = (change ?? 0) >= 0;

  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <Box
        sx={{
          position: 'absolute',
          top: -30,
          right: -30,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: accent,
          opacity: 0.1,
          filter: 'blur(35px)',
          pointerEvents: 'none',
        }}
      />

      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {title}
          </Typography>

          <Box
            sx={{
              p: 0.8,
              borderRadius: 2,
              background: `${accent}22`,
              color: accent,
              display: 'flex',
            }}
          >
            {icon}
          </Box>
        </Box>

        <Typography
          variant="h4"
          fontWeight={900}
          sx={{ mb: 0.3, fontSize: { xs: '1.4rem', sm: '1.8rem' }, color: accent }}
        >
          {value}
        </Typography>

        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}

        {change !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            {positive ? (
              <TrendingUpIcon sx={{ fontSize: 14, color: 'success.main' }} />
            ) : (
              <TrendingDownIcon sx={{ fontSize: 14, color: 'error.main' }} />
            )}

            <Typography
              variant="caption"
              fontWeight={700}
              color={positive ? 'success.main' : 'error.main'}
            >
              {positive ? '+' : ''}
              {change}%
            </Typography>

            <Typography variant="caption" color="text.secondary">
              vs last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

import {
  Box,
  Typography,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Alert,
} from '@mui/material';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import RefreshIcon from '@mui/icons-material/Refresh';
import { observer } from 'mobx-react-lite';
import { themeStore } from '../../stores/themeStore';
import { financeStore } from '../../stores/financeStore';
import { generateSeedTransactions } from '../../utils/seedData';

function SettingsPageBase() {
  function handleReset() {
    if (confirm('Reset all data to sample transactions? This cannot be undone.')) {
      financeStore.transactions = generateSeedTransactions();
      localStorage.removeItem('ft_transactions');
    }
  }

  function handleClear() {
    if (confirm('Delete ALL transactions? This cannot be undone.')) {
      financeStore.transactions = [];
      localStorage.removeItem('ft_transactions');
    }
  }

  return (
    <Box sx={{ maxWidth: 600 }}>
      <Typography variant="h5" fontWeight={800} mb={0.5}>
        Settings
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        App preferences and data management
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Appearance
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={themeStore.isDark}
                onChange={themeStore.toggleTheme}
                color="primary"
              />
            }
            label={
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Dark Mode
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Switch between light and dark theme
                </Typography>
              </Box>
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700} mb={1}>
            Data Management
          </Typography>

          <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
            These actions are irreversible. Please be careful.
          </Alert>

          <Divider sx={{ mb: 2, opacity: 0.1 }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Reset to Sample Data
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Replace all transactions with demo data
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="warning"
                startIcon={<RefreshIcon />}
                onClick={handleReset}
                size="small"
              >
                Reset
              </Button>
            </Box>

            <Divider sx={{ opacity: 0.1 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Clear All Transactions
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Delete every transaction permanently
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteForeverIcon />}
                onClick={handleClear}
                size="small"
              >
                Clear
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export const SettingsPage = observer(SettingsPageBase);

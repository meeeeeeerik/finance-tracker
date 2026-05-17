import { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  useMediaQuery,
  useTheme,
  Avatar,
  Divider,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { observer } from 'mobx-react-lite';
import { themeStore } from '../../stores/themeStore';
import { financeStore } from '../../stores/financeStore';
import { TransactionForm } from '../TransactionForm/TransactionForm';
import { fmtCurrency } from '../../utils/format';

const DRAWER = 230;

const nav = [
  { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
  { label: 'Transactions', path: '/transactions', icon: <ReceiptLongIcon /> },
  { label: 'Budget', path: '/budget', icon: <AccountBalanceWalletIcon /> },
  { label: 'Settings', path: '/settings', icon: <SettingsIcon /> },
];

function LayoutBase() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const dark = themeStore.isDark;
  const isSettings = location.pathname === '/settings';

  const sidebar = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2.5,
            background: 'linear-gradient(135deg,#6C63FF,#43D9A2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AttachMoneyIcon sx={{ color: 'white', fontSize: 22 }} />
        </Box>

        <Typography variant="h6" fontWeight={900} fontSize={15}>
          Finance<span style={{ color: '#6C63FF' }}>Track</span>
        </Typography>
      </Box>

      <Box
        sx={{
          mx: 2,
          mb: 2,
          p: 2,
          borderRadius: 3,
          background: 'linear-gradient(135deg,#6C63FF22,#43D9A222)',
          border: '1px solid rgba(108,99,255,0.2)',
        }}
      >
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          Total Balance
        </Typography>

        <Typography
          variant="h6"
          fontWeight={900}
          color={financeStore.balance >= 0 ? 'success.main' : 'error.main'}
        >
          {fmtCurrency(financeStore.balance)}
        </Typography>
      </Box>

      <Divider sx={{ opacity: 0.08, mb: 1 }} />

      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {nav.map((item) => {
          const active = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              onClick={() => {
                navigate(item.path);
                if (isMobile) setMobileOpen(false);
              }}
              sx={{
                borderRadius: 2.5,
                mb: 0.5,
                px: 1.5,
                backgroundColor: active ? 'primary.main' : 'transparent',
                color: active ? 'white' : 'text.secondary',
                '&:hover': {
                  backgroundColor: active
                    ? 'primary.main'
                    : dark
                      ? 'rgba(255,255,255,0.06)'
                      : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>{item.icon}</ListItemIcon>

              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontWeight: active ? 700 : 500, fontSize: 14 }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ opacity: 0.08 }} />

      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar
          sx={{
            width: 34,
            height: 34,
            background: 'linear-gradient(135deg,#6C63FF,#FF6584)',
            fontSize: 13,
          }}
        >
          MR
        </Avatar>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" fontWeight={700} fontSize={13} noWrap>
            Merdan Reyimov
          </Typography>

          <Typography variant="caption" color="text.secondary" noWrap>
            Personal account
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER,
              border: 'none',
              borderRight: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
            },
          }}
        >
          {sidebar}
        </Drawer>
      )}

      {isMobile && (
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{ '& .MuiDrawer-paper': { width: DRAWER } }}
        >
          {sidebar}
        </Drawer>
      )}

      <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            backgroundColor: 'background.paper',
            borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
            color: 'text.primary',
          }}
        >
          <Toolbar sx={{ gap: 1 }}>
            {isMobile && (
              <IconButton edge="start" onClick={() => setMobileOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}

            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ flexGrow: 1, fontSize: { xs: 15, sm: 18 } }}
            >
              {nav.find((n) => n.path === location.pathname)?.label ?? 'Finance Tracker'}
            </Typography>

            {!isSettings && (
              <Tooltip title="Add transaction">
                <IconButton
                  onClick={() => setAddOpen(true)}
                  sx={{
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': { backgroundColor: 'primary.dark' },
                    width: 36,
                    height: 36,
                  }}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}

            <Tooltip title="Toggle theme">
              <IconButton onClick={themeStore.toggleTheme}>
                {dark ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        <Box
          component="main"
          sx={{ flexGrow: 1, p: { xs: 2, sm: 3 }, maxWidth: 1400, width: '100%', mx: 'auto' }}
        >
          <Outlet />
        </Box>
      </Box>

      <TransactionForm open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
}

export const Layout = observer(LayoutBase);

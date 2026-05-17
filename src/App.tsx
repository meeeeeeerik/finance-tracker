import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { getTheme } from './theme';
import { themeStore } from './stores/themeStore';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Transactions } from './pages/Transactions/Transactions';
import { BudgetPage } from './pages/Budget/Budget';
import { SettingsPage } from './pages/Settings/Settings';
import { NotFound } from './pages/NotFound/NotFound';

function AppBase() {
  return (
    <ThemeProvider theme={getTheme(themeStore.isDark)}>
      <CssBaseline />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="budget" element={<BudgetPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export const App = observer(AppBase);

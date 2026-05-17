import { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import SavingsIcon from '@mui/icons-material/Savings';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { observer } from 'mobx-react-lite';
import { financeStore } from '../../stores/financeStore';
import { themeStore } from '../../stores/themeStore';
import { StatCard } from '../../components/StatCard/StatCard';
import { TransactionForm } from '../../components/TransactionForm/TransactionForm';
import { fmtCurrency, fmtDate } from '../../utils/format';
import { CATEGORY_META } from '../../utils/categories';

function DashboardBase() {
  const [addOpen, setAddOpen] = useState(false);

  const dark = themeStore.isDark;
  const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const textColor = dark ? '#777' : '#999';
  const tooltipText = dark ? '#e2e8f0' : '#1a202c';
  const tooltipStyle = {
    contentStyle: {
      backgroundColor: dark ? '#1e2235' : '#fff',
      border: '1px solid rgba(108,99,255,0.25)',
      borderRadius: 10,
    },
    labelStyle: { color: tooltipText, fontWeight: 600, marginBottom: 4 },
    itemStyle: { color: tooltipText },
  };

  const {
    balance,
    currentMonthIncome,
    currentMonthExpense,
    savingsRate,
    monthlySummary,
    expenseByCategory,
    filteredTransactions,
  } = financeStore;

  const recentTxs = filteredTransactions.slice(0, 8);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>
          Dashboard
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Your financial overview this month
        </Typography>
      </Box>

      <Grid container spacing={2} mb={3}>
        {[
          {
            title: 'Total Balance',
            value: fmtCurrency(balance),
            accent: '#6C63FF',
            icon: <AccountBalanceIcon fontSize="small" />,
          },
          {
            title: 'Monthly Income',
            value: fmtCurrency(currentMonthIncome),
            accent: '#43D9A2',
            icon: <TrendingUpIcon fontSize="small" />,
          },
          {
            title: 'Monthly Expenses',
            value: fmtCurrency(currentMonthExpense),
            accent: '#FF6B6B',
            icon: <TrendingDownIcon fontSize="small" />,
          },
          {
            title: 'Savings Rate',
            value: `${savingsRate}%`,
            accent: '#FFB547',
            icon: <SavingsIcon fontSize="small" />,
            subtitle: 'of monthly income saved',
          },
        ].map((s) => (
          <Grid item xs={6} md={3} key={s.title}>
            <StatCard {...s} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Income vs Expenses (6 months)
              </Typography>

              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={monthlySummary}>
                  <defs>
                    <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#43D9A2" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#43D9A2" stopOpacity={0} />
                    </linearGradient>

                    <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />

                  <XAxis
                    dataKey="month"
                    tick={{ fill: textColor, fontSize: 11 }}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{ fill: textColor, fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
                  />

                  <Tooltip {...tooltipStyle} formatter={(v: number) => [fmtCurrency(v), '']} />

                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#43D9A2"
                    strokeWidth={2}
                    fill="url(#incGrad)"
                    name="Income"
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#FF6B6B"
                    strokeWidth={2}
                    fill="url(#expGrad)"
                    name="Expense"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                This Month's Spending
              </Typography>

              {expenseByCategory.length === 0 ? (
                <Typography color="text.secondary" variant="body2">
                  No expenses this month
                </Typography>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={expenseByCategory}
                        dataKey="amount"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={3}
                      >
                        {expenseByCategory.map((e, i) => (
                          <Cell key={i} fill={e.color} />
                        ))}
                      </Pie>

                      <Tooltip {...tooltipStyle} formatter={(v: number) => [fmtCurrency(v), '']} />
                    </PieChart>
                  </ResponsiveContainer>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, mt: 1 }}>
                    {expenseByCategory.slice(0, 5).map((e) => (
                      <Box
                        key={e.category}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              backgroundColor: e.color,
                              flexShrink: 0,
                            }}
                          />

                          <Typography variant="caption" fontWeight={600}>
                            {CATEGORY_META[e.category].label}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Typography variant="caption" color="text.secondary">
                            {e.percent}%
                          </Typography>

                          <Typography variant="caption" fontWeight={700}>
                            {fmtCurrency(e.amount)}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Monthly Savings
              </Typography>

              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlySummary}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />

                  <XAxis
                    dataKey="month"
                    tick={{ fill: textColor, fontSize: 11 }}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{ fill: textColor, fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
                  />

                  <Tooltip {...tooltipStyle} formatter={(v: number) => [fmtCurrency(v), 'Saved']} />

                  <Bar dataKey="savings" radius={[6, 6, 0, 0]}>
                    {monthlySummary.map((s, i) => (
                      <Cell key={i} fill={s.savings >= 0 ? '#43D9A2' : '#FF6B6B'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={7}>
          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" fontWeight={700} mb={1}>
                Recent Transactions
              </Typography>

              <List disablePadding>
                {recentTxs.map((tx) => {
                  const meta = CATEGORY_META[tx.category];

                  return (
                    <ListItem
                      key={tx.id}
                      disablePadding
                      sx={{
                        py: 0.8,
                        borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 44 }}>
                        <Avatar
                          sx={{
                            width: 34,
                            height: 34,
                            backgroundColor: `${meta.color}22`,
                            color: meta.color,
                            fontSize: 16,
                          }}
                        >
                          {meta.label[0]}
                        </Avatar>
                      </ListItemIcon>

                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight={600} noWrap>
                            {tx.description}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {fmtDate(tx.date)}
                          </Typography>
                        }
                      />

                      <Typography
                        variant="body2"
                        fontWeight={800}
                        color={tx.type === 'income' ? 'success.main' : 'error.main'}
                        sx={{ flexShrink: 0 }}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {fmtCurrency(tx.amount)}
                      </Typography>
                    </ListItem>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <TransactionForm open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
}

export const Dashboard = observer(DashboardBase);

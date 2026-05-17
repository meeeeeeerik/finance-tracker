import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  TextField,
  IconButton,
  Chip,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import { observer } from 'mobx-react-lite';
import { financeStore } from '../../stores/financeStore';
import { CATEGORY_META } from '../../utils/categories';
import { fmtCurrency } from '../../utils/format';
import type { Category } from '../../types';

function BudgetPageBase() {
  const [editCat, setEditCat] = useState<Category | null>(null);
  const [editVal, setEditVal] = useState('');

  const budgets = financeStore.budgetsWithSpent;
  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const overBudget = budgets.filter((b) => b.spent > b.limit).length;

  function handleSave() {
    if (editCat && Number(editVal) > 0) {
      financeStore.updateBudgetLimit(editCat, Number(editVal));
    }
    setEditCat(null);
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={800}>
          Budget
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Track your monthly spending limits
        </Typography>
      </Box>

      <Grid container spacing={2} mb={3}>
        {[
          { label: 'Total Budget', value: fmtCurrency(totalBudget), color: '#6C63FF' },
          {
            label: 'Total Spent',
            value: fmtCurrency(totalSpent),
            color: totalSpent > totalBudget ? '#FF6B6B' : '#43D9A2',
          },
          {
            label: 'Remaining',
            value: fmtCurrency(Math.max(0, totalBudget - totalSpent)),
            color: '#FFB547',
          },
          {
            label: 'Over Budget',
            value: `${overBudget} categories`,
            color: overBudget > 0 ? '#FF6B6B' : '#43D9A2',
          },
        ].map((s) => (
          <Grid item xs={6} md={3} key={s.label}>
            <Card>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  {s.label}
                </Typography>

                <Typography variant="h6" fontWeight={800} sx={{ color: s.color, mt: 0.3 }}>
                  {s.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        {budgets.map((b) => {
          const meta = CATEGORY_META[b.category];
          const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
          const over = b.spent > b.limit;
          const barColor = pct > 90 ? '#FF6B6B' : pct > 70 ? '#FFB547' : '#43D9A2';

          return (
            <Grid item xs={12} sm={6} lg={4} key={b.category}>
              <Card>
                <CardContent sx={{ p: 2.5 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 1.5,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: meta.color,
                        }}
                      />

                      <Typography variant="body2" fontWeight={700}>
                        {meta.label}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {over && (
                        <Chip
                          label="Over"
                          size="small"
                          color="error"
                          sx={{ height: 18, fontSize: 10 }}
                        />
                      )}

                      <IconButton
                        size="small"
                        onClick={() => {
                          setEditCat(b.category);
                          setEditVal(String(b.limit));
                        }}
                      >
                        <EditIcon sx={{ fontSize: 15 }} />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong style={{ color: over ? '#FF6B6B' : 'inherit' }}>
                        {fmtCurrency(b.spent)}
                      </strong>{' '}
                      spent
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      of {fmtCurrency(b.limit)}
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={pct}
                    sx={{
                      borderRadius: 4,
                      height: 8,
                      mb: 1,
                      backgroundColor: `${barColor}22`,
                      '& .MuiLinearProgress-bar': { backgroundColor: barColor, borderRadius: 4 },
                    }}
                  />

                  <Typography variant="caption" color="text.secondary">
                    {pct}% used ·{' '}
                    {over
                      ? `${fmtCurrency(b.spent - b.limit)} over`
                      : `${fmtCurrency(b.limit - b.spent)} left`}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Dialog
        open={!!editCat}
        onClose={() => setEditCat(null)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle>Edit Budget — {editCat ? CATEGORY_META[editCat].label : ''}</DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Monthly Limit"
            type="number"
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            sx={{ mt: 1 }}
          />
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEditCat(null)} color="inherit">
            Cancel
          </Button>

          <Button onClick={handleSave} variant="contained" startIcon={<CheckIcon />}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export const BudgetPage = observer(BudgetPageBase);

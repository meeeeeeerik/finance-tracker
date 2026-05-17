import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Chip,
  IconButton,
  InputAdornment,
  Avatar,
  Tooltip,
  Select,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import AddIcon from '@mui/icons-material/Add';
import { observer } from 'mobx-react-lite';
import { financeStore } from '../../stores/financeStore';
import { CATEGORY_META, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../utils/categories';
import { fmtCurrency, fmtDate } from '../../utils/format';
import { TransactionForm } from '../../components/TransactionForm/TransactionForm';
import type { Category, TransactionType } from '../../types';

const months: { value: string; label: string }[] = Array.from({ length: 6 }, (_, i) => {
  const d = new Date();
  d.setMonth(d.getMonth() - i);
  return {
    value: d.toISOString().slice(0, 7),
    label: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  };
});

function TransactionsBase() {
  const [addOpen, setAddOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const { filteredTransactions, filterType, filterCategory, filterMonth, searchQuery } =
    financeStore;
  const allCategories = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 3,
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800}>
            Transactions
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {filteredTransactions.length} records found
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={() => setShowFilters(!showFilters)}
            size="small"
          >
            Filters
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddOpen(true)}
            size="small"
          >
            Add
          </Button>
        </Box>
      </Box>

      {showFilters && (
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <TextField
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => financeStore.setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 200 }}
              />

              <FormControl size="small" sx={{ minWidth: 130 }}>
                <InputLabel>Type</InputLabel>
                <Select
                  value={filterType}
                  label="Type"
                  onChange={(e) =>
                    financeStore.setFilterType(e.target.value as TransactionType | 'all')
                  }
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="income">Income</MenuItem>
                  <MenuItem value="expense">Expense</MenuItem>
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={filterCategory}
                  label="Category"
                  onChange={(e) =>
                    financeStore.setFilterCategory(e.target.value as Category | 'all')
                  }
                >
                  <MenuItem value="all">All categories</MenuItem>
                  {allCategories.map((c) => (
                    <MenuItem key={c} value={c}>
                      {CATEGORY_META[c].label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 170 }}>
                <InputLabel>Month</InputLabel>
                <Select
                  value={filterMonth}
                  label="Month"
                  onChange={(e) => financeStore.setFilterMonth(e.target.value)}
                >
                  <MenuItem value="">All months</MenuItem>
                  {months.map((m) => (
                    <MenuItem key={m.value} value={m.value}>
                      {m.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                size="small"
                startIcon={<ClearIcon />}
                onClick={financeStore.clearFilters}
                color="inherit"
              >
                Clear
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {filteredTransactions.length === 0 ? (
            <Box sx={{ py: 8, textAlign: 'center' }}>
              <Typography color="text.secondary">No transactions found</Typography>
            </Box>
          ) : (
            filteredTransactions.map((tx, idx) => {
              const meta = CATEGORY_META[tx.category];

              return (
                <Box
                  key={tx.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    px: 2.5,
                    py: 1.5,
                    borderBottom: idx < filteredTransactions.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                    '&:hover': { backgroundColor: 'action.hover' },
                    transition: 'background 0.15s',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      backgroundColor: `${meta.color}22`,
                      color: meta.color,
                      fontSize: 13,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {meta.label.slice(0, 2)}
                  </Avatar>

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="body2" fontWeight={700} noWrap>
                      {tx.description}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        label={meta.label}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: 10,
                          backgroundColor: `${meta.color}22`,
                          color: meta.color,
                          fontWeight: 700,
                        }}
                      />

                      <Typography variant="caption" color="text.secondary">
                        {fmtDate(tx.date)}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography
                    variant="body2"
                    fontWeight={800}
                    color={tx.type === 'income' ? 'success.main' : 'error.main'}
                    sx={{ flexShrink: 0 }}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {fmtCurrency(tx.amount)}
                  </Typography>

                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => financeStore.deleteTransaction(tx.id)}
                      sx={{ color: 'text.disabled', '&:hover': { color: 'error.main' } }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              );
            })
          )}
        </CardContent>
      </Card>

      <TransactionForm open={addOpen} onClose={() => setAddOpen(false)} />
    </Box>
  );
}

export const Transactions = observer(TransactionsBase);

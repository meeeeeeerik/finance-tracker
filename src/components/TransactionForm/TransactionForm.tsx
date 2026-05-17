import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  MenuItem,
  Box,
  Typography,
  InputAdornment,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { observer } from 'mobx-react-lite';
import { financeStore } from '../../stores/financeStore';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES, CATEGORY_META } from '../../utils/categories';
import type { TransactionType, Category } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  defaultType?: TransactionType;
}

function TransactionFormBase({ open, onClose, defaultType = 'expense' }: Props) {
  const [type, setType] = useState<TransactionType>(defaultType);
  const [category, setCategory] = useState<Category>('food');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleTypeChange(_: React.MouseEvent, v: TransactionType | null) {
    if (!v) return;
    setType(v);
    setCategory(v === 'income' ? 'salary' : 'food');
  }

  function handleClose() {
    setAmount('');
    setDescription('');
    setNote('');
    setError('');
    setType(defaultType);
    setCategory('food');
    setDate(new Date().toISOString().slice(0, 10));
    onClose();
  }

  function handleSubmit() {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    if (!description.trim()) {
      setError('Description is required');
      return;
    }

    financeStore.addTransaction({
      type,
      category,
      amount: Number(amount),
      description: description.trim(),
      date: new Date(date).toISOString(),
      note: note.trim() || undefined,
    });

    handleClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" fontWeight={800}>
          Add Transaction
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <ToggleButtonGroup
            value={type}
            exclusive
            onChange={handleTypeChange}
            fullWidth
            size="small"
          >
            <ToggleButton
              value="expense"
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#FF6B6B22',
                  color: '#FF6B6B',
                  borderColor: '#FF6B6B44',
                },
              }}
            >
              Expense
            </ToggleButton>

            <ToggleButton
              value="income"
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#43D9A222',
                  color: '#43D9A2',
                  borderColor: '#43D9A244',
                },
              }}
            >
              Income
            </ToggleButton>
          </ToggleButtonGroup>

          <TextField
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError('');
            }}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            inputProps={{ min: 0, step: 0.01 }}
            error={!!error && !amount}
          />

          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((c) => (
              <MenuItem key={c} value={c}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: CATEGORY_META[c].color,
                    }}
                  />
                  {CATEGORY_META[c].label}
                </Box>
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setError('');
            }}
            error={!!error && !description}
          />

          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            label="Note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            multiline
            rows={2}
          />

          {error && (
            <Typography variant="caption" color="error">
              {error}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2.5, pt: 0 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>

        <Button onClick={handleSubmit} variant="contained" startIcon={<AddIcon />}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export const TransactionForm = observer(TransactionFormBase);

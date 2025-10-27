import React, { useState } from 'react';
import './Discount.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Typography, TextField, Button, Box, Paper } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#a8b964',
      contrastText: '#fff',
    },
    secondary: {
      main: '#562abe',
    },
    error: {
      main: '#cc1212',
    },
  },
});

function Discount() {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [amountSaved, setAmountSaved] = useState('');
  const [priceDifference, setPriceDifference] = useState('');

  const handleCalculate = () => {
    const amt = parseFloat(amount) || 0;
    const dis = parseFloat(discount) || 0;
    const saved = (amt * dis) / 100;
    const newp = amt - saved;
    const diff = amt - newp;

    setAmountSaved(saved.toFixed(2));
    setPriceDifference(diff.toFixed(2));
    setNewPrice(newp.toFixed(2));
  };

  const handleReset = () => {
    setAmount('');
    setDiscount('');
    setNewPrice('');
    setAmountSaved('');
    setPriceDifference('');
  };

  return (
    <ThemeProvider theme={theme}>
      <Box className="discount-container">
        {/* LEFT PANEL */}
        <Paper elevation={5} className="discount-left">
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 'bold', color: 'black' }}>
            DISCOUNT
          </Typography>

          <div className="result-section">
            <Typography variant="h6" sx={{ color: '#141414ff' }}>
              New Price
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'black' }}>
              ₹ {newPrice || '0.00'}
            </Typography>

            <Typography variant="h6" sx={{ mt: 2, color: '#161515ff' }}>
              Amount Saved
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'black' }}>
              ₹ {amountSaved || '0.00'}
            </Typography>

            <Typography variant="h6" sx={{ mt: 2, color: '#131212ff' }}>
              Price Difference
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'black' }}>
              ₹ {priceDifference || '0.00'}
            </Typography>
          </div>
        </Paper>

        {/* RIGHT PANEL */}
        <Paper elevation={5} className="discount-right">
          <img
            src="https://i.pinimg.com/564x/2d/7d/68/2d7d6855709e85cadc9fc7166416f214.jpg"
            alt="Discount"
            className="discount-img"
          />

          <TextField
            label="Enter Amount"
            variant="filled"
            fullWidth
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            InputProps={{ style: { color: 'white' } }}
            InputLabelProps={{ style: { color: 'lightgray' } }}
            sx={{ backgroundColor: '#485230', borderRadius: 1, mt: 3 }}
          />

          <TextField
            label="Enter Discount (%)"
            variant="filled"
            fullWidth
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            InputProps={{ style: { color: 'white' } }}
            InputLabelProps={{ style: { color: 'lightgray' } }}
            sx={{ backgroundColor: '#485230', borderRadius: 1, mt: 2 }}
          />

          <Box className="button-container">
            <Button
              variant="contained"
              color="secondary"
              onClick={handleCalculate}
              sx={{ borderRadius: 1 }}
            >
              Calculate
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleReset}
              sx={{ borderRadius: 1 }}
            >
              Reset
            </Button>
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}

export default Discount;

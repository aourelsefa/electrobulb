import React, { useState, useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box
} from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  dialog: {
    '& .MuiDialog-paper': {
      borderRadius: '16px',
      padding: '2rem',
      minWidth: '400px'
    }
  },
  title: {
    textAlign: 'center',
    color: '#ff9800',
    fontWeight: 'bold',
    marginBottom: '1rem'
  },
  input: {
    marginBottom: '1rem',
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px'
    }
  },
  button: {
    borderRadius: '8px',
    padding: '12px 24px',
    fontWeight: 'bold'
  },
  error: {
    color: '#f44336',
    textAlign: 'center',
    marginTop: '1rem'
  }
}));

const PasswordProtection = ({ children }) => {
  const classes = useStyles();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(true);

  const correctPassword = 'bulb2025';

  useEffect(() => {
    // Check if user is already authenticated
    const authStatus = localStorage.getItem('electrobulb_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      setIsOpen(false);
    }
  }, []);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsAuthenticated(true);
      setIsOpen(false);
      localStorage.setItem('electrobulb_authenticated', 'true');
      setError('');
    } else {
      setError('Λάθος κωδικός πρόσβασης');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsOpen(true);
    setPassword('');
    setError('');
    localStorage.removeItem('electrobulb_authenticated');
  };

  if (isAuthenticated) {
    return (
      <>
        {children}
        <Button
          onClick={handleLogout}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 9999,
            backgroundColor: '#ff9800',
            color: 'white',
            borderRadius: '20px',
            padding: '8px 16px',
            fontSize: '0.8rem'
          }}
        >
          Έξοδος
        </Button>
      </>
    );
  }

  return (
    <Dialog
      open={isOpen}
      className={classes.dialog}
      disableEscapeKeyDown
      disableBackdropClick
    >
      <DialogTitle>
        <Typography variant="h4" className={classes.title}>
          Electrobulb
        </Typography>
        <Typography variant="h6" style={{ textAlign: 'center', color: '#666' }}>
          Κωδικός Πρόσβασης
        </Typography>
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handlePasswordSubmit}>
          <TextField
            fullWidth
            type="password"
            label="Κωδικός Πρόσβασης"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={classes.input}
            variant="outlined"
            autoFocus
            required
          />
          {error && (
            <Typography className={classes.error}>
              {error}
            </Typography>
          )}
        </form>
      </DialogContent>
      <DialogActions style={{ justifyContent: 'center' }}>
        <Button
          onClick={handlePasswordSubmit}
          variant="contained"
          style={{
            backgroundColor: '#ff9800',
            color: 'white',
            padding: '12px 30px',
            borderRadius: '25px',
            fontWeight: 'bold'
          }}
          className={classes.button}
        >
          Είσοδος
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PasswordProtection;


import React, { useState } from 'react';

function LoginForm({ onConnect }) {
  const [server, setServer] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await onConnect(server, login, password);
      
      if (!result.success) {
        setError(result.message || 'Connection failed');
      }
    } catch (err) {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>MT5 Trading Bot</h1>
          <p>Automated Trading System</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="server">MT5 Server</label>
            <input
              type="text"
              id="server"
              value={server}
              onChange={(e) => setServer(e.target.value)}
              placeholder="e.g., MetaQuotes-Demo"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="login">Login</label>
            <input
              type="text"
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Your MT5 account number"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your MT5 password"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading}
          >
            {loading ? 'Connecting...' : 'Connect to MT5'}
          </button>
        </form>

        <div className="login-footer">
          <p>Secure connection to MetaTrader 5</p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;

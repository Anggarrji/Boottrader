import React, { useState } from 'react';

function BotControls({ botStatus, onStartBot, onStopBot }) {
  const [strategy, setStrategy] = useState('SCALPING');
  const [riskPercent, setRiskPercent] = useState(1);
  const [maxDailyTrades, setMaxDailyTrades] = useState(10);
  const [message, setMessage] = useState('');

  const handleStart = async () => {
    const result = await onStartBot({
      strategy,
      riskPercent: parseFloat(riskPercent),
      maxDailyTrades: parseInt(maxDailyTrades)
    });

    setMessage(result.message);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleStop = async () => {
    const result = await onStopBot();
    setMessage(result.message);
    setTimeout(() => setMessage(''), 3000);
  };

  const isRunning = botStatus?.isRunning || false;

  return (
    <div className="card bot-controls">
      <h2>Bot Configuration</h2>

      <div className="bot-status-banner">
        <div className="status-indicator">
          <span className={`status-dot ${isRunning ? 'running' : 'stopped'}`}></span>
          <span className="status-text">
            Bot Status: {isRunning ? 'Running' : 'Stopped'}
          </span>
        </div>
      </div>

      {botStatus && isRunning && (
        <div className="bot-stats">
          <h3>Current Session</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Strategy</span>
              <span className="stat-value">{botStatus.strategy}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Trades Today</span>
              <span className="stat-value">{botStatus.tradesCount} / {botStatus.maxDailyTrades}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Trades</span>
              <span className="stat-value">{botStatus.stats.totalTrades}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Win Rate</span>
              <span className="stat-value">
                {botStatus.stats.totalTrades > 0 
                  ? ((botStatus.stats.winningTrades / botStatus.stats.totalTrades) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Profit</span>
              <span className={`stat-value ${botStatus.stats.totalProfit >= 0 ? 'profit' : 'loss'}`}>
                ${botStatus.stats.totalProfit.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="config-form">
        <h3>Configuration</h3>
        
        <div className="form-group">
          <label htmlFor="strategy">Trading Strategy</label>
          <select
            id="strategy"
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
            disabled={isRunning}
          >
            <option value="SCALPING">Scalping</option>
            <option value="DAY_TRADING">Day Trading</option>
            <option value="SWING">Swing Trading</option>
            <option value="TREND_FOLLOWING">Trend Following</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="risk">Risk per Trade (%)</label>
          <input
            type="number"
            id="risk"
            value={riskPercent}
            onChange={(e) => setRiskPercent(e.target.value)}
            min="0.1"
            max="5"
            step="0.1"
            disabled={isRunning}
          />
        </div>

        <div className="form-group">
          <label htmlFor="maxTrades">Max Daily Trades</label>
          <input
            type="number"
            id="maxTrades"
            value={maxDailyTrades}
            onChange={(e) => setMaxDailyTrades(e.target.value)}
            min="1"
            max="100"
            disabled={isRunning}
          />
        </div>

        {message && (
          <div className={`message ${message.includes('success') ? 'success' : 'info'}`}>
            {message}
          </div>
        )}

        <div className="button-group">
          {!isRunning ? (
            <button 
              className="btn-success btn-large"
              onClick={handleStart}
            >
              Start Bot
            </button>
          ) : (
            <button 
              className="btn-danger btn-large"
              onClick={handleStop}
            >
              Stop Bot
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BotControls;

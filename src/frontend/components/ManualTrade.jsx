import React, { useState } from 'react';

function ManualTrade({ symbols, onPlaceTrade }) {
  const [symbol, setSymbol] = useState('EURUSD');
  const [type, setType] = useState('BUY');
  const [volume, setVolume] = useState(0.01);
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await onPlaceTrade({
      symbol,
      type,
      volume: parseFloat(volume),
      stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null
    });

    if (result.success) {
      setMessage('Trade placed successfully!');
      setStopLoss('');
      setTakeProfit('');
    } else {
      setMessage(result.message || 'Failed to place trade');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="card manual-trade">
      <h2>Manual Trade</h2>
      
      <form onSubmit={handleSubmit} className="trade-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="symbol">Symbol</label>
            <select
              id="symbol"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
            >
              {symbols.map(s => (
                <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="BUY">Buy</option>
              <option value="SELL">Sell</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="volume">Volume (Lots)</label>
          <input
            type="number"
            id="volume"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            min="0.01"
            max="100"
            step="0.01"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="stopLoss">Stop Loss (Optional)</label>
            <input
              type="number"
              id="stopLoss"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              step="0.00001"
              placeholder="e.g., 1.1200"
            />
          </div>

          <div className="form-group">
            <label htmlFor="takeProfit">Take Profit (Optional)</label>
            <input
              type="number"
              id="takeProfit"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              step="0.00001"
              placeholder="e.g., 1.1300"
            />
          </div>
        </div>

        {message && (
          <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <button type="submit" className="btn-primary btn-large">
          Place Trade
        </button>
      </form>
    </div>
  );
}

export default ManualTrade;

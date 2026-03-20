import React from 'react';

function SymbolsPanel({ symbols }) {
  if (!symbols || symbols.length === 0) {
    return (
      <div className="card">
        <h2>Market Prices</h2>
        <div className="empty-state">
          <p>Loading symbols...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card symbols-panel">
      <h2>Market Prices</h2>
      <div className="symbols-grid">
        {symbols.map((symbol) => (
          <div key={symbol.symbol} className="symbol-card">
            <div className="symbol-name">{symbol.symbol}</div>
            <div className="symbol-prices">
              <div className="price-item">
                <span className="price-label">Bid</span>
                <span className="price-value sell">{symbol.bid.toFixed(5)}</span>
              </div>
              <div className="price-item">
                <span className="price-label">Ask</span>
                <span className="price-value buy">{symbol.ask.toFixed(5)}</span>
              </div>
            </div>
            <div className="spread">
              Spread: {((symbol.ask - symbol.bid) * 10000).toFixed(1)} pips
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SymbolsPanel;

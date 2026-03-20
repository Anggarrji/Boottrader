import React from 'react';

function Header({ accountInfo, onDisconnect }) {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="logo">MT5 Trading Bot</h1>
        <span className="status-badge connected">Connected</span>
      </div>

      <div className="header-right">
        {accountInfo && (
          <div className="account-summary">
            <div className="account-item">
              <span className="label">Balance:</span>
              <span className="value">${accountInfo.balance.toFixed(2)}</span>
            </div>
            <div className="account-item">
              <span className="label">Equity:</span>
              <span className="value">${accountInfo.equity.toFixed(2)}</span>
            </div>
            <div className="account-item">
              <span className="label">Profit:</span>
              <span className={`value ${accountInfo.profit >= 0 ? 'profit' : 'loss'}`}>
                ${accountInfo.profit.toFixed(2)}
              </span>
            </div>
          </div>
        )}
        <button className="btn-secondary" onClick={onDisconnect}>
          Disconnect
        </button>
      </div>
    </header>
  );
}

export default Header;

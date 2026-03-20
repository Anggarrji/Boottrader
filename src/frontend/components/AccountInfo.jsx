import React from 'react';

function AccountInfo({ accountInfo }) {
  if (!accountInfo) {
    return <div className="card">Loading account information...</div>;
  }

  return (
    <div className="card account-info">
      <h2>Account Information</h2>
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Balance</span>
          <span className="info-value">${accountInfo.balance.toFixed(2)}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Equity</span>
          <span className="info-value">${accountInfo.equity.toFixed(2)}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Margin</span>
          <span className="info-value">${accountInfo.margin.toFixed(2)}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Free Margin</span>
          <span className="info-value">${accountInfo.freeMargin.toFixed(2)}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Leverage</span>
          <span className="info-value">1:{accountInfo.leverage}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Profit/Loss</span>
          <span className={`info-value ${accountInfo.profit >= 0 ? 'profit' : 'loss'}`}>
            ${accountInfo.profit.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AccountInfo;

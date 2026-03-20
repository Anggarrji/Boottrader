import React from 'react';

function PositionsTable({ positions, onCloseTrade }) {
  if (!positions || positions.length === 0) {
    return (
      <div className="card">
        <h2>Open Positions</h2>
        <div className="empty-state">
          <p>No open positions</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Open Positions ({positions.length})</h2>
      <div className="table-container">
        <table className="positions-table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Volume</th>
              <th>Open Price</th>
              <th>S/L</th>
              <th>T/P</th>
              <th>Profit</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => (
              <tr key={position.ticket}>
                <td>{position.ticket}</td>
                <td className="symbol">{position.symbol}</td>
                <td>
                  <span className={`badge ${position.type === 'BUY' ? 'badge-buy' : 'badge-sell'}`}>
                    {position.type}
                  </span>
                </td>
                <td>{position.volume}</td>
                <td>{position.openPrice.toFixed(5)}</td>
                <td>{position.stopLoss ? position.stopLoss.toFixed(5) : '-'}</td>
                <td>{position.takeProfit ? position.takeProfit.toFixed(5) : '-'}</td>
                <td className={position.profit >= 0 ? 'profit' : 'loss'}>
                  ${position.profit.toFixed(2)}
                </td>
                <td>
                  <button 
                    className="btn-small btn-danger"
                    onClick={() => onCloseTrade(position.ticket)}
                  >
                    Close
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PositionsTable;

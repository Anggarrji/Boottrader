import React from 'react';

function LogsPanel({ logs, onRefresh }) {
  return (
    <div className="card logs-panel">
      <div className="logs-header">
        <h2>System Logs</h2>
        <button className="btn-secondary btn-small" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      <div className="logs-container">
        {logs && logs.length > 0 ? (
          <div className="logs-list">
            {logs.slice().reverse().map((log, index) => (
              <div key={index} className={`log-entry log-${log.level || 'info'}`}>
                <span className="log-timestamp">
                  {log.timestamp || new Date().toISOString()}
                </span>
                <span className={`log-level level-${log.level || 'info'}`}>
                  {log.level?.toUpperCase() || 'INFO'}
                </span>
                <span className="log-message">
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No logs available</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LogsPanel;

import React, { useState } from 'react';
import Header from './Header';
import AccountInfo from './AccountInfo';
import BotControls from './BotControls';
import PositionsTable from './PositionsTable';
import SymbolsPanel from './SymbolsPanel';
import LogsPanel from './LogsPanel';
import ManualTrade from './ManualTrade';

function Dashboard({ 
  accountInfo, 
  botStatus, 
  positions, 
  symbols, 
  logs,
  onDisconnect, 
  onStartBot, 
  onStopBot,
  onPlaceTrade,
  onCloseTrade,
  onRefresh
}) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="dashboard">
      <Header 
        accountInfo={accountInfo}
        onDisconnect={onDisconnect}
      />

      <div className="dashboard-content">
        <div className="sidebar">
          <nav className="nav-menu">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <span className="icon">📊</span>
              Overview
            </button>
            <button 
              className={`nav-item ${activeTab === 'bot' ? 'active' : ''}`}
              onClick={() => setActiveTab('bot')}
            >
              <span className="icon">🤖</span>
              Bot Control
            </button>
            <button 
              className={`nav-item ${activeTab === 'manual' ? 'active' : ''}`}
              onClick={() => setActiveTab('manual')}
            >
              <span className="icon">📈</span>
              Manual Trade
            </button>
            <button 
              className={`nav-item ${activeTab === 'positions' ? 'active' : ''}`}
              onClick={() => setActiveTab('positions')}
            >
              <span className="icon">💼</span>
              Positions
            </button>
            <button 
              className={`nav-item ${activeTab === 'logs' ? 'active' : ''}`}
              onClick={() => setActiveTab('logs')}
            >
              <span className="icon">📝</span>
              Logs
            </button>
          </nav>
        </div>

        <div className="main-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <AccountInfo accountInfo={accountInfo} />
              <SymbolsPanel symbols={symbols} />
              <PositionsTable 
                positions={positions} 
                onCloseTrade={onCloseTrade}
              />
            </div>
          )}

          {activeTab === 'bot' && (
            <div className="bot-tab">
              <BotControls
                botStatus={botStatus}
                onStartBot={onStartBot}
                onStopBot={onStopBot}
              />
            </div>
          )}

          {activeTab === 'manual' && (
            <div className="manual-tab">
              <ManualTrade
                symbols={symbols}
                onPlaceTrade={onPlaceTrade}
              />
            </div>
          )}

          {activeTab === 'positions' && (
            <div className="positions-tab">
              <PositionsTable 
                positions={positions} 
                onCloseTrade={onCloseTrade}
              />
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="logs-tab">
              <LogsPanel logs={logs} onRefresh={onRefresh} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import { connectWebSocket, sendMessage } from './utils/websocket';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [accountInfo, setAccountInfo] = useState(null);
  const [botStatus, setBotStatus] = useState(null);
  const [positions, setPositions] = useState([]);
  const [symbols, setSymbols] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    checkStatus();
    
    const ws = connectWebSocket((message) => {
      handleWebSocketMessage(message);
    });

    return () => {
      if (ws) ws.close();
    };
  }, []);

  const handleWebSocketMessage = (message) => {
    switch (message.type) {
      case 'connection':
        setIsConnected(message.data.connected);
        if (message.data.accountInfo) {
          setAccountInfo(message.data.accountInfo);
        }
        break;
      case 'update':
        if (message.data.accountInfo) {
          setAccountInfo(message.data.accountInfo);
        }
        if (message.data.botStatus) {
          setBotStatus(message.data.botStatus);
        }
        break;
      case 'bot':
        setBotStatus(prev => ({ ...prev, isRunning: message.data.status === 'started' }));
        break;
      case 'trade':
        fetchPositions();
        break;
    }
  };

  const checkStatus = async () => {
    try {
      const response = await fetch('/api/status');
      const data = await response.json();
      setIsConnected(data.mt5Connected);
      setAccountInfo(data.accountInfo);
      setBotStatus(data.botStatus);
    } catch (error) {
      console.error('Failed to check status:', error);
    }
  };

  const handleConnect = async (server, login, password) => {
    try {
      const response = await fetch('/api/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ server, login, password })
      });

      const data = await response.json();
      
      if (data.success) {
        setIsConnected(true);
        setAccountInfo(data.accountInfo);
        fetchPositions();
        fetchSymbols();
        fetchLogs();
      }

      return data;
    } catch (error) {
      console.error('Connection failed:', error);
      return { success: false, message: error.message };
    }
  };

  const handleDisconnect = async () => {
    try {
      const response = await fetch('/api/disconnect', {
        method: 'POST'
      });

      const data = await response.json();
      
      if (data.success) {
        setIsConnected(false);
        setAccountInfo(null);
        setPositions([]);
        setSymbols([]);
        setBotStatus(null);
      }

      return data;
    } catch (error) {
      console.error('Disconnect failed:', error);
      return { success: false, message: error.message };
    }
  };

  const fetchPositions = async () => {
    try {
      const response = await fetch('/api/positions');
      const data = await response.json();
      if (data.success) {
        setPositions(data.positions);
      }
    } catch (error) {
      console.error('Failed to fetch positions:', error);
    }
  };

  const fetchSymbols = async () => {
    try {
      const response = await fetch('/api/symbols');
      const data = await response.json();
      if (data.success) {
        setSymbols(data.symbols);
      }
    } catch (error) {
      console.error('Failed to fetch symbols:', error);
    }
  };

  const fetchLogs = async () => {
    try {
      const response = await fetch('/api/logs');
      const data = await response.json();
      if (data.success) {
        setLogs(data.logs);
      }
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  const startBot = async (config) => {
    try {
      const response = await fetch('/api/bot/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });

      const data = await response.json();
      
      if (data.success) {
        setBotStatus(prev => ({ ...prev, isRunning: true }));
      }

      return data;
    } catch (error) {
      console.error('Failed to start bot:', error);
      return { success: false, message: error.message };
    }
  };

  const stopBot = async () => {
    try {
      const response = await fetch('/api/bot/stop', {
        method: 'POST'
      });

      const data = await response.json();
      
      if (data.success) {
        setBotStatus(prev => ({ ...prev, isRunning: false }));
      }

      return data;
    } catch (error) {
      console.error('Failed to stop bot:', error);
      return { success: false, message: error.message };
    }
  };

  const placeTrade = async (tradeData) => {
    try {
      const response = await fetch('/api/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tradeData)
      });

      const data = await response.json();
      
      if (data.success) {
        fetchPositions();
      }

      return data;
    } catch (error) {
      console.error('Failed to place trade:', error);
      return { success: false, message: error.message };
    }
  };

  const closeTrade = async (ticket) => {
    try {
      const response = await fetch('/api/trade/close', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticket })
      });

      const data = await response.json();
      
      if (data.success) {
        fetchPositions();
      }

      return data;
    } catch (error) {
      console.error('Failed to close trade:', error);
      return { success: false, message: error.message };
    }
  };

  useEffect(() => {
    if (isConnected) {
      const interval = setInterval(() => {
        fetchPositions();
        fetchLogs();
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isConnected]);

  return (
    <div className="app">
      {!isConnected ? (
        <LoginForm onConnect={handleConnect} />
      ) : (
        <Dashboard
          accountInfo={accountInfo}
          botStatus={botStatus}
          positions={positions}
          symbols={symbols}
          logs={logs}
          onDisconnect={handleDisconnect}
          onStartBot={startBot}
          onStopBot={stopBot}
          onPlaceTrade={placeTrade}
          onCloseTrade={closeTrade}
          onRefresh={() => {
            fetchPositions();
            fetchSymbols();
            fetchLogs();
          }}
        />
      )}
    </div>
  );
}

export default App;

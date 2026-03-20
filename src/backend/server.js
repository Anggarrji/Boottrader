const express = require('express');
const cors = require('cors');
const path = require('path');
const WebSocket = require('ws');
const http = require('http');
require('dotenv').config();

const logger = require('./logger');
const MT5Connection = require('./mt5Connection');
const TradingBot = require('./tradingBot');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../dist')));

const mt5 = new MT5Connection();
const bot = new TradingBot(mt5);

const clients = new Set();

wss.on('connection', (ws) => {
  logger.info('WebSocket client connected');
  clients.add(ws);

  ws.on('close', () => {
    logger.info('WebSocket client disconnected');
    clients.delete(ws);
  });

  if (mt5.isConnected()) {
    ws.send(JSON.stringify({
      type: 'connection',
      data: { connected: true, accountInfo: mt5.getAccountInfo() }
    }));
  }
});

function broadcast(type, data) {
  const message = JSON.stringify({ type, data });
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

app.post('/api/connect', async (req, res) => {
  try {
    const { server, login, password } = req.body;

    if (!server || !login || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Server, login, and password are required' 
      });
    }

    const result = await mt5.connect(server, login, password);
    
    broadcast('connection', { 
      connected: true, 
      accountInfo: result.accountInfo 
    });

    res.json(result);
  } catch (error) {
    logger.error('Connection error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.post('/api/disconnect', (req, res) => {
  try {
    mt5.disconnect();
    
    if (bot.isRunning) {
      bot.stop();
    }

    broadcast('connection', { connected: false });

    res.json({ 
      success: true, 
      message: 'Disconnected from MT5' 
    });
  } catch (error) {
    logger.error('Disconnect error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/status', (req, res) => {
  try {
    const status = {
      mt5Connected: mt5.isConnected(),
      botStatus: bot.getStatus(),
      accountInfo: mt5.isConnected() ? mt5.getAccountInfo() : null
    };
    res.json(status);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/account', (req, res) => {
  try {
    if (!mt5.isConnected()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Not connected to MT5' 
      });
    }

    const accountInfo = mt5.getAccountInfo();
    res.json({ success: true, accountInfo });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/positions', async (req, res) => {
  try {
    if (!mt5.isConnected()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Not connected to MT5' 
      });
    }

    const positions = await mt5.getPositions();
    res.json({ success: true, positions });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/symbols', async (req, res) => {
  try {
    if (!mt5.isConnected()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Not connected to MT5' 
      });
    }

    const symbols = await mt5.getSymbols();
    res.json({ success: true, symbols });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.post('/api/bot/start', (req, res) => {
  try {
    const config = req.body;
    const result = bot.start(config);
    
    if (result.success) {
      broadcast('bot', { status: 'started', config: result.config });
    }

    res.json(result);
  } catch (error) {
    logger.error('Bot start error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.post('/api/bot/stop', (req, res) => {
  try {
    const result = bot.stop();
    
    if (result.success) {
      broadcast('bot', { status: 'stopped', stats: result.stats });
    }

    res.json(result);
  } catch (error) {
    logger.error('Bot stop error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/bot/status', (req, res) => {
  try {
    const status = bot.getStatus();
    res.json({ success: true, status });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.post('/api/trade', async (req, res) => {
  try {
    const { symbol, type, volume, stopLoss, takeProfit } = req.body;

    if (!symbol || !type || !volume) {
      return res.status(400).json({ 
        success: false, 
        message: 'Symbol, type, and volume are required' 
      });
    }

    const result = await mt5.placeTrade(symbol, type, volume, stopLoss, takeProfit);
    
    broadcast('trade', { action: 'opened', trade: result.trade });

    res.json(result);
  } catch (error) {
    logger.error('Trade error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.post('/api/trade/close', async (req, res) => {
  try {
    const { ticket } = req.body;

    if (!ticket) {
      return res.status(400).json({ 
        success: false, 
        message: 'Ticket is required' 
      });
    }

    const result = await mt5.closeTrade(ticket);
    
    broadcast('trade', { action: 'closed', ticket: result.ticket });

    res.json(result);
  } catch (error) {
    logger.error('Close trade error', { error: error.message });
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('/api/logs', (req, res) => {
  try {
    const fs = require('fs');
    const logsPath = path.join(__dirname, '../../logs/combined.log');
    
    if (!fs.existsSync(logsPath)) {
      return res.json({ success: true, logs: [] });
    }

    const logs = fs.readFileSync(logsPath, 'utf-8')
      .split('\n')
      .filter(line => line.trim())
      .slice(-100)
      .map(line => {
        try {
          return JSON.parse(line);
        } catch {
          return { message: line };
        }
      });

    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../dist/index.html'));
});

setInterval(() => {
  if (mt5.isConnected()) {
    broadcast('update', {
      accountInfo: mt5.getAccountInfo(),
      botStatus: bot.getStatus()
    });
  }
}, 2000);

server.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  console.log(`🚀 MT5 Trading Bot Server running on http://localhost:${PORT}`);
});

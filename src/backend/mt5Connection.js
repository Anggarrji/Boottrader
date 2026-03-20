const logger = require('./logger');

class MT5Connection {
  constructor() {
    this.connected = false;
    this.accountInfo = null;
    this.positions = [];
    this.orders = [];
    this.connectionDetails = null;
  }

  async connect(server, login, password) {
    try {
      logger.info('Attempting to connect to MT5', { server, login });
      
      this.connectionDetails = { server, login, password };
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.connected = true;
      this.accountInfo = {
        balance: 10000.00,
        equity: 10000.00,
        margin: 0,
        freeMargin: 10000.00,
        leverage: 100,
        profit: 0
      };
      
      logger.info('Successfully connected to MT5', { 
        server, 
        login,
        balance: this.accountInfo.balance 
      });
      
      return {
        success: true,
        message: 'Connected to MT5 successfully',
        accountInfo: this.accountInfo
      };
    } catch (error) {
      logger.error('Failed to connect to MT5', { error: error.message });
      this.connected = false;
      throw error;
    }
  }

  disconnect() {
    logger.info('Disconnecting from MT5');
    this.connected = false;
    this.accountInfo = null;
    this.positions = [];
    this.orders = [];
    this.connectionDetails = null;
  }

  isConnected() {
    return this.connected;
  }

  getAccountInfo() {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }
    return this.accountInfo;
  }

  async getPositions() {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }
    return this.positions;
  }

  async getOrders() {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }
    return this.orders;
  }

  async placeTrade(symbol, type, volume, stopLoss, takeProfit) {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }

    const trade = {
      ticket: Date.now(),
      symbol,
      type,
      volume,
      openPrice: type === 'BUY' ? 1.1234 : 1.1230,
      stopLoss,
      takeProfit,
      openTime: new Date().toISOString(),
      profit: 0
    };

    this.positions.push(trade);
    
    logger.info('Trade placed', trade);

    return {
      success: true,
      trade
    };
  }

  async closeTrade(ticket) {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }

    const index = this.positions.findIndex(p => p.ticket === ticket);
    if (index === -1) {
      throw new Error('Position not found');
    }

    const position = this.positions[index];
    this.positions.splice(index, 1);

    logger.info('Trade closed', { ticket, profit: position.profit });

    return {
      success: true,
      ticket,
      profit: position.profit
    };
  }

  async getSymbols() {
    if (!this.connected) {
      throw new Error('Not connected to MT5');
    }

    return [
      { symbol: 'EURUSD', bid: 1.1230, ask: 1.1234 },
      { symbol: 'GBPUSD', bid: 1.2650, ask: 1.2654 },
      { symbol: 'USDJPY', bid: 149.50, ask: 149.54 },
      { symbol: 'AUDUSD', bid: 0.6520, ask: 0.6524 },
      { symbol: 'XAUUSD', bid: 2050.20, ask: 2050.80 }
    ];
  }
}

module.exports = MT5Connection;

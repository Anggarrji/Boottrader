const logger = require('./logger');

class TradingBot {
  constructor(mt5Connection) {
    this.mt5 = mt5Connection;
    this.isRunning = false;
    this.strategy = 'SCALPING';
    this.riskPercent = 1;
    this.maxDailyTrades = 10;
    this.tradesCount = 0;
    this.interval = null;
    this.stats = {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      totalProfit: 0
    };
  }

  start(config = {}) {
    if (this.isRunning) {
      logger.warn('Bot is already running');
      return { success: false, message: 'Bot is already running' };
    }

    if (!this.mt5.isConnected()) {
      logger.error('Cannot start bot: MT5 not connected');
      return { success: false, message: 'MT5 not connected' };
    }

    this.strategy = config.strategy || this.strategy;
    this.riskPercent = config.riskPercent || this.riskPercent;
    this.maxDailyTrades = config.maxDailyTrades || this.maxDailyTrades;
    this.tradesCount = 0;

    this.isRunning = true;
    logger.info('Trading bot started', { 
      strategy: this.strategy, 
      riskPercent: this.riskPercent,
      maxDailyTrades: this.maxDailyTrades
    });

    this.interval = setInterval(() => {
      this.executeTradingLogic();
    }, 10000);

    return { 
      success: true, 
      message: 'Bot started successfully',
      config: {
        strategy: this.strategy,
        riskPercent: this.riskPercent,
        maxDailyTrades: this.maxDailyTrades
      }
    };
  }

  stop() {
    if (!this.isRunning) {
      return { success: false, message: 'Bot is not running' };
    }

    this.isRunning = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    logger.info('Trading bot stopped', { 
      tradesExecuted: this.tradesCount,
      stats: this.stats
    });

    return { 
      success: true, 
      message: 'Bot stopped successfully',
      stats: this.stats
    };
  }

  async executeTradingLogic() {
    if (!this.isRunning || !this.mt5.isConnected()) {
      return;
    }

    if (this.tradesCount >= this.maxDailyTrades) {
      logger.info('Max daily trades reached');
      return;
    }

    try {
      const symbols = await this.mt5.getSymbols();
      const signal = this.analyzeMarket(symbols);

      if (signal.shouldTrade) {
        await this.executeTrade(signal);
      }

      await this.manageOpenPositions();
    } catch (error) {
      logger.error('Error in trading logic', { error: error.message });
    }
  }

  analyzeMarket(symbols) {
    const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
    const shouldTrade = Math.random() > 0.7;
    const tradeType = Math.random() > 0.5 ? 'BUY' : 'SELL';

    return {
      shouldTrade,
      symbol: randomSymbol.symbol,
      type: tradeType,
      price: tradeType === 'BUY' ? randomSymbol.ask : randomSymbol.bid
    };
  }

  async executeTrade(signal) {
    try {
      const accountInfo = this.mt5.getAccountInfo();
      const volume = this.calculateVolume(accountInfo.balance);
      
      const stopLoss = signal.type === 'BUY' 
        ? signal.price - 0.0050 
        : signal.price + 0.0050;
      
      const takeProfit = signal.type === 'BUY'
        ? signal.price + 0.0100
        : signal.price - 0.0100;

      const result = await this.mt5.placeTrade(
        signal.symbol,
        signal.type,
        volume,
        stopLoss,
        takeProfit
      );

      if (result.success) {
        this.tradesCount++;
        this.stats.totalTrades++;
        logger.info('Trade executed', { 
          signal, 
          volume, 
          ticket: result.trade.ticket 
        });
      }
    } catch (error) {
      logger.error('Failed to execute trade', { error: error.message });
    }
  }

  calculateVolume(balance) {
    const riskAmount = balance * (this.riskPercent / 100);
    const volume = Math.max(0.01, Math.min(1.0, riskAmount / 1000));
    return parseFloat(volume.toFixed(2));
  }

  async manageOpenPositions() {
    try {
      const positions = await this.mt5.getPositions();
      
      for (const position of positions) {
        const shouldClose = Math.random() > 0.9;
        
        if (shouldClose) {
          await this.mt5.closeTrade(position.ticket);
          
          const profit = (Math.random() - 0.4) * 100;
          this.stats.totalProfit += profit;
          
          if (profit > 0) {
            this.stats.winningTrades++;
          } else {
            this.stats.losingTrades++;
          }
        }
      }
    } catch (error) {
      logger.error('Error managing positions', { error: error.message });
    }
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      strategy: this.strategy,
      riskPercent: this.riskPercent,
      maxDailyTrades: this.maxDailyTrades,
      tradesCount: this.tradesCount,
      stats: this.stats
    };
  }

  getStats() {
    return this.stats;
  }
}

module.exports = TradingBot;

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOhlcv = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const ccxt = __importStar(require("ccxt"));

class GetOhlcv {
    constructor() {
        this.description = {
            displayName: 'Get OHLCV (Crypto + MetaTrader)',
            name: 'getOhlcv',
            icon: 'file:icon.svg',
            group: ['transform'],
            version: 1,
            description: 'Fetch OHLCV (Open, High, Low, Close, Volume) data from cryptocurrency exchanges or MetaTrader (commodities/forex)',
            defaults: {
                name: 'Get OHLCV',
            },
            inputs: ["main"],
            outputs: ["main"],
            properties: [
                {
                    displayName: 'Data Source',
                    name: 'dataSource',
                    type: 'options',
                    options: [
                        {
                            name: 'Crypto Exchange',
                            value: 'crypto',
                            description: 'Fetch data from cryptocurrency exchanges',
                        },
                        {
                            name: 'MetaTrader (Forex/Commodities)',
                            value: 'metatrader',
                            description: 'Fetch data from MetaTrader for forex and commodities',
                        },
                    ],
                    default: 'crypto',
                    description: 'Choose the data source type',
                    noDataExpression: false,
                },
                // ============= CRYPTO EXCHANGE FIELDS =============
                {
                    displayName: 'Exchange',
                    name: 'exchange',
                    type: 'options',
                    displayOptions: {
                        show: {
                            dataSource: ['crypto'],
                        },
                    },
                    options: [
                        {
                            name: 'Binance',
                            value: 'binance',
                            description: 'Binance exchange',
                        },
                        {
                            name: 'Bybit',
                            value: 'bybit',
                            description: 'Bybit exchange',
                        },
                        {
                            name: 'Gate',
                            value: 'gate',
                            description: 'Gate.io exchange',
                        },
                        {
                            name: 'Kraken',
                            value: 'kraken',
                            description: 'Kraken exchange',
                        },
                        {
                            name: 'Kucoin',
                            value: 'kucoin',
                            description: 'KuCoin exchange',
                        },
                        {
                            name: 'MEXC',
                            value: 'mexc',
                            description: 'MEXC exchange',
                        },
                        {
                            name: 'OKX',
                            value: 'okx',
                            description: 'OKX exchange',
                        },
                    ],
                    default: 'binance',
                    noDataExpression: false,
                },
                {
                    displayName: 'Mode',
                    name: 'mode',
                    type: 'options',
                    displayOptions: {
                        show: {
                            dataSource: ['crypto'],
                        },
                    },
                    options: [
                        {
                            name: 'Spot',
                            value: 'spot',
                            description: 'Spot trading',
                        },
                        {
                            name: 'Future',
                            value: 'future',
                            description: 'Futures trading',
                        },
                    ],
                    default: 'spot',
                    noDataExpression: false,
                },
                // ============= METATRADER FIELDS =============
                {
                    displayName: 'MetaTrader Platform',
                    name: 'mtPlatform',
                    type: 'options',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                        },
                    },
                    options: [
                        {
                            name: 'MetaTrader 4',
                            value: 'mt4',
                            description: 'MetaTrader 4 platform',
                        },
                        {
                            name: 'MetaTrader 5',
                            value: 'mt5',
                            description: 'MetaTrader 5 platform',
                        },
                    ],
                    default: 'mt5',
                    noDataExpression: false,
                },
                {
                    displayName: 'Connection Type',
                    name: 'mtConnectionType',
                    type: 'options',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                        },
                    },
                    options: [
                        {
                            name: 'MetaAPI (Cloud)',
                            value: 'metaapi',
                            description: 'Use MetaAPI.cloud service (recommended)',
                        },
                        {
                            name: 'Custom REST API',
                            value: 'rest',
                            description: 'Use custom REST API endpoint',
                        },
                    ],
                    default: 'metaapi',
                    description: 'How to connect to MetaTrader',
                    noDataExpression: false,
                },
                {
                    displayName: 'MetaAPI Token',
                    name: 'metaApiToken',
                    type: 'string',
                    typeOptions: { password: true },
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                            mtConnectionType: ['metaapi'],
                        },
                    },
                    default: '',
                    description: 'Your MetaAPI authentication token (get it from metaapi.cloud)',
                    required: true,
                    noDataExpression: false,
                },
                {
                    displayName: 'MetaAPI Account ID',
                    name: 'metaApiAccountId',
                    type: 'string',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                            mtConnectionType: ['metaapi'],
                        },
                    },
                    default: '',
                    description: 'Your MetaAPI account ID',
                    required: true,
                    noDataExpression: false,
                },
                {
                    displayName: 'REST API Endpoint',
                    name: 'mtApiEndpoint',
                    type: 'string',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                            mtConnectionType: ['rest'],
                        },
                    },
                    default: '',
                    placeholder: 'https://your-mt-api.com/api/v1',
                    description: 'URL of your MetaTrader REST API endpoint',
                    required: true,
                    noDataExpression: false,
                },
                {
                    displayName: 'API Key',
                    name: 'mtApiKey',
                    type: 'string',
                    typeOptions: { password: true },
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                            mtConnectionType: ['rest'],
                        },
                    },
                    default: '',
                    description: 'API key for authentication (if required)',
                    noDataExpression: false,
                },
                // ============= COMMON FIELDS =============
                {
                    displayName: 'Symbol',
                    name: 'symbol',
                    type: 'string',
                    default: 'BTC/USDT',
                    displayOptions: {
                        show: {
                            dataSource: ['crypto'],
                        },
                    },
                    description: 'Trading pair symbol (e.g., BTC/USDT, ETH/USDT)',
                    noDataExpression: false,
                },
                {
                    displayName: 'Symbol',
                    name: 'mtSymbol',
                    type: 'options',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                        },
                    },
                    options: [
                        // Precious Metals
                        { name: 'Gold (XAU/USD)', value: 'XAUUSD' },
                        { name: 'Silver (XAG/USD)', value: 'XAGUSD' },
                        { name: 'Platinum (XPT/USD)', value: 'XPTUSD' },
                        { name: 'Palladium (XPD/USD)', value: 'XPDUSD' },
                        // Energy
                        { name: 'Crude Oil (WTI)', value: 'XTIUSD' },
                        { name: 'Brent Oil', value: 'XBRUSD' },
                        { name: 'Natural Gas', value: 'XNGUSD' },
                        // Major Forex Pairs
                        { name: 'EUR/USD', value: 'EURUSD' },
                        { name: 'GBP/USD', value: 'GBPUSD' },
                        { name: 'USD/JPY', value: 'USDJPY' },
                        { name: 'USD/CHF', value: 'USDCHF' },
                        { name: 'AUD/USD', value: 'AUDUSD' },
                        { name: 'USD/CAD', value: 'USDCAD' },
                        { name: 'NZD/USD', value: 'NZDUSD' },
                        // Indices
                        { name: 'US30 (Dow Jones)', value: 'US30' },
                        { name: 'US500 (S&P 500)', value: 'US500' },
                        { name: 'NAS100 (Nasdaq)', value: 'NAS100' },
                        { name: 'GER30 (DAX)', value: 'GER30' },
                        { name: 'UK100 (FTSE)', value: 'UK100' },
                        // Custom
                        { name: 'Custom Symbol', value: 'custom' },
                    ],
                    default: 'XAUUSD',
                    description: 'Select the commodity or forex pair',
                    noDataExpression: false,
                },
                {
                    displayName: 'Custom Symbol',
                    name: 'mtCustomSymbol',
                    type: 'string',
                    displayOptions: {
                        show: {
                            dataSource: ['metatrader'],
                            mtSymbol: ['custom'],
                        },
                    },
                    default: '',
                    placeholder: 'XAUUSD',
                    description: 'Enter custom symbol name (check your broker for exact symbol names)',
                    noDataExpression: false,
                },
                {
                    displayName: 'Timeframe',
                    name: 'timeframe',
                    type: 'options',
                    options: [
                        { name: '1 Minute', value: '1m' },
                        { name: '3 Minutes', value: '3m' },
                        { name: '5 Minutes', value: '5m' },
                        { name: '15 Minutes', value: '15m' },
                        { name: '30 Minutes', value: '30m' },
                        { name: '1 Hour', value: '1h' },
                        { name: '2 Hours', value: '2h' },
                        { name: '4 Hours', value: '4h' },
                        { name: '6 Hours', value: '6h' },
                        { name: '8 Hours', value: '8h' },
                        { name: '12 Hours', value: '12h' },
                        { name: '1 Day', value: '1d' },
                        { name: '3 Days', value: '3d' },
                        { name: '1 Week', value: '1w' },
                        { name: '1 Month', value: '1M' },
                    ],
                    default: '1h',
                    noDataExpression: false,
                },
                {
                    displayName: 'Limit',
                    name: 'limit',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                    },
                    default: 50,
                    description: 'Max number of results to return',
                    noDataExpression: false,
                },
                {
                    displayName: 'Since',
                    name: 'since',
                    type: 'dateTime',
                    default: '',
                    description: 'Timestamp in ms to get OHLCV data since',
                    noDataExpression: false,
                },
                {
                    displayName: 'Options',
                    name: 'options',
                    type: 'collection',
                    placeholder: 'Add Option',
                    default: {},
                    options: [
                        {
                            displayName: 'API Key',
                            name: 'apiKey',
                            type: 'string',
                            typeOptions: { password: true },
                            default: '',
                            description: 'API key for the exchange (optional for public data)',
                            noDataExpression: false,
                        },
                        {
                            displayName: 'Include Timestamp',
                            name: 'includeTimestamp',
                            type: 'boolean',
                            default: true,
                            description: 'Whether to include timestamp in the output',
                            noDataExpression: false,
                        },
                        {
                            displayName: 'Password',
                            name: 'password',
                            type: 'string',
                            typeOptions: { password: true },
                            default: '',
                            description: 'Password for the exchange (optional for public data)',
                            noDataExpression: false,
                        },
                        {
                            displayName: 'Sandbox',
                            name: 'sandbox',
                            type: 'boolean',
                            default: false,
                            description: 'Whether to use sandbox/testnet',
                            noDataExpression: false,
                        },
                        {
                            displayName: 'Secret',
                            name: 'secret',
                            type: 'string',
                            typeOptions: { password: true },
                            default: '',
                            description: 'Secret key for the exchange (optional for public data)',
                            noDataExpression: false,
                        },
                    ],
                },
            ],
        };
    }

    /**
     * Fetch OHLCV data from MetaAPI
     */
    async fetchMetaApiOHLCV(token, accountId, symbol, timeframe, limit, since) {
        const https = require('https');

        // Convert timeframe to MetaTrader format
        const timeframeMap = {
            '1m': 'PERIOD_M1',
            '3m': 'PERIOD_M3',
            '5m': 'PERIOD_M5',
            '15m': 'PERIOD_M15',
            '30m': 'PERIOD_M30',
            '1h': 'PERIOD_H1',
            '2h': 'PERIOD_H2',
            '4h': 'PERIOD_H4',
            '6h': 'PERIOD_H6',
            '8h': 'PERIOD_H8',
            '12h': 'PERIOD_H12',
            '1d': 'PERIOD_D1',
            '1w': 'PERIOD_W1',
            '1M': 'PERIOD_MN1',
        };

        const mtTimeframe = timeframeMap[timeframe] || 'PERIOD_H1';

        // Build query parameters
        const params = new URLSearchParams({
            symbol: symbol,
            timeframe: mtTimeframe,
            limit: limit.toString(),
        });

        if (since) {
            params.append('startTime', new Date(since).toISOString());
        }

        const options = {
            hostname: 'mt-market-data-client-api-v1.london.agiliumtrade.ai',
            path: `/users/current/accounts/${accountId}/historical-market-data/candles?${params.toString()}`,
            method: 'GET',
            headers: {
                'auth-token': token,
                'Content-Type': 'application/json',
            },
        };

        return new Promise((resolve, reject) => {
            const req = https.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    if (res.statusCode === 200) {
                        try {
                            const jsonData = JSON.parse(data);
                            resolve(jsonData);
                        } catch (error) {
                            reject(new Error(`Failed to parse MetaAPI response: ${error.message}`));
                        }
                    } else {
                        reject(new Error(`MetaAPI request failed with status ${res.statusCode}: ${data}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error(`MetaAPI request error: ${error.message}`));
            });

            req.end();
        });
    }

    /**
     * Fetch OHLCV data from custom REST API
     */
    async fetchCustomRestOHLCV(endpoint, apiKey, symbol, timeframe, limit, since) {
        const https = require('https');
        const http = require('http');
        const url = require('url');

        const parsedUrl = url.parse(endpoint);
        const isHttps = parsedUrl.protocol === 'https:';

        // Build query parameters
        const params = new URLSearchParams({
            symbol: symbol,
            timeframe: timeframe,
            limit: limit.toString(),
        });

        if (since) {
            params.append('since', since.toString());
        }

        const fullPath = `${parsedUrl.path}/ohlcv?${params.toString()}`;

        const options = {
            hostname: parsedUrl.hostname,
            port: parsedUrl.port,
            path: fullPath,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        };

        if (apiKey) {
            options.headers['Authorization'] = `Bearer ${apiKey}`;
        }

        return new Promise((resolve, reject) => {
            const protocol = isHttps ? https : http;

            const req = protocol.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    if (res.statusCode === 200) {
                        try {
                            const jsonData = JSON.parse(data);
                            resolve(jsonData);
                        } catch (error) {
                            reject(new Error(`Failed to parse REST API response: ${error.message}`));
                        }
                    } else {
                        reject(new Error(`REST API request failed with status ${res.statusCode}: ${data}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error(`REST API request error: ${error.message}`));
            });

            req.end();
        });
    }

    /**
     * Transform MetaAPI candles to standard OHLCV format
     */
    transformMetaApiCandles(candles) {
        return candles.map((candle) => {
            const timestamp = new Date(candle.time).getTime();
            return [
                candle.open,
                candle.high,
                candle.low,
                candle.close,
                candle.tickVolume || candle.volume || 0,
                timestamp,
            ];
        });
    }

    async execute() {
        const items = this.getInputData();
        const returnData = [];

        for (let i = 0; i < items.length; i++) {
            try {
                const dataSource = this.getNodeParameter('dataSource', i);
                const timeframe = this.getNodeParameter('timeframe', i);
                const limit = this.getNodeParameter('limit', i, 50);
                const since = this.getNodeParameter('since', i, '');
                const options = this.getNodeParameter('options', i, {});

                if (limit < 1 || limit > 1000) {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Limit must be between 1 and 1000');
                }

                let sinceTimestamp;
                if (since) {
                    sinceTimestamp = new Date(since).getTime();
                }

                let ohlcvData;
                let outputData;

                // ============= CRYPTO EXCHANGE LOGIC =============
                if (dataSource === 'crypto') {
                    const exchangeName = this.getNodeParameter('exchange', i);
                    const mode = this.getNodeParameter('mode', i);
                    const symbol = this.getNodeParameter('symbol', i);

                    if (!symbol) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Symbol is required');
                    }

                    const exchangeConfig = {
                        sandbox: options.sandbox || false,
                    };

                    if (options.apiKey) {
                        exchangeConfig.apiKey = options.apiKey;
                    }
                    if (options.secret) {
                        exchangeConfig.secret = options.secret;
                    }
                    if (options.password) {
                        exchangeConfig.password = options.password;
                    }

                    const ExchangeClass = ccxt[exchangeName];
                    if (!ExchangeClass) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Unsupported exchange: ${exchangeName}`);
                    }

                    const exchange = new ExchangeClass(exchangeConfig);

                    if (mode === 'future') {
                        exchange.options.defaultType = 'future';
                    }

                    await exchange.loadMarkets();

                    if (!exchange.markets[symbol]) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Symbol ${symbol} not found on ${exchangeName}`);
                    }

                    const params = {};
                    ohlcvData = await exchange.fetchOHLCV(symbol, timeframe, sinceTimestamp, limit, params);

                    const transformedData = ohlcvData.map((candle) => {
                        const [timestamp, open, high, low, close, volume] = candle;
                        return [open, high, low, close, volume, timestamp];
                    });

                    outputData = {
                        dataSource: 'crypto',
                        exchange: exchangeName,
                        mode,
                        symbol,
                        timeframe,
                        limit,
                        count: transformedData.length,
                        data: transformedData,
                        metadata: {
                            exchangeId: exchange.id,
                            exchangeName: exchange.name,
                            fetchTimestamp: new Date().toISOString(),
                            since: sinceTimestamp ? new Date(sinceTimestamp).toISOString() : undefined,
                        },
                    };

                    if (options.includeTimestamp === false) {
                        outputData.data = transformedData.map((candle) => candle.slice(0, 5));
                    }
                }
                // ============= METATRADER LOGIC =============
                else if (dataSource === 'metatrader') {
                    const mtPlatform = this.getNodeParameter('mtPlatform', i);
                    const mtConnectionType = this.getNodeParameter('mtConnectionType', i);
                    const mtSymbolOption = this.getNodeParameter('mtSymbol', i);

                    let symbol = mtSymbolOption;
                    if (mtSymbolOption === 'custom') {
                        symbol = this.getNodeParameter('mtCustomSymbol', i);
                    }

                    if (!symbol) {
                        throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Symbol is required');
                    }

                    let rawCandles;

                    if (mtConnectionType === 'metaapi') {
                        const metaApiToken = this.getNodeParameter('metaApiToken', i);
                        const metaApiAccountId = this.getNodeParameter('metaApiAccountId', i);

                        if (!metaApiToken || !metaApiAccountId) {
                            throw new n8n_workflow_1.NodeOperationError(
                                this.getNode(),
                                'MetaAPI Token and Account ID are required'
                            );
                        }

                        rawCandles = await this.fetchMetaApiOHLCV(
                            metaApiToken,
                            metaApiAccountId,
                            symbol,
                            timeframe,
                            limit,
                            sinceTimestamp
                        );
                    } else {
                        const mtApiEndpoint = this.getNodeParameter('mtApiEndpoint', i);
                        const mtApiKey = this.getNodeParameter('mtApiKey', i, '');

                        if (!mtApiEndpoint) {
                            throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'REST API Endpoint is required');
                        }

                        rawCandles = await this.fetchCustomRestOHLCV(
                            mtApiEndpoint,
                            mtApiKey,
                            symbol,
                            timeframe,
                            limit,
                            sinceTimestamp
                        );
                    }

                    const transformedData = this.transformMetaApiCandles(rawCandles);

                    outputData = {
                        dataSource: 'metatrader',
                        platform: mtPlatform,
                        connectionType: mtConnectionType,
                        symbol,
                        timeframe,
                        limit,
                        count: transformedData.length,
                        data: transformedData,
                        metadata: {
                            platform: mtPlatform,
                            fetchTimestamp: new Date().toISOString(),
                            since: sinceTimestamp ? new Date(sinceTimestamp).toISOString() : undefined,
                        },
                    };

                    if (options.includeTimestamp === false) {
                        outputData.data = transformedData.map((candle) => candle.slice(0, 5));
                    }
                }

                returnData.push({
                    json: outputData,
                });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: error instanceof Error ? error.message : 'Unknown error occurred',
                        },
                    });
                    continue;
                }
                throw error;
            }
        }

        return [returnData];
    }
}

exports.GetOhlcv = GetOhlcv;
//# sourceMappingURL=GetOhlcv.node.js.map

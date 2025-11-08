# Quick Start Guide

## 🚀 Install in 3 Steps (Docker)

### Step 1: Run Installation Script
```bash
C:\Users\Hakim\install-ohlcv-node.bat
```

### Step 2: Wait & Refresh
- Wait 15 seconds for n8n to restart
- Open http://localhost:5678
- Hard refresh (Ctrl + F5)

### Step 3: Test the Node
1. Create new workflow
2. Click **+** to add node
3. Search "OHLCV"
4. Add **"Get OHLCV (Crypto + MetaTrader)"**

✅ Done!

---

## 🧪 Quick Tests

### Test 1: Crypto (No signup needed)
```
Data Source: Crypto Exchange
Exchange: Binance
Mode: Spot
Symbol: BTC/USDT
Timeframe: 1 Hour
Limit: 50
```
Click **Execute Node**

Expected: Bitcoin price data for last 50 hours

---

### Test 2: Gold (Requires MetaAPI)

#### Setup MetaAPI (5 minutes):
1. Go to https://metaapi.cloud
2. Sign up (free)
3. Click "Add Account"
4. Enter your MT5 broker details
5. Copy **Token** and **Account ID**

#### Configure Node:
```
Data Source: MetaTrader (Forex/Commodities)
Platform: MetaTrader 5
Connection Type: MetaAPI (Cloud)
MetaAPI Token: [paste your token]
Account ID: [paste your account ID]
Symbol: Gold (XAU/USD)
Timeframe: 1 Hour
Limit: 50
```
Click **Execute Node**

Expected: Gold price data for last 50 hours

---

## 📊 Output Format

Both crypto and MetaTrader return the same format:

```json
{
  "symbol": "XAUUSD",
  "timeframe": "1h",
  "count": 50,
  "data": [
    [2045.50, 2048.75, 2044.20, 2047.30, 1250, 1704711600000]
  ]
}
```

Array format: `[Open, High, Low, Close, Volume, Timestamp]`

---

## 🔗 Connect to Other Nodes

### Example: Gold Trading Bot
```
Get OHLCV (Gold)
  ↓
Technical Indicators
  ↓
If (RSI < 30)
  ↓
Send Alert: "Gold Oversold!"
```

### Example: Price Monitor
```
Cron (every 5 min)
  ↓
Get OHLCV (Gold)
  ↓
Extract: Close Price
  ↓
Spreadsheet: Log Price
```

---

## 🆘 Troubleshooting

### Node doesn't appear
```bash
# Check if installed
docker exec vigilant_stonebraker sh -c "ls ~/.n8n/nodes/node_modules/ | grep ohlcv"

# Reinstall
C:\Users\Hakim\install-ohlcv-node.bat
```

### MetaAPI connection error
- Check Token and Account ID are correct
- Ensure MT5 account is "Connected" in MetaAPI dashboard
- Wait 2-3 minutes after adding account

### Symbol not found (MetaTrader)
- Use "Custom Symbol" option
- Check your broker's symbol naming:
  - Gold: `XAUUSD`, `XAUUSD.`, `GOLD`
  - Oil: `XTIUSD`, `USOIL`, `WTI`

---

## 📚 Full Documentation

- **Installation**: See [INSTALL.md](./INSTALL.md)
- **Usage Guide**: See [README.md](./README.md)
- **MetaTrader Integration**: See original integration guide

---

## 🎯 Next Steps

1. ✅ Install node
2. ✅ Test crypto fetching
3. ✅ Set up MetaAPI account
4. ✅ Test gold fetching
5. 🚀 Build your trading workflows!

**Happy Trading!** 💰📈

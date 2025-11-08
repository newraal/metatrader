# Installation Guide - n8n-nodes-ohlcv-metatrader

## 🐳 Docker Installation (Recommended)

Since you're running n8n in Docker, here are the best methods to install this custom node permanently.

### Method 1: Install from Local Package (Easiest)

**Step 1: Copy package into Docker container**
```bash
docker cp C:\Users\Hakim\n8n-nodes-ohlcv-metatrader vigilant_stonebraker:/tmp/
```

**Step 2: Install the package inside container**
```bash
docker exec -u node vigilant_stonebraker sh -c "cd ~/.n8n/nodes && npm install /tmp/n8n-nodes-ohlcv-metatrader"
```

**Step 3: Restart container**
```bash
docker restart vigilant_stonebraker
```

**Step 4: Verify installation**
- Wait 15 seconds for n8n to start
- Open n8n in browser
- Add a new node
- Search for "OHLCV"
- You should see "Get OHLCV (Crypto + MetaTrader)"

---

### Method 2: Volume Mount (Best for Persistence)

This ensures the node persists even when you recreate the container.

**Step 1: Create docker-compose.yml** (if you don't have one)
```yaml
version: '3.8'

services:
  n8n:
    image: n8nio/n8n:latest
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=admin
    volumes:
      - n8n_data:/home/node/.n8n
      # Mount custom nodes directory
      - ./custom-nodes:/home/node/.n8n/custom-nodes
    command: >
      sh -c "
      if [ ! -d ~/.n8n/custom-nodes/n8n-nodes-ohlcv-metatrader ]; then
        mkdir -p ~/.n8n/custom-nodes &&
        cd ~/.n8n/custom-nodes &&
        npm install n8n-nodes-ohlcv-metatrader || cp -r /home/node/.n8n/custom-nodes/n8n-nodes-ohlcv-metatrader ~/.n8n/nodes/node_modules/
      fi &&
      n8n start
      "

volumes:
  n8n_data:
```

**Step 2: Place the package on host**
```bash
mkdir -p ./custom-nodes
cp -r C:\Users\Hakim\n8n-nodes-ohlcv-metatrader ./custom-nodes/
```

**Step 3: Restart with docker-compose**
```bash
docker-compose down
docker-compose up -d
```

---

### Method 3: Custom Docker Image

Create a custom n8n image with the node pre-installed.

**Step 1: Create Dockerfile**

Create `Dockerfile` in `C:\Users\Hakim\n8n-custom\`:
```dockerfile
FROM n8nio/n8n:latest

# Switch to root to install packages
USER root

# Copy custom node package
COPY n8n-nodes-ohlcv-metatrader /tmp/n8n-nodes-ohlcv-metatrader

# Install the custom node
RUN cd /usr/local/lib/node_modules/n8n && \
    npm install /tmp/n8n-nodes-ohlcv-metatrader && \
    rm -rf /tmp/n8n-nodes-ohlcv-metatrader

# Switch back to node user
USER node

# Expose n8n port
EXPOSE 5678

# Start n8n
CMD ["n8n", "start"]
```

**Step 2: Build custom image**
```bash
cd C:\Users\Hakim\n8n-custom
cp -r C:\Users\Hakim\n8n-nodes-ohlcv-metatrader .
docker build -t n8n-custom:latest .
```

**Step 3: Run custom image**
```bash
docker run -d \
  --name n8n-custom \
  -p 5678:5678 \
  -v n8n_data:/home/node/.n8n \
  n8n-custom:latest
```

---

### Method 4: Install via n8n Community Nodes UI

**Note:** This only works if you publish the package to npm.

1. Go to **Settings** → **Community Nodes**
2. Click **Install a community node**
3. Enter: `n8n-nodes-ohlcv-metatrader`
4. Click **Install**
5. Restart n8n

---

## 🪟 Native Windows Installation

If running n8n natively (not Docker):

```bash
cd C:\Users\Hakim\.n8n\nodes
npm install C:\Users\Hakim\n8n-nodes-ohlcv-metatrader
```

Restart n8n.

---

## 🐧 Linux Installation

```bash
cd ~/.n8n/nodes
npm install /path/to/n8n-nodes-ohlcv-metatrader
```

Restart n8n.

---

## Automated Installation Script (Docker)

Create `install-node.bat` in `C:\Users\Hakim\`:

```batch
@echo off
echo ========================================
echo  Installing OHLCV MetaTrader Node
echo ========================================
echo.

set CONTAINER=vigilant_stonebraker
set PACKAGE_DIR=C:\Users\Hakim\n8n-nodes-ohlcv-metatrader

echo Step 1: Copying package into container...
docker cp "%PACKAGE_DIR%" %CONTAINER%:/tmp/
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to copy package!
    pause
    exit /b 1
)
echo ✓ Package copied

echo.
echo Step 2: Installing package inside container...
docker exec -u node %CONTAINER% sh -c "cd ~/.n8n/nodes && npm install /tmp/n8n-nodes-ohlcv-metatrader"
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install package!
    pause
    exit /b 1
)
echo ✓ Package installed

echo.
echo Step 3: Cleaning up temporary files...
docker exec -u node %CONTAINER% sh -c "rm -rf /tmp/n8n-nodes-ohlcv-metatrader"

echo.
echo Step 4: Restarting container...
docker restart %CONTAINER%
echo ✓ Container restarted

echo.
echo ========================================
echo  ✓ INSTALLATION COMPLETE!
echo ========================================
echo.
echo The node will be available in ~15 seconds.
echo Refresh your browser and search for "OHLCV"
echo.
pause
```

**To use:**
```bash
C:\Users\Hakim\install-node.bat
```

---

## Verification

After installation, verify the node is loaded:

### Check if package is installed
```bash
docker exec vigilant_stonebraker sh -c "npm list -g --depth=0 | grep ohlcv"
```

Or for local installation:
```bash
docker exec vigilant_stonebraker sh -c "ls -la ~/.n8n/nodes/node_modules/ | grep ohlcv"
```

### Check n8n logs
```bash
docker logs vigilant_stonebraker --tail 50 | grep -i ohlcv
```

### Test in UI
1. Open n8n
2. Create new workflow
3. Click **+** to add node
4. Search for "OHLCV"
5. You should see **"Get OHLCV (Crypto + MetaTrader)"**

---

## Troubleshooting

### Node not appearing in n8n

**Solution 1: Clear n8n cache**
```bash
docker exec vigilant_stonebraker sh -c "rm -rf ~/.n8n/cache"
docker restart vigilant_stonebraker
```

**Solution 2: Check installation**
```bash
docker exec vigilant_stonebraker sh -c "find ~/.n8n -name '*ohlcv*' -type f"
```

**Solution 3: Reinstall**
```bash
docker exec -u node vigilant_stonebraker sh -c "cd ~/.n8n/nodes && npm uninstall n8n-nodes-ohlcv-metatrader && npm install /tmp/n8n-nodes-ohlcv-metatrader"
docker restart vigilant_stonebraker
```

### Permission errors

```bash
docker exec -u root vigilant_stonebraker sh -c "chown -R node:node ~/.n8n/nodes"
docker restart vigilant_stonebraker
```

### Node shows errors when executing

Check container logs:
```bash
docker logs vigilant_stonebraker --tail 100 -f
```

Look for JavaScript errors or missing dependencies.

### Package disappears after container recreation

Use **Method 2 (Volume Mount)** or **Method 3 (Custom Image)** for persistence.

---

## Updating the Node

To update after making changes:

```bash
# Copy updated package
docker cp C:\Users\Hakim\n8n-nodes-ohlcv-metatrader vigilant_stonebraker:/tmp/

# Reinstall
docker exec -u node vigilant_stonebraker sh -c "cd ~/.n8n/nodes && npm uninstall n8n-nodes-ohlcv-metatrader && npm install /tmp/n8n-nodes-ohlcv-metatrader"

# Restart
docker restart vigilant_stonebraker
```

---

## Uninstalling

```bash
docker exec -u node vigilant_stonebraker sh -c "cd ~/.n8n/nodes && npm uninstall n8n-nodes-ohlcv-metatrader"
docker restart vigilant_stonebraker
```

---

## Next Steps

After installation:
1. ✅ Verify node appears in n8n UI
2. ✅ Test crypto data fetching (BTC/USDT from Binance)
3. ✅ Set up MetaAPI account
4. ✅ Test gold data fetching (XAUUSD)
5. ✅ Build your trading workflows!

See [README.md](./README.md) for usage examples.

---

**Need help?** Check the [troubleshooting section](#troubleshooting) or create an issue on GitHub.

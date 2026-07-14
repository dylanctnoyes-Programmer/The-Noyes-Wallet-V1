import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const DATA_FILE = path.join(process.cwd(), "db_wallet_data.json");

// Helper to read data from the server-side file
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      balances: {
        SBTC: 0.45,
        'EUR-S': 4209.50,
        VBTC: 1.20,
        BTC: 0.00
      },
      transactions: [
        {
          id: 'tx_1',
          type: 'receive',
          asset: 'EUR-S',
          amount: 500.00,
          fiatValue: 500.00,
          date: 'Vandaag, 10:23 AM',
          status: 'completed',
          sender: '0x38af92e100d...2fd1',
          txHash: '0x7f28a7e02df352013824ee1a99824f92bc138ea98d1a38cf782b3a02103a48e2'
        },
        {
          id: 'tx_2',
          type: 'swap',
          asset: 'SBTC',
          amount: 0.05,
          fiatValue: 3142.02,
          date: 'Gisteren, 4:15 PM',
          status: 'completed',
          txHash: '0x18ea73cd92ef881ab76de290a1824cb92e1a4ef71203af7bc89d1b02138a4ef7'
        },
        {
          id: 'tx_3',
          type: 'offramp',
          asset: 'EUR-S',
          amount: 250.00,
          fiatValue: 250.00,
          date: '3 dagen geleden',
          status: 'completed',
          recipient: 'DE89 3704 0044 0532 0130 00',
          txHash: '0x9924baef13a9de7c824fbde7a2408b0c1e8d9047d1b827e834fa2210a48eef92'
        }
      ],
      contracts: [],
      network: {
        name: 'Sovereign Chain',
        chainId: 2026,
        rpcUrl: 'https://rpc.sovereignhub.io/v4/',
        explorerUrl: 'https://explorer.sovereignchain.io',
        currency: 'EUR-S',
        isTestnet: false
      },
      importedPrivateKey: ""
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// Helper to write data back
function writeData(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Get all wallet data
  app.get("/api/wallet-data", (req, res) => {
    try {
      const data = readData();
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: "Failed to read database data" });
    }
  });

  // API Route: Save imported private key
  app.post("/api/imported-private-key", (req, res) => {
    try {
      const { importedPrivateKey } = req.body;
      const data = readData();
      data.importedPrivateKey = importedPrivateKey;
      writeData(data);
      res.json({ success: true, importedPrivateKey: data.importedPrivateKey });
    } catch (e) {
      res.status(500).json({ error: "Failed to save private key" });
    }
  });

  // API Route: Update wallet balances
  app.post("/api/balances", (req, res) => {
    try {
      const { balances } = req.body;
      const data = readData();
      data.balances = balances;
      writeData(data);
      res.json({ success: true, balances: data.balances });
    } catch (e) {
      res.status(500).json({ error: "Failed to save balances" });
    }
  });

  // API Route: Add or update transactions list
  app.post("/api/transactions", (req, res) => {
    try {
      const { transactions } = req.body;
      const data = readData();
      data.transactions = transactions;
      writeData(data);
      res.json({ success: true, transactions: data.transactions });
    } catch (e) {
      res.status(500).json({ error: "Failed to save transactions" });
    }
  });

  // API Route: Update active network
  app.post("/api/network", (req, res) => {
    try {
      const { network } = req.body;
      const data = readData();
      data.network = network;
      writeData(data);
      res.json({ success: true, network: data.network });
    } catch (e) {
      res.status(500).json({ error: "Failed to save network" });
    }
  });

  // API Route: Get contracts
  app.get("/api/contracts", (req, res) => {
    try {
      const data = readData();
      res.json(data.contracts || []);
    } catch (e) {
      res.status(500).json({ error: "Failed to read contracts" });
    }
  });

  // API Route: Add a contract
  app.post("/api/contracts", (req, res) => {
    try {
      const { contracts } = req.body;
      const data = readData();
      data.contracts = contracts;
      writeData(data);
      res.json({ success: true, contracts: data.contracts });
    } catch (e) {
      res.status(500).json({ error: "Failed to save contracts" });
    }
  });

  // API Route: Healthcheck
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mode: process.env.NODE_ENV });
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sovereign Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Sovereign Server:", err);
});

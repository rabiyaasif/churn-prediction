import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js"; // Import your shared db connection

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(bodyParser.json());

// === Serve static files from 'public' folder ===
app.use(express.static(path.join(__dirname, "public")));

// Insert default clients into 'clients' table if not present
const insertClientIfNotExists = db.prepare(`
  INSERT OR IGNORE INTO clients (clientId, apiKey) VALUES (?, ?)
`);
insertClientIfNotExists.run("cp_4tsvrjh3", "sk_86f15ikqlue"); // Your tool client
insertClientIfNotExists.run("cp_crmtwc02", "sk_dukxmjovr3i"); // Test site client (optional)

// Track events endpoint
app.post("/api/track", (req, res) => {
  const { clientId, apiKey, eventType, timestamp, properties } = req.body;

  // Step 1: Check for missing fields
  if (!clientId || !apiKey) {
    return res.status(400).json({ message: "Missing clientId or apiKey" });
  }

  // Step 2: Validate client from DB
  const client = db
    .prepare("SELECT * FROM clients WHERE clientId = ? AND apiKey = ?")
    .get(clientId, apiKey);

  if (!client) {
    return res.status(401).json({ message: "Invalid API key or client ID" });
  }

  // Step 3: Handle connection test event
  if (eventType === "connection_test") {
    console.log(`✅ Test connection from clientId: ${clientId}`);

    db.prepare(
      "INSERT INTO events (clientId, apiKey, eventType, timestamp, properties) VALUES (?, ?, ?, ?, ?)"
    ).run(
      clientId,
      apiKey,
      eventType,
      timestamp || Date.now(),
      JSON.stringify(properties || {})
    );

    return res.status(200).json({ message: "Test connection successful" });
  }

  // Step 4: Handle normal events
  if (!eventType) {
    return res.status(400).json({ message: "Missing eventType" });
  }

  db.prepare(
    "INSERT INTO events (clientId, apiKey, eventType, timestamp, properties) VALUES (?, ?, ?, ?, ?)"
  ).run(
    clientId,
    apiKey,
    eventType,
    timestamp || Date.now(),
    JSON.stringify(properties || {})
  );

  console.log(`📩 Event logged: ${eventType} from ${clientId}`);
  res.status(200).json({ message: "Event tracked" });
});

// Get all events for dashboard
app.get("/api/events", (req, res) => {
  const events = db.prepare("SELECT * FROM events ORDER BY timestamp DESC").all();
  res.json(events);
});

// Start server
app.listen(8081, () => {
  console.log("✅ Backend listening on http://localhost:8081");
});

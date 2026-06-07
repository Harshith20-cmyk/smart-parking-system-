require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/db');
const apiRouter = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable Cross-Origin Requests
app.use(cors());

// Parse incoming request payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static assets from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Mount API router
app.use('/api/parking', apiRouter);

// Basic catch-all to redirect back to index.html for SPAs
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Connect to Database and start server
async function startServer() {
  try {
    await db.connect();
    
    app.listen(PORT, () => {
      console.log(`========================================================`);
      console.log(`🚀 Smart Parking System running at http://localhost:${PORT}`);
      console.log(`📁 Static files hosted from: ${path.join(__dirname, 'public')}`);
      console.log(`🚦 Real-time SSE stream available at http://localhost:${PORT}/api/parking/stream`);
      console.log(`========================================================`);
    });
  } catch (error) {
    console.error('Fatal: Server failed to start:', error);
    process.exit(1);
  }
}

startServer();
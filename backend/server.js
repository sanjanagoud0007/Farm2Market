require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const api = require('./routes/api');

console.log('Starting AgroConnect backend...');

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agroconnect';

app.use(cors());
app.use(express.json());

app.use('/api', api);

app.get('/', (req, res) => res.send('AgroConnect backend running'));

async function start() {
  // Try connecting to provided MongoDB URI. If unavailable, fall back
  // to an in-memory MongoDB for local development using mongodb-memory-server.
  const { MongoMemoryServer } = require('mongodb-memory-server');
  let connected = false;
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB:', MONGO_URI);
    connected = true;
  } catch (err) {
    console.warn('Could not connect to MongoDB at', MONGO_URI);
    console.warn('Falling back to in-memory MongoDB for development.');
  }

  if (!connected) {
    try {
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('Connected to in-memory MongoDB');
    } catch (err) {
      console.error('Failed to start in-memory MongoDB', err);
      process.exit(1);
    }
  }

  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

start();

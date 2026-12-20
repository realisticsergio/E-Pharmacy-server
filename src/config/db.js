const dns = require('dns');
const mongoose = require('mongoose');

// Optional override for environments where the system resolver fails SRV lookups
// (e.g. `querySrv ECONNREFUSED` with mongodb+srv:// URIs).
const applyDnsServers = () => {
  const servers = (process.env.DNS_SERVERS || '')
    .split(',')
    .map((server) => server.trim())
    .filter(Boolean);

  if (servers.length) dns.setServers(servers);
};

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not defined');

  applyDnsServers();
  mongoose.set('strictQuery', true);

  // MONGODB_DB_NAME overrides the database in the URI (seeded data lives in `e-pharmacy`).
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    dbName: process.env.MONGODB_DB_NAME || undefined,
  });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
};

const disconnectDB = () => mongoose.disconnect();

module.exports = { connectDB, disconnectDB };

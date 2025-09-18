const { MongoClient, ObjectId } = require('mongodb');
const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'mydb';

async function withDb(run) {
  const client = new MongoClient(uri);
  await client.connect();
  try {
    const db = client.db(dbName);
    await run(db);
  } finally {
    await client.close();
  }
}

module.exports = { withDb, ObjectId };
const { MongoClient, ObjectId } = require('mongodb');
const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'mydb';

let client;
async function getDb() {
  if (!client) client = new MongoClient(uri);
  if (!client.topology?.isConnected()) await client.connect();
  return client.db(dbName);
}
module.exports = { getDb, ObjectId };

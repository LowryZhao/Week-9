const { withDb } = require('./app');

async function readAll() {
  await withDb(async (db) => {
    const col = db.collection('products');
    const items = await col.find({}).toArray();
    console.log(items);
  });
}

if (require.main === module) readAll();
module.exports = { readAll };

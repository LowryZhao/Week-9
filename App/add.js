const { withDb } = require('./app');

async function addSample() {
  await withDb(async (db) => {
    const col = db.collection('products');
    try { await col.drop(); } catch (_) {}

    const docs = [
      { id: 1, name: 'Coca-Cola Soda', description: 'Vanilla(1.25L)', price: 4.40, units: 500 },
      { id: 2, name: 'Lipton Ice Tea', description: 'Peach(1.5L)', price: 6.05, units: 300 },
      { id: 3, name: 'Sprite Soft Drink', description: 'Lemon-lime(2L)', price: 3.95, units: 400 },
    ];
    await col.insertMany(docs);
    console.log('Inserted:', docs.length);
  });
}

if (require.main === module) addSample();
module.exports = { addSample };

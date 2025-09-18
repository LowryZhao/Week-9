const { withDb } = require('./app');

async function removeByBusinessId(businessId) {
  await withDb(async (db) => {
    const col = db.collection('products');
    const idNum = Number(businessId);
    const res = await col.deleteOne({ id: idNum });
    console.log('Deleted:', res.deletedCount);
  });
}

module.exports = { removeByBusinessId };

const { withDb } = require('./app');

async function updateByBusinessId(businessId, patch) {
  await withDb(async (db) => {
    const col = db.collection('products');
    const idNum = Number(businessId);
    const res = await col.updateOne({ id: idNum }, { $set: patch });
    console.log('Matched:', res.matchedCount, 'Modified:', res.modifiedCount);
  });
}

module.exports = { updateByBusinessId };

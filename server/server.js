const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { getDb } = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json()); 

app.get('/api/products', async (req, res) => {
  try {
    const db = await getDb();
    const items = await db.collection('products').find({}).toArray();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, description, price, units } = req.body;
    const id = Number(req.body.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'id must be number' });

    const db = await getDb();
    const col = db.collection('products');

    const dup = await col.findOne({ $or: [{ id }, { id: String(id) }] });
    if (dup) return res.status(409).json({ error: 'Duplicate id' });

    await col.insertOne({ id, name, description, price, units });
    res.status(201).json({ id, name, description, price, units });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const idParam = req.params.id;
    const idNum = Number(idParam);
    const patch = { ...req.body };
    delete patch._id;

    const db = await getDb();

    console.log('[PUT] idParam=', idParam, 'idNum=', idNum, 'patch=', patch);

    const result = await db.collection('products').findOneAndUpdate(
      { $or: [{ id: idNum }, { id: idParam }] }, 
      {
        $set: patch,
        $setOnInsert: { id: Number.isNaN(idNum) ? idParam : idNum } 
      },
      { returnDocument: 'after', upsert: true }  
    );

    console.log('[PUT] matchedOrUpserted id=', result.value?.id);
    res.json(result.value);
  } catch (e) {
    console.error('[PUT] error:', e);
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const idParam = req.params.id;
    const idNum = Number(idParam);

    const db = await getDb();
    const result = await db.collection('products').deleteOne({
      $or: [{ id: idNum }, { id: idParam }]
    });

    if (!result.deletedCount) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server listening on http://localhost:' + PORT));

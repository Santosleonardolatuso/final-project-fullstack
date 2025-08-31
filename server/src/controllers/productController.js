const Product = require('../models/Product');

exports.list = async (req, res) => {
  try {
    const items = await Product.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!name || price == null) return res.status(400).json({ message: 'name and price are required' });
    const item = await Product.create({ name, price, description, userId: req.user.id });
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, price, description } = req.body;
    const item = await Product.findByPk(id);
    if (!item || item.userId !== req.user.id) return res.status(404).json({ message: 'Not found' });

    item.name = name ?? item.name;
    item.price = price ?? item.price;
    item.description = description ?? item.description;
    await item.save();
    res.json(item);
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await Product.findByPk(id);
    if (!item || item.userId !== req.user.id) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message });
  }
};

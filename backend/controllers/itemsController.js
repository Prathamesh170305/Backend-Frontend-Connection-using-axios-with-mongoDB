const Item = require("../models/item");

// Get all items
const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new item
const createItem = async (req, res) => {
  try {
    const { name, price } = req.body;
    const newItem = new Item({ name, price });
    await newItem.save();
    res.json({ message: "Item created", item: newItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getItems, createItem };

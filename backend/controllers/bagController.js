const Bag = require('../models/Bag');

exports.getAllBags = async (req, res) => {
  try {
    const { page = 1, limit = 12, brand, status, minPrice, maxPrice, condition, search } = req.query;
    const filter = { isActive: true };
    
    if (brand) filter.brand = brand;
    if (status) filter.status = status;
    if (condition) filter.condition = condition;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const bags = await Bag.find(filter)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Bag.countDocuments(filter);

    res.json({ bags, totalPages: Math.ceil(total / limit), currentPage: parseInt(page), total });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getBagById = async (req, res) => {
  try {
    const bag = await Bag.findById(req.params.id).populate('createdBy', 'name');
    if (!bag) return res.status(404).json({ message: 'Bag not found' });
    res.json(bag);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createBag = async (req, res) => {
  try {
    const bagData = {
      ...req.body,
      createdBy: req.user.id,
      images: req.files ? req.files.map(file => ({ 
        url: `/uploads/${file.filename}`,
        publicId: file.filename 
      })) : []
    };

    const bag = new Bag(bagData);
    await bag.save();
    await bag.populate('createdBy', 'name');
    res.status(201).json(bag);
  } catch (error) {
    res.status(400).json({ message: 'Error creating bag', error: error.message });
  }
};

exports.updateBag = async (req, res) => {
  try {
    const bag = await Bag.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name');

    if (!bag) return res.status(404).json({ message: 'Bag not found' });
    res.json(bag);
  } catch (error) {
    res.status(400).json({ message: 'Error updating bag', error: error.message });
  }
};

exports.deleteBag = async (req, res) => {
  try {
    const bag = await Bag.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!bag) return res.status(404).json({ message: 'Bag not found' });
    res.json({ message: 'Bag deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getBrands = async (req, res) => {
  try {
    const brands = await Bag.distinct('brand', { isActive: true });
    res.json(brands);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

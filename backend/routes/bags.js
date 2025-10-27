const express = require('express');
const router = express.Router();
const bagController = require('../controllers/bagController');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', bagController.getAllBags);
router.get('/brands', bagController.getBrands);
router.get('/:id', bagController.getBagById);
router.post('/', protect, admin, upload.array('images', 5), bagController.createBag);
router.put('/:id', protect, admin, bagController.updateBag);
router.delete('/:id', protect, admin, bagController.deleteBag);

module.exports = router;

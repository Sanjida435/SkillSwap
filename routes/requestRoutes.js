const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');

// @route   POST /api/requests  (send a swap request)
router.post('/', protect, async (req, res) => {
  try {
    const { receiverId, skillOffered, skillWanted, message } = req.body;

    if (!receiverId || !skillOffered || !skillWanted) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (parseInt(receiverId) === req.userId) {
      return res.status(400).json({ message: "You can't send a request to yourself" });
    }

    const request = await Request.create({
      senderId: req.userId,
      receiverId,
      skillOffered,
      skillWanted,
      message
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/requests  (my sent + received requests)
router.get('/', protect, async (req, res) => {
  try {
    const sent = await Request.findAll({
      where: { senderId: req.userId },
      include: [{ model: User, as: 'receiver', attributes: ['id', 'name', 'email'] }]
    });

    const received = await Request.findAll({
      where: { receiverId: req.userId },
      include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }]
    });

    res.json({ sent, received });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/requests/:id  (accept / reject / complete)
router.put('/:id', protect, async (req, res) => {
  try {
    const { status } = req.body; // 'accepted' | 'rejected' | 'completed'

    const request = await Request.findByPk(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    if (request.receiverId !== req.userId && request.senderId !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    request.status = status;
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

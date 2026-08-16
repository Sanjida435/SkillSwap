const express = require('express');
const router = express.Router();
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');

// Helper to safely parse the skills JSON strings before sending to client
const formatUser = (user) => {
  const plain = user.toJSON();
  return {
    ...plain,
    skillsOffered: JSON.parse(plain.skillsOffered || '[]'),
    skillsWanted: JSON.parse(plain.skillsWanted || '[]')
  };
};

// @route   GET /api/users/me  (my own profile)
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] }
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(formatUser(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/users/me  (update profile / skills)
router.put('/me', protect, async (req, res) => {
  try {
    const { bio, skillsOffered, skillsWanted } = req.body;

    const user = await User.findByPk(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.bio = bio ?? user.bio;
    if (skillsOffered) user.skillsOffered = JSON.stringify(skillsOffered);
    if (skillsWanted) user.skillsWanted = JSON.stringify(skillsWanted);

    await user.save();
    res.json(formatUser(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/users  (browse all users, exclude self)
router.get('/', protect, async (req, res) => {
  try {
    const { Op } = require('sequelize');
    const users = await User.findAll({
      where: { id: { [Op.ne]: req.userId } },
      attributes: { exclude: ['password'] }
    });
    res.json(users.map(formatUser));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

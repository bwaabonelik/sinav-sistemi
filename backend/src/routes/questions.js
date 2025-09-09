const express = require('express');
const Question = require('../models/Question');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

// Soru ekle (admin)
router.post('/', auth, admin, async (req, res) => {
  try {
    const { text, options, answer, explanation, tags } = req.body;
    const question = await Question.create({ text, options, answer, explanation, tags });
    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ message: 'Soru eklenemedi', error: err.message });
  }
});

// Tüm soruları getir (admin)
router.get('/', auth, admin, async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

// Soru sil (admin)
router.delete('/:id', auth, admin, async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: 'Soru silindi' });
});

module.exports = router;

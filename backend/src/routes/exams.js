const express = require('express');
const Exam = require('../models/Exam');
const Question = require('../models/Question');
const { auth, admin } = require('../middleware/auth');

const router = express.Router();

// Sınav oluştur (admin)
router.post('/', auth, admin, async (req, res) => {
  try {
    const { title, questionIds } = req.body;
    const exam = await Exam.create({ title, questions: questionIds, createdBy: req.user.id });
    res.status(201).json(exam);
  } catch (err) {
    res.status(500).json({ message: 'Sınav oluşturulamadı', error: err.message });
  }
});

// Tüm sınavları getir (admin)
router.get('/', auth, admin, async (req, res) => {
  const exams = await Exam.find().populate('questions');
  res.json(exams);
});

// Sınavı sil (admin)
router.delete('/:id', auth, admin, async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  res.json({ message: 'Sınav silindi' });
});

// Sınavı çözmek için getir (kullanıcı)
router.get('/:id', auth, async (req, res) => {
  const exam = await Exam.findById(req.params.id).populate('questions');
  if (!exam) return res.status(404).json({ message: 'Sınav bulunamadı' });
  res.json(exam);
});

module.exports = router;

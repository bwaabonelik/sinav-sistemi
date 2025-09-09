const express = require('express');
const Question = require('../models/Question');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Kategoriye göre sorular
router.get('/category/:category', auth, async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 20, difficulty } = req.query;
    
    let filter = { category: category.toLowerCase() };
    if (difficulty) {
      filter.difficulty = difficulty.toLowerCase();
    }
    
    const questions = await Question.find(filter).limit(parseInt(limit));
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: 'Sorular alınamadı', error: err.message });
  }
});

// Rastgele karma sınav oluştur
router.post('/quick-exam', auth, async (req, res) => {
  try {
    const { categories = [], questionCount = 20, difficulty } = req.body;
    
    let filter = {};
    if (categories.length > 0) {
      filter.category = { $in: categories.map(c => c.toLowerCase()) };
    }
    if (difficulty) {
      filter.difficulty = difficulty.toLowerCase();
    }
    
    const questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: questionCount } }
    ]);
    
    // Hızlı sınav oluştur
    const quickExam = {
      title: 'Hızlı Karma Sınav',
      description: `${questionCount} soruluk rastgele karma sınav`,
      questions: questions,
      createdAt: new Date(),
      isQuickExam: true
    };
    
    res.json(quickExam);
  } catch (err) {
    res.status(500).json({ message: 'Hızlı sınav oluşturulamadı', error: err.message });
  }
});

// Kategori istatistikleri
router.get('/stats/:category', auth, async (req, res) => {
  try {
    const { category } = req.params;
    
    const stats = await Question.aggregate([
      { $match: { category: category.toLowerCase() } },
      {
        $group: {
          _id: '$difficulty',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const totalQuestions = await Question.countDocuments({ category: category.toLowerCase() });
    
    res.json({
      category,
      totalQuestions,
      difficultyBreakdown: stats,
      lastUpdated: new Date()
    });
  } catch (err) {
    res.status(500).json({ message: 'İstatistikler alınamadı', error: err.message });
  }
});

module.exports = router;

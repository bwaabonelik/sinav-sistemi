const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [{ type: String, required: true }],
  answer: { type: Number, required: true }, // Doğru cevabın indexi
  explanation: { type: String },
  category: { 
    type: String, 
    required: true,
    enum: ['matematik', 'türkçe', 'fen', 'tarih', 'coğrafya', 'ingilizce'],
    default: 'matematik'
  },
  difficulty: {
    type: String,
    enum: ['kolay', 'orta', 'zor'],
    default: 'orta'
  },
  image: { type: String }, // Soru görseli URL'i
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Question', questionSchema);

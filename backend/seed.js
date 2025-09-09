const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Question = require('./src/models/Question');
const Exam = require('./src/models/Exam');

// MongoDB bağlantısı
mongoose.connect('mongodb://localhost:27017/sinav_oto', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function seedData() {
  try {
    // Admin kullanıcısı oluştur
    const adminExists = await User.findOne({ email: 'admin@bwa.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin',
        email: 'admin@bwa.com',
        password: hashedPassword,
        role: 'admin',
        isPaid: true
      });
      console.log('Admin kullanıcısı oluşturuldu: admin@bwa.com / admin123');
    }

    // Örnek sorular oluştur
    const questionCount = await Question.countDocuments();
    if (questionCount === 0) {
  // Kategorili sorular ekle
  const categoryQuestions = [
    // Matematik soruları
    {
      text: "2 + 3 × 4 işleminin sonucu kaçtır?",
      options: ["20", "14", "10", "24"],
      answer: 1,
      explanation: "İşlem önceliğine göre önce çarpma: 3 × 4 = 12, sonra toplama: 2 + 12 = 14",
      category: "matematik",
      difficulty: "kolay"
    },
    {
      text: "Bir dik üçgenin dik kenarları 3 cm ve 4 cm ise hipotenüsü kaç cm'dir?",
      options: ["5", "6", "7", "8"],
      answer: 0,
      explanation: "Pisagor teoremi: a² + b² = c² → 3² + 4² = 9 + 16 = 25 → c = 5",
      category: "matematik",
      difficulty: "orta"
    },
    {
      text: "f(x) = 2x + 3 fonksiyonunda f(5) değeri kaçtır?",
      options: ["11", "13", "15", "17"],
      answer: 1,
      explanation: "f(5) = 2(5) + 3 = 10 + 3 = 13",
      category: "matematik",
      difficulty: "orta"
    },

    // Türkçe soruları
    {
      text: "Aşağıdakilerden hangisi isim tamlamasıdır?",
      options: ["Kitap okudu", "Güzel çiçek", "Yemek masası", "Hızlı koştu"],
      answer: 2,
      explanation: "Yemek masası = yemek (tamlayan) + masası (tamlanan)",
      category: "türkçe",
      difficulty: "kolay"
    },
    {
      text: "'Metamorfoz' kelimesinin anlamı nedir?",
      options: ["Dönüşüm", "Büyüme", "Gelişim", "Değişiklik"],
      answer: 0,
      explanation: "Metamorfoz, bir canlının veya nesnenin şekil değiştirmesi anlamındadır.",
      category: "türkçe",
      difficulty: "orta"
    },
    {
      text: "Aşağıdakilerden hangisi mecaz anlamlı bir kullanımdır?",
      options: ["Elma ağacı", "Gönül ağacı", "Çam ağacı", "Meşe ağacı"],
      answer: 1,
      explanation: "Gönül ağacı, mecazi anlamda kalbin derinliklerini ifade eder.",
      category: "türkçe",
      difficulty: "zor"
    },

    // Fen Bilgisi soruları
    {
      text: "Suyun kaynama noktası kaç santigrat derecedir?",
      options: ["90°C", "100°C", "110°C", "120°C"],
      answer: 1,
      explanation: "Su, standart atmosfer basıncında 100°C'de kaynar.",
      category: "fen",
      difficulty: "kolay"
    },
    {
      text: "Fotosentez olayında hangi gaz açığa çıkar?",
      options: ["Karbondioksit", "Oksijen", "Azot", "Hidrojen"],
      answer: 1,
      explanation: "Fotosentez sırasında bitkiler karbondioksit alır, oksijen verir.",
      category: "fen",
      difficulty: "kolay"
    },
    {
      text: "Newton'un birinci hareket yasası aşağıdakilerden hangisidir?",
      options: ["Atalet yasası", "Momentum yasası", "Etki-tepki yasası", "Çekim yasası"],
      answer: 0,
      explanation: "Newton'un birinci yasası atalet yasası olarak bilinir.",
      category: "fen",
      difficulty: "orta"
    },

    // Tarih soruları
    {
      text: "Osmanlı İmparatorluğu hangi yılda kurulmuştur?",
      options: ["1299", "1453", "1071", "1326"],
      answer: 0,
      explanation: "Osmanlı İmparatorluğu 1299 yılında Osman Gazi tarafından kurulmuştur.",
      category: "tarih",
      difficulty: "kolay"
    },
    {
      text: "İstanbul'un fethi hangi padişah döneminde gerçekleşmiştir?",
      options: ["Osman Gazi", "Orhan Gazi", "II. Mehmet", "I. Süleyman"],
      answer: 2,
      explanation: "İstanbul 1453'te Fatih Sultan Mehmet (II. Mehmet) tarafından fethedilmiştir.",
      category: "tarih",
      difficulty: "kolay"
    },
    {
      text: "Türkiye Cumhuriyeti'nin ilk başbakanı kimdir?",
      options: ["Mustafa Kemal Atatürk", "İsmet İnönü", "Fevzi Çakmak", "Kazım Karabekir"],
      answer: 1,
      explanation: "İsmet İnönü, Türkiye Cumhuriyeti'nin ilk başbakanıdır.",
      category: "tarih",
      difficulty: "orta"
    },

    // Coğrafya soruları
    {
      text: "Türkiye'nin en büyük gölü hangisidir?",
      options: ["Tuz Gölü", "Van Gölü", "Sapanca Gölü", "Eğirdir Gölü"],
      answer: 1,
      explanation: "Van Gölü, Türkiye'nin en büyük gölüdür.",
      category: "coğrafya",
      difficulty: "kolay"
    },
    {
      text: "Dünyanın en yüksek dağı hangisidir?",
      options: ["K2", "Everest", "Kangchenjunga", "Lhotse"],
      answer: 1,
      explanation: "Mount Everest, 8.848 metre ile dünyanın en yüksek dağıdır.",
      category: "coğrafya",
      difficulty: "kolay"
    },
    {
      text: "Akdeniz ikliminin özellikleri aşağıdakilerden hangisinde doğru verilmiştir?",
      options: ["Yazları sıcak-kurak, kışları ılık-yağışlı", "Yazları serin-yağışlı, kışları soğuk-kar", "Yıl boyunca sıcak-nemli", "Yıl boyunca soğuk-kurak"],
      answer: 0,
      explanation: "Akdeniz iklimi yazları sıcak ve kurak, kışları ılık ve yağışlı geçer.",
      category: "coğrafya",
      difficulty: "orta"
    },

    // İngilizce soruları
    {
      text: "What is the plural form of 'child'?",
      options: ["childs", "children", "childes", "child"],
      answer: 1,
      explanation: "'Child' kelimesinin çoğulu 'children'dır.",
      category: "ingilizce",
      difficulty: "kolay"
    },
    {
      text: "Which sentence is correct?",
      options: ["I have been to London last year", "I went to London last year", "I have went to London last year", "I was go to London last year"],
      answer: 1,
      explanation: "Geçmiş zamanda belirli bir zaman ifadesi varsa Simple Past kullanılır.",
      category: "ingilizce",
      difficulty: "orta"
    },
    {
      text: "What does 'procrastinate' mean?",
      options: ["To do immediately", "To delay or postpone", "To complete quickly", "To organize"],
      answer: 1,
      explanation: "Procrastinate, bir işi ertelemek veya geciktirmek anlamındadır.",
      category: "ingilizce",
      difficulty: "zor"
    }
  ];

  await Question.deleteMany({});
  await Question.insertMany(categoryQuestions);
  console.log('Kategorili sorular eklendi!');      await Question.insertMany(sampleQuestions);
      console.log('5 örnek soru eklendi');

      // Örnek sınav oluştur
      const questions = await Question.find();
      await Exam.create({
        title: 'Genel Web Geliştirme Sınavı',
        questions: questions.map(q => q._id)
      });
      console.log('Örnek sınav oluşturuldu');
    }

    console.log('Veri yükleme tamamlandı!');
    process.exit(0);
  } catch (error) {
    console.error('Hata:', error);
    process.exit(1);
  }
}

seedData();

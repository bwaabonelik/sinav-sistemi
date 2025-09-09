import { questionBank } from '../data/questionBank';

// Mock API Service - Backend olmadan çalışır
class MockAPIService {
  constructor() {
    this.isDemo = true;
    this.initMockData();
  }

  initMockData() {
    // Demo kullanıcı
    if (!localStorage.getItem('demoUser')) {
      localStorage.setItem('demoUser', JSON.stringify({
        email: 'demo@test.com',
        username: 'Demo Kullanıcı',
        role: 'user'
      }));
    }

    // Demo token
    if (!localStorage.getItem('demoToken')) {
      localStorage.setItem('demoToken', 'demo-jwt-token-12345');
    }

    // Güncel büyük soru bankası - Her seferinde güncelle
    localStorage.removeItem('demoQuestions'); // Eski soruları temizle
    
    const allQuestions = [];
    let idCounter = 1;

    // Her kategoriden soruları al ve ID ekle
    Object.keys(questionBank).forEach(category => {
      questionBank[category].forEach(question => {
        allQuestions.push({
          _id: idCounter.toString(),
          questionText: question.questionText,
          options: question.options,
          correctAnswer: question.correctAnswer,
          category: category,
          difficulty: question.difficulty
        });
        idCounter++;
      });
    });

    localStorage.setItem('demoQuestions', JSON.stringify(allQuestions));
    console.log(`✅ ${allQuestions.length} soru yüklendi!`);
  }

  // Mock API responses
  async login(email, password) {
    await this.delay(500); // Simulate network delay
    
    if (email === 'demo@test.com' && password === 'demo123') {
      const user = JSON.parse(localStorage.getItem('demoUser'));
      const token = localStorage.getItem('demoToken');
      
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      localStorage.setItem('username', user.username);
      
      return {
        data: {
          token,
          user,
          message: 'Giriş başarılı!'
        }
      };
    } else {
      throw new Error('Geçersiz email veya şifre');
    }
  }

  async getQuestionsByCategory(category) {
    await this.delay(300);
    
    const allQuestions = JSON.parse(localStorage.getItem('demoQuestions'));
    const filtered = allQuestions.filter(q => q.category === category);
    
    // Karıştır ve 20 soru al (daha fazla çeşitlilik için)
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    
    return {
      data: {
        questions: shuffled.slice(0, 20)
      }
    };
  }

  async getRandomQuestions(count = 20) {
    await this.delay(300);
    
    const allQuestions = JSON.parse(localStorage.getItem('demoQuestions'));
    const shuffled = allQuestions.sort(() => 0.5 - Math.random());
    
    return {
      data: {
        questions: shuffled.slice(0, count)
      }
    };
  }

  async getCategoryStats() {
    await this.delay(200);
    
    const allQuestions = JSON.parse(localStorage.getItem('demoQuestions'));
    const stats = {};
    
    // Her kategori için soru sayısını hesapla
    Object.keys(questionBank).forEach(category => {
      const categoryQuestions = allQuestions.filter(q => q.category === category);
      stats[category] = { 
        total: categoryQuestions.length, 
        completed: Math.floor(Math.random() * categoryQuestions.length / 2) + 5 
      };
    });
    
    return { data: stats };
  }

  // Simulate network delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

const mockAPIService = new MockAPIService();
export default mockAPIService;

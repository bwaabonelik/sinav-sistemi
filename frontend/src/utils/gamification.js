// Rozet sistemi ve seviyelendirme
export const BADGES = {
  FIRST_EXAM: {
    id: 'first_exam',
    name: 'İlk Adım',
    description: 'İlk sınavını tamamladın!',
    icon: '🎯',
    condition: (stats) => stats.totalExams >= 1
  },
  PERFECTIONIST: {
    id: 'perfectionist',
    name: 'Mükemmeliyetçi',
    description: '100% puan aldın!',
    icon: '🏆',
    condition: (stats) => stats.perfectScores >= 1
  },
  CONSISTENT: {
    id: 'consistent',
    name: 'Kararlı',
    description: '5 sınav üst üste 80+ puan aldın!',
    icon: '🔥',
    condition: (stats) => stats.consistentStreak >= 5
  },
  SPEED_DEMON: {
    id: 'speed_demon',
    name: 'Hız Canavarı',
    description: 'Bir sınavı 5 dakikada bitirdin!',
    icon: '⚡',
    condition: (stats) => stats.fastestTime <= 300
  },
  SCHOLAR: {
    id: 'scholar',
    name: 'Bilgin',
    description: '50 sınav tamamladın!',
    icon: '📚',
    condition: (stats) => stats.totalExams >= 50
  },
  ALL_ROUNDER: {
    id: 'all_rounder',
    name: 'Çok Yönlü',
    description: 'Tüm kategorilerde sınav yaptın!',
    icon: '🌟',
    condition: (stats) => stats.categoriesCompleted >= 6
  },
  HIGH_ACHIEVER: {
    id: 'high_achiever',
    name: 'Yüksek Başarı',
    description: 'Ortalaman 90+ oldu!',
    icon: '🥇',
    condition: (stats) => stats.averageScore >= 90
  },
  MARATHON_RUNNER: {
    id: 'marathon_runner',
    name: 'Maraton Koşucusu',
    description: '100 sınav tamamladın!',
    icon: '🏃‍♂️',
    condition: (stats) => stats.totalExams >= 100
  }
};

export const LEVELS = [
  { level: 1, name: 'Acemi', minXP: 0, color: '#95a5a6', icon: '🌱' },
  { level: 2, name: 'Öğrenci', minXP: 100, color: '#3498db', icon: '📖' },
  { level: 3, name: 'Çalışkan', minXP: 300, color: '#2ecc71', icon: '💪' },
  { level: 4, name: 'Uzman', minXP: 600, color: '#f39c12', icon: '🔧' },
  { level: 5, name: 'Usta', minXP: 1000, color: '#e74c3c', icon: '⭐' },
  { level: 6, name: 'Bilge', minXP: 1500, color: '#9b59b6', icon: '🧠' },
  { level: 7, name: 'Efsane', minXP: 2500, color: '#f1c40f', icon: '👑' },
  { level: 8, name: 'Efendi', minXP: 4000, color: '#e67e22', icon: '🔱' },
  { level: 9, name: 'Büyücü', minXP: 6000, color: '#8e44ad', icon: '🧙‍♂️' },
  { level: 10, name: 'Tanrı', minXP: 10000, color: '#c0392b', icon: '⚡' }
];

// XP hesaplama
export const calculateXP = (score, timeSpent, category) => {
  let baseXP = Math.floor(score / 10); // Her 10% için 1 XP
  
  // Bonus XP'ler
  if (score >= 90) baseXP += 20; // Mükemmel bonus
  if (score >= 80) baseXP += 10; // İyi bonus
  if (timeSpent < 300) baseXP += 15; // Hız bonusu (5 dakikadan az)
  if (timeSpent < 600) baseXP += 5; // Orta hız bonusu (10 dakikadan az)
  
  // Kategori bonusları (bazı kategoriler daha zor)
  const categoryMultipliers = {
    matematik: 1.2,
    fen: 1.1,
    ingilizce: 1.1,
    türkçe: 1.0,
    tarih: 1.0,
    coğrafya: 1.0
  };
  
  return Math.floor(baseXP * (categoryMultipliers[category] || 1.0));
};

// Seviye hesaplama
export const getUserLevel = (totalXP) => {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVELS[i].minXP) {
      return {
        ...LEVELS[i],
        progress: i < LEVELS.length - 1 ? 
          (totalXP - LEVELS[i].minXP) / (LEVELS[i + 1].minXP - LEVELS[i].minXP) * 100 : 100
      };
    }
  }
  return { ...LEVELS[0], progress: 0 };
};

// İstatistikleri hesapla
export const calculateGameStats = (examResults) => {
  const stats = {
    totalExams: examResults.length,
    averageScore: 0,
    perfectScores: 0,
    consistentStreak: 0,
    fastestTime: Infinity,
    categoriesCompleted: new Set(),
    totalXP: 0
  };

  if (examResults.length === 0) return stats;

  // Ortalama hesapla
  stats.averageScore = Math.round(
    examResults.reduce((sum, result) => sum + result.score, 0) / examResults.length
  );

  // Diğer istatistikleri hesapla
  let currentStreak = 0;
  let maxStreak = 0;

  examResults.forEach((result, index) => {
    // Mükemmel puanları say
    if (result.score === 100) stats.perfectScores++;

    // Kategorileri topla
    if (result.category) stats.categoriesCompleted.add(result.category);

    // En hızlı zamanı bul
    if (result.timeSpent && result.timeSpent < stats.fastestTime) {
      stats.fastestTime = result.timeSpent;
    }

    // Süreklilik streaki hesapla (80+ puan)
    if (result.score >= 80) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
    }

    // XP hesapla
    const xp = calculateXP(result.score, result.timeSpent || 600, result.category);
    stats.totalXP += xp;
  });

  stats.consistentStreak = maxStreak;
  stats.categoriesCompleted = stats.categoriesCompleted.size;

  if (stats.fastestTime === Infinity) stats.fastestTime = 0;

  return stats;
};

// Rozetleri kontrol et
export const checkBadges = (stats) => {
  const earnedBadges = [];
  const availableBadges = [];

  Object.values(BADGES).forEach(badge => {
    if (badge.condition(stats)) {
      earnedBadges.push(badge);
    } else {
      availableBadges.push(badge);
    }
  });

  return { earnedBadges, availableBadges };
};

// Leaderboard hesaplama
export const calculateLeaderboard = (allUserStats) => {
  return allUserStats
    .sort((a, b) => b.totalXP - a.totalXP)
    .map((user, index) => ({
      ...user,
      rank: index + 1,
      level: getUserLevel(user.totalXP)
    }));
};

// Günlük hedefler
export const DAILY_GOALS = [
  {
    id: 'daily_exam',
    name: 'Günlük Sınav',
    description: 'Bugün en az 1 sınav yap',
    target: 1,
    xpReward: 50,
    icon: '📅'
  },
  {
    id: 'daily_score',
    name: 'Yüksek Puan',
    description: 'Bugün 80+ puan al',
    target: 80,
    xpReward: 30,
    icon: '🎯'
  },
  {
    id: 'daily_streak',
    name: 'Günlük Streak',
    description: 'Bugün 3 sınav yap',
    target: 3,
    xpReward: 100,
    icon: '🔥'
  }
];

const gamificationUtils = {
  BADGES,
  LEVELS,
  calculateXP,
  getUserLevel,
  calculateGameStats,
  checkBadges,
  calculateLeaderboard,
  DAILY_GOALS
};

export default gamificationUtils;

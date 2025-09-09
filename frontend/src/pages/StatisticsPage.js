import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tab,
  Tabs
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  School,
  Star,
  Assessment,
  Delete,
  Refresh
} from '@mui/icons-material';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function StatisticsPage() {
  const [examResults, setExamResults] = useState([]);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    loadExamResults();
  }, []);

  const loadExamResults = () => {
    const results = JSON.parse(localStorage.getItem('examResults') || '[]');
    setExamResults(results.sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const clearAllResults = () => {
    if (window.confirm('Tüm sınav sonuçlarını silmek istediğinizden emin misiniz?')) {
      localStorage.removeItem('examResults');
      setExamResults([]);
    }
  };

  const deleteResult = (id) => {
    if (window.confirm('Bu sınav sonucunu silmek istediğinizden emin misiniz?')) {
      const updatedResults = examResults.filter(result => result.id !== id);
      localStorage.setItem('examResults', JSON.stringify(updatedResults));
      setExamResults(updatedResults);
    }
  };

  // İstatistikleri hesapla
  const calculateStats = () => {
    if (examResults.length === 0) return null;

    const totalExams = examResults.length;
    const averageScore = Math.round(examResults.reduce((sum, result) => sum + result.score, 0) / totalExams);
    const highestScore = Math.max(...examResults.map(r => r.score));
    const lowestScore = Math.min(...examResults.map(r => r.score));
    
    // Son 5 sınavın trend analizi
    const recentExams = examResults.slice(0, 5);
    const trendDirection = recentExams.length >= 2 ? 
      (recentExams[0].score >= recentExams[1].score ? 'up' : 'down') : 'neutral';

    // Başarı seviyesi dağılımı
    const gradeDistribution = [
      { name: 'Mükemmel (90-100)', value: examResults.filter(r => r.score >= 90).length, color: '#4caf50' },
      { name: 'Çok İyi (80-89)', value: examResults.filter(r => r.score >= 80 && r.score < 90).length, color: '#8bc34a' },
      { name: 'İyi (70-79)', value: examResults.filter(r => r.score >= 70 && r.score < 80).length, color: '#ffeb3b' },
      { name: 'Orta (60-69)', value: examResults.filter(r => r.score >= 60 && r.score < 70).length, color: '#ff9800' },
      { name: 'Geliştirilmeli (0-59)', value: examResults.filter(r => r.score < 60).length, color: '#f44336' }
    ];

    // Son 10 sınavın skor grafiği
    const scoreChart = examResults.slice(0, 10).reverse().map((result, index) => ({
      exam: `Sınav ${index + 1}`,
      score: result.score,
      date: new Date(result.date).toLocaleDateString('tr-TR')
    }));

    return {
      totalExams,
      averageScore,
      highestScore,
      lowestScore,
      trendDirection,
      gradeDistribution: gradeDistribution.filter(item => item.value > 0),
      scoreChart
    };
  };

  const stats = calculateStats();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (!stats) {
    return (
      <Box sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 3
      }}>
        <Card sx={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center',
          p: 4
        }}>
          <School sx={{ fontSize: 80, color: 'rgba(255, 255, 255, 0.5)', mb: 2 }} />
          <Typography variant="h5" sx={{ color: '#fff', mb: 2 }}>
            Henüz Sınav Sonucunuz Yok
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            İstatistikleri görmek için birkaç sınav yapmanız gerekiyor.
          </Typography>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      p: 3
    }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
          📊 Sınav İstatistikleri
        </Typography>
        <Box>
          <IconButton onClick={loadExamResults} sx={{ color: '#fff', mr: 1 }}>
            <Refresh />
          </IconButton>
          <IconButton onClick={clearAllResults} sx={{ color: '#fff' }}>
            <Delete />
          </IconButton>
        </Box>
      </Box>

      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        sx={{
          mb: 3,
          '& .MuiTab-root': { color: 'rgba(255, 255, 255, 0.7)' },
          '& .MuiTab-root.Mui-selected': { color: '#fff' },
          '& .MuiTabs-indicator': { backgroundColor: '#fff' }
        }}
      >
        <Tab label="Genel Bakış" />
        <Tab label="Sınav Geçmişi" />
        <Tab label="Analiz" />
      </Tabs>

      {tabValue === 0 && (
        <Grid container spacing={3}>
          {/* Ana İstatistikler */}
          <Grid item xs={12} md={3}>
            <Card sx={{
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <School sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {stats.totalExams}
                </Typography>
                <Typography variant="body2">Toplam Sınav</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{
              background: 'linear-gradient(45deg, #4caf50 30%, #8bc34a 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Assessment sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {stats.averageScore}%
                </Typography>
                <Typography variant="body2">Ortalama Puan</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{
              background: 'linear-gradient(45deg, #ff9800 30%, #ffb74d 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Star sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {stats.highestScore}%
                </Typography>
                <Typography variant="body2">En Yüksek Puan</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{
              background: stats.trendDirection === 'up' ? 
                'linear-gradient(45deg, #4caf50 30%, #8bc34a 90%)' :
                'linear-gradient(45deg, #f44336 30%, #e57373 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                {stats.trendDirection === 'up' ? 
                  <TrendingUp sx={{ fontSize: 40, mb: 1 }} /> :
                  <TrendingDown sx={{ fontSize: 40, mb: 1 }} />
                }
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {stats.trendDirection === 'up' ? 'Yükseliş' : 'Düşüş'}
                </Typography>
                <Typography variant="body2">Trend</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Başarı Dağılımı */}
          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              height: 400
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Başarı Seviyesi Dağılımı
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={stats.gradeDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) => `${value}`}
                    >
                      {stats.gradeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Skor Grafiği */}
          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              height: 400
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Son Sınavlar Performansı
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.scoreChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="exam" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                    <Bar dataKey="score" fill="#4caf50" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tabValue === 1 && (
        <Card sx={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
              Sınav Geçmişi ({examResults.length} Sınav)
            </Typography>
            <List>
              {examResults.map((result) => (
                <ListItem key={result.id} sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  mb: 1,
                  borderRadius: 2,
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <ListItemIcon>
                    <School sx={{ color: '#fff' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 'bold' }}>
                          {result.examName}
                        </Typography>
                        <Chip
                          label={`${result.score}%`}
                          sx={{
                            background: result.score >= 80 ? '#4caf50' : 
                                      result.score >= 60 ? '#ff9800' : '#f44336',
                            color: 'white',
                            fontWeight: 'bold'
                          }}
                        />
                      </Box>
                    }
                    secondary={
                      <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                        {result.correctAnswers}/{result.totalQuestions} doğru • {' '}
                        {new Date(result.date).toLocaleDateString('tr-TR')} {' '}
                        {new Date(result.date).toLocaleTimeString('tr-TR')}
                      </Typography>
                    }
                  />
                  <IconButton
                    onClick={() => deleteResult(result.id)}
                    sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  >
                    <Delete />
                  </IconButton>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}

      {tabValue === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Performans Analizi
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Typography sx={{ color: '#fff', mb: 1 }}>
                    Genel Başarı Oranı: {stats.averageScore}%
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={stats.averageScore}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: stats.averageScore >= 80 ? '#4caf50' : 
                                        stats.averageScore >= 60 ? '#ff9800' : '#f44336'
                      }
                    }}
                  />
                </Box>
                <Typography sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                  En yüksek puanınız: {stats.highestScore}%<br />
                  En düşük puanınız: {stats.lowestScore}%<br />
                  Gelişim alanı: {stats.highestScore - stats.lowestScore} puan fark
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Başarı Seviyeleri
                </Typography>
                {stats.gradeDistribution.map((grade, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>
                        {grade.name}
                      </Typography>
                      <Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>
                        {grade.value} sınav
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={(grade.value / stats.totalExams) * 100}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: grade.color
                        }
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default StatisticsPage;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, Typography, Button, Box, LinearProgress } from '@mui/material';
import { CheckCircle, Cancel, Home, PlayArrow } from '@mui/icons-material';

function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    // localStorage'dan sonuçları al
    const examResults = JSON.parse(localStorage.getItem('examResults') || '[]');
    const foundResult = examResults.find(r => r.id.toString() === id);
    
    if (foundResult) {
      setResult(foundResult);
    }
  }, [id]);

  const getScoreColor = (score) => {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  const getGradeText = (score) => {
    if (score >= 90) return 'Mükemmel!';
    if (score >= 80) return 'Çok İyi!';
    if (score >= 70) return 'İyi!';
    if (score >= 60) return 'Orta';
    return 'Geliştirilmeli';
  };

  if (!result) {
    return (
      <Box className="result-container">
        <Typography variant="h6">Sonuç bulunamadı</Typography>
        <Button onClick={() => navigate('/dashboard')} startIcon={<Home />}>
          Ana Sayfaya Dön
        </Button>
      </Box>
    );
  }

  return (
    <Box className="result-container" sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 2
    }}>
      <Card sx={{
        maxWidth: 600,
        width: '100%',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: 3
      }}>
        <CardContent sx={{ textAlign: 'center', p: 4 }}>
          <Typography variant="h3" sx={{ 
            color: '#fff', 
            mb: 2,
            fontWeight: 'bold'
          }}>
            Sınav Tamamlandı!
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h1" sx={{ 
              color: getScoreColor(result.score),
              fontWeight: 'bold',
              mb: 1
            }}>
              {result.score}%
            </Typography>
            <Typography variant="h5" sx={{ 
              color: getScoreColor(result.score),
              fontWeight: 'bold'
            }}>
              {getGradeText(result.score)}
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <LinearProgress
              variant="determinate"
              value={result.score}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: getScoreColor(result.score)
                }
              }}
            />
          </Box>

          <Box sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 2,
            mb: 4
          }}>
            <Card sx={{
              background: 'rgba(76, 175, 80, 0.2)',
              border: '1px solid rgba(76, 175, 80, 0.3)'
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <CheckCircle sx={{ color: '#4caf50', fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ color: '#4caf50', fontWeight: 'bold' }}>
                  {result.correctAnswers}
                </Typography>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  Doğru Cevap
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{
              background: 'rgba(244, 67, 54, 0.2)',
              border: '1px solid rgba(244, 67, 54, 0.3)'
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Cancel sx={{ color: '#f44336', fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ color: '#f44336', fontWeight: 'bold' }}>
                  {result.totalQuestions - result.correctAnswers}
                </Typography>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  Yanlış Cevap
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
            {result.examName}
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 4 }}>
            {new Date(result.date).toLocaleDateString('tr-TR')} - {new Date(result.date).toLocaleTimeString('tr-TR')}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              onClick={() => navigate('/dashboard')}
              startIcon={<Home />}
              sx={{
                background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                color: 'white',
                px: 3,
                py: 1.5
              }}
            >
              Ana Sayfa
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/dashboard')}
              startIcon={<PlayArrow />}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.5)',
                color: '#fff',
                px: 3,
                py: 1.5,
                '&:hover': {
                  borderColor: '#fff',
                  background: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              Yeni Sınav
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ResultPage;

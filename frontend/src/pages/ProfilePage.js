import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Tab,
  Tabs,
  Avatar,
  Tooltip,
  Button
} from '@mui/material';
import {
  EmojiEvents,
  Star,
  TrendingUp,
  CheckCircle,
  Lock,
  PlayArrow
} from '@mui/icons-material';
import { 
  calculateGameStats, 
  getUserLevel, 
  checkBadges, 
  DAILY_GOALS 
} from '../utils/gamification';

function ProfilePage() {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [gameStats, setGameStats] = useState(null);
  const [userLevel, setUserLevel] = useState(null);
  const [badges, setBadges] = useState({ earnedBadges: [], availableBadges: [] });
  const [dailyProgress, setDailyProgress] = useState({});

  const checkDailyGoals = (examResults) => {
    const today = new Date().toDateString();
    const todayExams = examResults.filter(result => 
      new Date(result.date).toDateString() === today
    );

    const progress = {};
    
    DAILY_GOALS.forEach(goal => {
      switch (goal.id) {
        case 'daily_exam':
          progress[goal.id] = {
            ...goal,
            current: todayExams.length,
            completed: todayExams.length >= goal.target
          };
          break;
        case 'daily_score':
          const highScores = todayExams.filter(exam => exam.score >= goal.target);
          progress[goal.id] = {
            ...goal,
            current: highScores.length,
            completed: highScores.length > 0
          };
          break;
        case 'daily_streak':
          progress[goal.id] = {
            ...goal,
            current: todayExams.length,
            completed: todayExams.length >= goal.target
          };
          break;
        default:
          break;
      }
    });

    setDailyProgress(progress);
  };

  const loadUserProgress = React.useCallback(() => {
    // localStorage'dan sınav sonuçlarını al
    const examResults = JSON.parse(localStorage.getItem('examResults') || '[]');
    
    // Oyun istatistiklerini hesapla
    const stats = calculateGameStats(examResults);
    setGameStats(stats);

    // Kullanıcı seviyesini hesapla
    const level = getUserLevel(stats.totalXP);
    setUserLevel(level);

    // Rozetleri kontrol et
    const badgeData = checkBadges(stats);
    setBadges(badgeData);

    // Günlük hedefleri kontrol et
    checkDailyGoals(examResults);
  }, []);

  useEffect(() => {
    loadUserProgress();
  }, [loadUserProgress]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (!gameStats || !userLevel) {
    return (
      <Box sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Typography variant="h6" sx={{ color: '#fff' }}>
          Profil yükleniyor...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      p: 3
    }}>
      {/* Profil Header */}
      <Card sx={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        mb: 3
      }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Avatar sx={{
              width: 80,
              height: 80,
              background: userLevel.color,
              fontSize: '2rem'
            }}>
              {userLevel.icon}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                {localStorage.getItem('username') || 'Kullanıcı'}
              </Typography>
              <Typography variant="h6" sx={{ color: userLevel.color, mb: 1 }}>
                Seviye {userLevel.level}: {userLevel.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                <Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>
                  {gameStats.totalXP} XP
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={userLevel.progress}
                  sx={{
                    flex: 1,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: userLevel.color
                    }
                  }}
                />
                <Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>
                  {userLevel.level < 10 ? 
                    `${Math.ceil(userLevel.progress)}% → Seviye ${userLevel.level + 1}` : 
                    'Max Seviye!'
                  }
                </Typography>
              </Box>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ color: '#fff', fontWeight: 'bold' }}>
                {badges.earnedBadges.length}
              </Typography>
              <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Rozet
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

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
        <Tab label="Rozetler" />
        <Tab label="Günlük Hedefler" />
        <Tab label="İstatistikler" />
      </Tabs>

      {/* Genel Bakış */}
      {tabValue === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{
              background: 'linear-gradient(45deg, #4CAF50 30%, #45a049 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <EmojiEvents sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {gameStats.totalExams}
                </Typography>
                <Typography variant="body2">Toplam Sınav</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{
              background: 'linear-gradient(45deg, #FF9800 30%, #FFB74D 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Star sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {gameStats.averageScore}%
                </Typography>
                <Typography variant="body2">Ortalama Puan</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              color: 'white'
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {gameStats.consistentStreak}
                </Typography>
                <Typography variant="body2">En Uzun Seri</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Son Rozetler */}
          <Grid item xs={12}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Son Kazanılan Rozetler
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  {badges.earnedBadges.slice(-6).map((badge, index) => (
                    <Tooltip key={index} title={badge.description}>
                      <Chip
                        avatar={<Avatar>{badge.icon}</Avatar>}
                        label={badge.name}
                        sx={{
                          background: 'rgba(255, 255, 255, 0.2)',
                          color: '#fff',
                          '& .MuiAvatar-root': {
                            background: 'transparent'
                          }
                        }}
                      />
                    </Tooltip>
                  ))}
                  {badges.earnedBadges.length === 0 && (
                    <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      Henüz rozet kazanmadınız. Sınavlara katılarak rozet kazanabilirsiniz!
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Rozetler */}
      {tabValue === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Kazanılan Rozetler ({badges.earnedBadges.length})
                </Typography>
                <Grid container spacing={2}>
                  {badges.earnedBadges.map((badge, index) => (
                    <Grid item xs={6} sm={4} key={index}>
                      <Box sx={{
                        textAlign: 'center',
                        p: 2,
                        background: 'rgba(76, 175, 80, 0.2)',
                        borderRadius: 2,
                        border: '1px solid rgba(76, 175, 80, 0.3)'
                      }}>
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          {badge.icon}
                        </Typography>
                        <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 'bold' }}>
                          {badge.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                          {badge.description}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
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
                  Kazanılabilir Rozetler ({badges.availableBadges.length})
                </Typography>
                <Grid container spacing={2}>
                  {badges.availableBadges.map((badge, index) => (
                    <Grid item xs={6} sm={4} key={index}>
                      <Box sx={{
                        textAlign: 'center',
                        p: 2,
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 2,
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        opacity: 0.6
                      }}>
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          {badge.icon}
                        </Typography>
                        <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 'bold' }}>
                          {badge.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                          {badge.description}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Günlük Hedefler */}
      {tabValue === 2 && (
        <Card sx={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3 }}>
              Günlük Hedefler
            </Typography>
            <List>
              {Object.values(dailyProgress).map((goal, index) => (
                <ListItem key={index} sx={{
                  background: goal.completed ? 
                    'rgba(76, 175, 80, 0.2)' : 
                    'rgba(255, 255, 255, 0.05)',
                  mb: 2,
                  borderRadius: 2,
                  border: goal.completed ? 
                    '1px solid rgba(76, 175, 80, 0.3)' : 
                    '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <ListItemIcon>
                    {goal.completed ? 
                      <CheckCircle sx={{ color: '#4caf50' }} /> :
                      <Lock sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    }
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography sx={{ fontSize: '1.5rem' }}>{goal.icon}</Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 'bold' }}>
                          {goal.name}
                        </Typography>
                        <Chip
                          label={`+${goal.xpReward} XP`}
                          size="small"
                          sx={{
                            background: goal.completed ? '#4caf50' : '#666',
                            color: 'white'
                          }}
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                          {goal.description}
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min((goal.current / goal.target) * 100, 100)}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: goal.completed ? '#4caf50' : '#ff9800'
                            }
                          }}
                        />
                        <Typography sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.8rem', mt: 0.5 }}>
                          {goal.current}/{goal.target}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
            
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Button
                variant="contained"
                onClick={() => navigate('/dashboard')}
                startIcon={<PlayArrow />}
                sx={{
                  background: 'linear-gradient(45deg, #4CAF50 30%, #45a049 90%)',
                  color: 'white',
                  px: 4,
                  py: 1.5
                }}
              >
                Sınava Başla
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* İstatistikler */}
      {tabValue === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Detaylı İstatistikler
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText
                      primary={<Typography sx={{ color: '#fff' }}>Toplam XP</Typography>}
                      secondary={<Typography sx={{ color: '#4caf50', fontWeight: 'bold' }}>{gameStats.totalXP}</Typography>}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary={<Typography sx={{ color: '#fff' }}>Mükemmel Puanlar</Typography>}
                      secondary={<Typography sx={{ color: '#4caf50', fontWeight: 'bold' }}>{gameStats.perfectScores}</Typography>}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary={<Typography sx={{ color: '#fff' }}>Tamamlanan Kategoriler</Typography>}
                      secondary={<Typography sx={{ color: '#4caf50', fontWeight: 'bold' }}>{gameStats.categoriesCompleted}/6</Typography>}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary={<Typography sx={{ color: '#fff' }}>En Hızlı Tamamlama</Typography>}
                      secondary={
                        <Typography sx={{ color: '#4caf50', fontWeight: 'bold' }}>
                          {gameStats.fastestTime > 0 ? 
                            `${Math.floor(gameStats.fastestTime / 60)}:${(gameStats.fastestTime % 60).toString().padStart(2, '0')}` : 
                            'Henüz yok'
                          }
                        </Typography>
                      }
                    />
                  </ListItem>
                </List>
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
                  Seviye İlerlemesi
                </Typography>
                <Box sx={{ textAlign: 'center', p: 3 }}>
                  <Avatar sx={{
                    width: 100,
                    height: 100,
                    background: userLevel.color,
                    fontSize: '3rem',
                    mx: 'auto',
                    mb: 2
                  }}>
                    {userLevel.icon}
                  </Avatar>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold', mb: 1 }}>
                    Seviye {userLevel.level}
                  </Typography>
                  <Typography variant="h6" sx={{ color: userLevel.color, mb: 2 }}>
                    {userLevel.name}
                  </Typography>
                  {userLevel.level < 10 && (
                    <Box>
                      <LinearProgress
                        variant="determinate"
                        value={userLevel.progress}
                        sx={{
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: userLevel.color
                          }
                        }}
                      />
                      <Typography sx={{ color: '#fff', mt: 1 }}>
                        {Math.ceil(userLevel.progress)}% → Seviye {userLevel.level + 1}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default ProfilePage;

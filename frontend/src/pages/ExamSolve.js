import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { calculateXP } from '../utils/gamification';

function ExamSolve() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 dakika = 1800 saniye
  const [timerActive, setTimerActive] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const handleSubmit = useCallback(async () => {
    setTimerActive(false);
    
    // Geçen zamanı hesapla
    const timeSpent = startTime ? Math.floor((Date.now() - startTime) / 1000) : 600;
    
    if (id === 'quick') {
      // Hızlı sınav sonuçlarını hesapla
      let correctCount = 0;
      exam.questions.forEach((question, index) => {
        if (answers[index] === question.correctAnswer) {
          correctCount++;
        }
      });
      
      const score = Math.round((correctCount / exam.questions.length) * 100);
      
      // XP hesapla
      const earnedXP = calculateXP(score, timeSpent, exam.category || 'genel');
      
      // Sonuçları localStorage'da sakla
      const result = {
        id: Date.now(),
        examName: exam.title,
        category: exam.category || 'genel',
        score,
        correctAnswers: correctCount,
        totalQuestions: exam.questions.length,
        timeSpent,
        earnedXP,
        date: new Date().toISOString()
      };
      
      const existingResults = JSON.parse(localStorage.getItem('examResults') || '[]');
      existingResults.push(result);
      localStorage.setItem('examResults', JSON.stringify(existingResults));
      
      // Hızlı sınav verisini temizle
      localStorage.removeItem('quickExam');
      
      // Sonuç sayfasına yönlendir
      navigate(`/result/${result.id}`);
      return;
    }

    // Normal sınav sonucu
    const correctAnswers = exam.questions.reduce((acc, question, index) => {
      return answers[index] === question.correctAnswer ? acc + 1 : acc;
    }, 0);
    
    const score = Math.round((correctAnswers / exam.questions.length) * 100);
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`http://localhost:3001/api/exams/${id}/result`, {
        answers,
        score,
        correctAnswers,
        timeSpent,
        earnedXP: calculateXP(score, timeSpent, 'genel')
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      navigate(`/result/${res.data._id}`);
    } catch (err) {
      alert('Sınav sonucu kaydedilemedi');
    }
  }, [id, exam, answers, navigate, startTime]);

  useEffect(() => {
    const fetchExam = async () => {
      try {
        // Hızlı sınav kontrolü
        if (id === 'quick') {
          const quickExam = localStorage.getItem('quickExam');
          if (quickExam) {
            const parsedExam = JSON.parse(quickExam);
            setExam(parsedExam);
            setAnswers(Array(parsedExam.questions.length).fill(null));
            setTimerActive(true);
            setStartTime(Date.now());
            // Hızlı sınav için süreyi 10 dakika yap
            setTimeLeft(600); // 10 dakika = 600 saniye
            return;
          } else {
            setExam(null);
            return;
          }
        }

        // Normal sınav
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:3001/api/exams/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExam(res.data);
        setAnswers(Array(res.data.questions.length).fill(null));
        setTimerActive(true);
        setStartTime(Date.now());
      } catch (err) {
        setExam(null);
      }
    };
    fetchExam();
  }, [id]);

  useEffect(() => {
    let timer;
    if (timerActive && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, timerActive, handleSubmit]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionIndex, selectedOption) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = selectedOption;
    setAnswers(newAnswers);
  };

  if (!exam) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h2>Sınav bulunamadı</h2>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Ana Sayfaya Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid #e0e0e0'
        }}>
          <h1 style={{ color: '#2d3436', margin: 0 }}>{exam.title}</h1>
          <div style={{
            background: timeLeft <= 300 ? '#f44336' : '#4CAF50',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>
            ⏰ {formatTime(timeLeft)}
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          {exam.questions.map((question, index) => (
            <div key={index} style={{
              background: '#f8f9fa',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '20px',
              border: '1px solid #e9ecef'
            }}>
              <h3 style={{ 
                color: '#2d3436', 
                marginBottom: '15px',
                fontSize: '1.1rem'
              }}>
                {index + 1}. {question.questionText}
              </h3>
              <div style={{ paddingLeft: '10px' }}>
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex} style={{
                    display: 'block',
                    marginBottom: '10px',
                    cursor: 'pointer',
                    padding: '10px',
                    borderRadius: '5px',
                    background: answers[index] === optionIndex ? '#e3f2fd' : 'white',
                    border: answers[index] === optionIndex ? '2px solid #2196F3' : '1px solid #ddd',
                    transition: 'all 0.2s'
                  }}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={optionIndex}
                      checked={answers[index] === optionIndex}
                      onChange={() => handleAnswerChange(index, optionIndex)}
                      style={{ marginRight: '10px' }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleSubmit}
            style={{
              background: 'linear-gradient(45deg, #4CAF50, #45a049)',
              color: 'white',
              border: 'none',
              padding: '15px 40px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: '10px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Sınavı Bitir
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExamSolve;

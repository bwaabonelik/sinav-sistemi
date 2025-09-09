import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminExams() {
  const [exams, setExams] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ title: '', questionIds: [] });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const [qRes, eRes] = await Promise.all([
          axios.get('http://localhost:3001/api/questions', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:3001/api/exams', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setQuestions(qRes.data);
        setExams(eRes.data);
      } catch (err) {
        setError('Veriler yüklenemedi');
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'title') setForm(f => ({ ...f, title: value }));
    if (name.startsWith('q_')) {
      const qid = value;
      setForm(f => ({
        ...f,
        questionIds: checked ? [...f.questionIds, qid] : f.questionIds.filter(id => id !== qid)
      }));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const payload = { ...form };
      const res = await axios.post('http://localhost:3001/api/exams', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(exs => [...exs, res.data]);
      setForm({ title: '', questionIds: [] });
    } catch (err) {
      alert('Sınav eklenemedi');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Sınav silinsin mi?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3001/api/exams/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExams(exs => exs.filter(e => e._id !== id));
    } catch (err) {
      alert('Silme işlemi başarısız');
    }
  };

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginBottom: 32 }}>
      <h3>Sınavlar</h3>
      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Sınav başlığı" required style={{ width: 200, marginRight: 8 }} />
        <span>Sorular:</span>
        {questions.map(q => (
          <label key={q._id} style={{ marginLeft: 8 }}>
            <input
              type="checkbox"
              name={`q_${q._id}`}
              value={q._id}
              checked={form.questionIds.includes(q._id)}
              onChange={handleChange}
            /> {q.text.slice(0, 20)}...
          </label>
        ))}
        <button type="submit" style={{ marginLeft: 8 }}>Ekle</button>
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Başlık</th>
            <th>Soru Sayısı</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {exams.map(e => (
            <tr key={e._id}>
              <td>{e.title}</td>
              <td>{e.questions.length}</td>
              <td><button onClick={() => handleDelete(e._id)}>Sil</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminExams;

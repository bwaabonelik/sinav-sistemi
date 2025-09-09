import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ text: '', options: ['', '', '', ''], answer: 0, explanation: '', tags: '' });

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3001/api/questions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setQuestions(res.data);
      } catch (err) {
        setError('Sorular yüklenemedi');
      }
      setLoading(false);
    };
    fetchQuestions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('option')) {
      const idx = parseInt(name.replace('option', ''));
      setForm(f => ({ ...f, options: f.options.map((o, i) => i === idx ? value : o) }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const payload = { ...form, options: form.options, answer: Number(form.answer), tags: form.tags.split(',').map(t => t.trim()) };
      const res = await axios.post('http://localhost:3001/api/questions', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuestions(qs => [...qs, res.data]);
      setForm({ text: '', options: ['', '', '', ''], answer: 0, explanation: '', tags: '' });
    } catch (err) {
      alert('Soru eklenemedi');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Soru silinsin mi?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3001/api/questions/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuestions(qs => qs.filter(q => q._id !== id));
    } catch (err) {
      alert('Silme işlemi başarısız');
    }
  };

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginBottom: 32 }}>
      <h3>Sorular</h3>
      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <input name="text" value={form.text} onChange={handleChange} placeholder="Soru metni" required style={{ width: 300, marginRight: 8 }} />
        {form.options.map((opt, i) => (
          <input key={i} name={`option${i}`} value={opt} onChange={handleChange} placeholder={`Seçenek ${i+1}`} required style={{ width: 120, marginRight: 4 }} />
        ))}
        <input name="answer" type="number" min="0" max="3" value={form.answer} onChange={handleChange} placeholder="Doğru (0-3)" required style={{ width: 60, marginRight: 4 }} />
        <input name="explanation" value={form.explanation} onChange={handleChange} placeholder="Açıklama" style={{ width: 180, marginRight: 4 }} />
        <input name="tags" value={form.tags} onChange={handleChange} placeholder="Etiketler (virgüllü)" style={{ width: 140, marginRight: 4 }} />
        <button type="submit">Ekle</button>
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Soru</th>
            <th>Seçenekler</th>
            <th>Doğru</th>
            <th>Etiketler</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(q => (
            <tr key={q._id}>
              <td>{q.text}</td>
              <td>{q.options.join(', ')}</td>
              <td>{q.options[q.answer]}</td>
              <td>{(q.tags || []).join(', ')}</td>
              <td><button onClick={() => handleDelete(q._id)}>Sil</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminQuestions;

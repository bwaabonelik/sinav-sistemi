import React, { useState } from 'react';

function PaymentPage() {
  const [paid, setPaid] = useState(localStorage.getItem('isPaid') === 'true');
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setPaid(true);
      localStorage.setItem('isPaid', 'true');
      setLoading(false);
      alert('Ödeme başarılı! Artık tüm sınavlara erişebilirsiniz.');
    }, 1500);
  };

  if (paid) {
    return <div style={{ padding: 32, color: 'green' }}>Ödeme yapılmış. Tüm sınavlara erişiminiz açık.</div>;
  }

  return (
    <div style={{ padding: 32 }}>
      <h2>Ödeme</h2>
      <p>Sistemi kullanmaya devam etmek için ödeme yapmalısınız.</p>
      <button onClick={handlePayment} disabled={loading}>
        {loading ? 'İşleniyor...' : 'Ödeme Yap (Demo)'}
      </button>
    </div>
  );
}

export default PaymentPage;

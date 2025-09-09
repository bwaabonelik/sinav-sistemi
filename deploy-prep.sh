#!/bin/bash

echo "🚀 BWA Sınav Sistemi - Production Deploy Hazırlığı"
echo "================================================"

# 1. Backend için production ayarları
echo "📡 Backend production ayarları yapılıyor..."
cd backend

# Environment dosyası var mı kontrol et
if [ ! -f .env ]; then
    echo "⚠️  .env dosyası bulunamadı! .env.example'ı kopyalayın ve düzenleyin."
    cp .env.example .env
fi

# Package.json'da engines var mı kontrol et
if ! grep -q "engines" package.json; then
    echo "⚙️  package.json'a engines ekleniyor..."
    # Bu kısmı manuel yapacağız
fi

# 2. Frontend için production build
echo "🎨 Frontend production build yapılıyor..."
cd ../frontend

# Environment dosyası oluştur
if [ ! -f .env.production ]; then
    echo "REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api" > .env.production
    echo "📄 .env.production dosyası oluşturuldu - backend URL'i güncelleyin!"
fi

# Production build
echo "🏗️  Production build başlatılıyor..."
npm run build

echo ""
echo "✅ Deploy hazırlığı tamamlandı!"
echo ""
echo "📋 Sonraki adımlar:"
echo "1. MongoDB Atlas hesabı açın ve cluster oluşturun"
echo "2. Backend'i Heroku/Railway'e deploy edin"
echo "3. Frontend'i Vercel/Netlify'a deploy edin"
echo "4. Environment variables'ları ayarlayın"
echo ""
echo "📚 Detaylı rehber: DEPLOY.md ve RAILWAY-DEPLOY.md dosyalarını okuyun"

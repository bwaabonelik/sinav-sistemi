#!/bin/bash

echo "🚀 BWA Sınav Otomasyon Sistemi Başlatılıyor..."

# MongoDB kontrolü
if ! brew services list | grep mongodb-community | grep started > /dev/null; then
    echo "📦 MongoDB başlatılıyor..."
    brew services start mongodb-community
    sleep 3
fi

# Port kontrolü ve temizlik
echo "🔍 Port kontrolü yapılıyor..."
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
lsof -ti :3001 | xargs kill -9 2>/dev/null || true

# Backend başlatma
echo "⚙️ Backend başlatılıyor (Port 3001)..."
cd backend
PORT=3001 npm run dev &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Backend'in başlamasını bekle
sleep 5

# Frontend başlatma  
echo "🎨 Frontend başlatılıyor (Port 3000)..."
cd ../frontend
npm start &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

echo ""
echo "✅ Sistem başarıyla başlatıldı!"
echo "📊 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:3001"
echo ""
echo "🛑 Sistemi durdurmak için Ctrl+C tuşlayın"

# PID'leri dosyaya kaydet
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Ctrl+C sinyalini yakala
trap "echo '🛑 Sistem durduruluyor...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; rm -f .backend.pid .frontend.pid; exit" INT

# Süreçlerin çalışmasını bekle
wait

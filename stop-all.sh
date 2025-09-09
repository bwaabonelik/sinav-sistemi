#!/bin/bash

echo "🛑 BWA Sınav Sistemi durduruluyor..."

# PID dosyalarından process ID'leri oku ve durdur
if [ -f .backend.pid ]; then
    BACKEND_PID=$(cat .backend.pid)
    kill $BACKEND_PID 2>/dev/null && echo "⚙️ Backend durduruldu"
    rm -f .backend.pid
fi

if [ -f .frontend.pid ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    kill $FRONTEND_PID 2>/dev/null && echo "🎨 Frontend durduruldu"
    rm -f .frontend.pid
fi

# Port'larda kalan process'leri temizle
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
lsof -ti :3001 | xargs kill -9 2>/dev/null || true

# Node process'lerini temizle
killall node 2>/dev/null || true

echo "✅ Sistem tamamen durduruldu!"

#!/bin/bash
cd /Users/bwa/Desktop/bwa_sistem/sınav-otomasyon-bwa/backend
echo "🚀 Backend başlatılıyor..."
echo "📂 Dizin: $(pwd)"
echo "🔧 Node.js versiyon: $(node --version)"
echo "📦 NPM versiyon: $(npm --version)"
echo ""
PORT=3001 npm run dev

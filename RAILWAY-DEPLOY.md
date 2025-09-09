# 🚀 Railway ile Kolay Deploy

Railway.app en kolay deploy yöntemidir. Hem frontend hem backend için.

## 1. Railway Hesabı Açın
- https://railway.app adresine gidin
- GitHub ile giriş yapın

## 2. Backend Deploy
```bash
# Railway CLI kurun
npm install -g @railway/cli

# Backend klasöründe
cd backend
railway login
railway init
railway up
```

## 3. Frontend Deploy
```bash
# Frontend klasöründe
cd ../frontend
railway init
railway up
```

## 4. Database (MongoDB Atlas - Free)
- https://cloud.mongodb.com
- Free cluster oluşturun
- Connection string'i kopyalayın
- Railway'de environment variable olarak ekleyin

## Environment Variables (Railway Dashboard'da):
### Backend:
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: güçlü bir şifre
- `FRONTEND_URL`: frontend URL'iniz

### Frontend:
- `REACT_APP_API_URL`: backend URL'iniz

## 🎉 Alternatif: Netlify + Render

### Netlify (Frontend):
1. Netlify.com'a gidin
2. GitHub repo'yu bağlayın
3. Build command: `npm run build`
4. Publish directory: `build`

### Render (Backend):
1. Render.com'a gidin
2. Web Service oluşturun
3. GitHub repo'yu bağlayın
4. Environment variables ekleyin

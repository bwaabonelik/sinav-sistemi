# Vercel Deploy Rehberi

## Frontend Deploy (Vercel)

1. **Vercel hesabı açın**: https://vercel.com
2. **GitHub'a push edin** (eğer henüz yapmadıysanız)
3. **Vercel'de "New Project"** tıklayın
4. **GitHub repo'yu seçin** (frontend klasörünü)
5. **Deploy** butonuna tıklayın

### Vercel Konfigürasyonu
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install --force`

### Environment Variables (Vercel'de ekleyin):
```
REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api
```

## Backend Deploy (Heroku)

1. **Heroku hesabı açın**: https://heroku.com
2. **Heroku CLI kurun**
3. **MongoDB Atlas hesabı açın**: https://cloud.mongodb.com

### Heroku Deploy Komutları:
```bash
cd backend
heroku login
heroku create your-app-name-backend
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a your-app-name-backend
git push heroku main
```

### Heroku Environment Variables:
```bash
heroku config:set MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/sinav-db"
heroku config:set JWT_SECRET="your-secret-key"
heroku config:set PORT=3001
```

## MongoDB Atlas Setup

1. **Cluster oluşturun** (Free tier)
2. **Database user ekleyin**
3. **Network Access** ayarlayın (0.0.0.0/0 - her yerden erişim)
4. **Connection string** alın

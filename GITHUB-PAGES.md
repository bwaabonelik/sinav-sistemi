# 🚀 GitHub Pages Deploy Rehberi

## 1️⃣ GitHub Repository Oluştur

1. **GitHub.com**'a git
2. **"New Repository"** tıkla
3. **Repository adı:** `sinav-otomasyon-bwa`
4. **Public** seç (GitHub Pages için)
5. **"Create repository"** tıkla

## 2️⃣ Remote Repository Bağla

```bash
# Bu komutu çalıştır:
git remote add origin https://github.com/KULLANICI_ADIN/sinav-otomasyon-bwa.git
git branch -M main
git push -u origin main
```

## 3️⃣ GitHub Pages Aktif Et

1. **Repository → Settings**
2. **Pages** (sol menüde)
3. **Source:** Deploy from a branch
4. **Branch:** main
5. **Folder:** /frontend/build
6. **Save** tıkla

## 4️⃣ Build Script Ekle

```bash
# Package.json'a deploy script ekle:
cd frontend
npm run build
```

## 5️⃣ Otomatik Deploy için GitHub Actions

`.github/workflows/deploy.yml` dosyası oluşturduk.
Her push'da otomatik build + deploy olacak!

---

## 🎯 Demo Link

GitHub Pages URL'in şu şekilde olacak:
`https://KULLANICI_ADIN.github.io/sinav-otomasyon-bwa/`

---

## 📝 Notlar

- **Domain:** Özel domain bağlanabilir
- **SSL:** Otomatik HTTPS
- **CDN:** GitHub'ın global CDN'i
- **Ücretsiz:** Sınırsız hosting

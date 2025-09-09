# Sınav Otomasyon Sistemi - Backend API

## API Endpointleri

### Auth
- POST `/api/auth/register` — Kayıt ol
- POST `/api/auth/login` — Giriş yap
- GET `/api/auth/me` — Kullanıcı bilgisi (token gerekli)
- GET `/api/auth/users` — Tüm kullanıcılar (admin)
- DELETE `/api/auth/users/:id` — Kullanıcı sil (admin)

### Sorular
- POST `/api/questions` — Soru ekle (admin)
- GET `/api/questions` — Tüm soruları getir (admin)
- DELETE `/api/questions/:id` — Soru sil (admin)

### Sınavlar
- POST `/api/exams` — Sınav oluştur (admin)
- GET `/api/exams` — Tüm sınavlar (admin)
- DELETE `/api/exams/:id` — Sınav sil (admin)
- GET `/api/exams/:id` — Sınavı çözmek için getir (kullanıcı)

## Notlar
- Tüm korumalı endpointlerde `Authorization: Bearer <token>` header'ı gereklidir.
- Admin işlemleri için admin rolüne sahip kullanıcı ile giriş yapılmalıdır.

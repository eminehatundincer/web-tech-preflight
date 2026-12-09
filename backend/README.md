# Kampüs Etkinlikleri API

Node + Express ile yazılmış REST API. Veri MongoDB'de (Mongoose ile) tutulur; sunucu yeniden başlayınca POST ile eklenenler kaybolmaz.

## Çalıştırma

```bash
cd backend
npm install
npm run seed
npm run dev
```

`npm run seed` önce etkinlikleri ve kullanıcıları siler, sonra bir seed kullanıcısı oluşturup 6 örnek etkinliği onun adına ekler. Bu yüzden kaç kez çalışırsa çalışsın 6 kayıt kalır. Sunucu önce veritabanına bağlanır, sonra `http://localhost:3000` adresinde açılır. `npm start` ile izleme modu olmadan çalıştırılabilir.

## Ortam değişkenleri

`.env.example` dosyasını `.env` adıyla kopyala ve kendi değerlerini yaz. `.env` git'e girmez.

| Değişken | Açıklama | Örnek |
|---|---|---|
| `PORT` | Sunucunun dinlediği port | `3000` |
| `MONGODB_URI` | MongoDB Atlas bağlantı adresi (Atlas › Connect › Drivers; sonuna veritabanı adı `/kampus`) | `mongodb+srv://<kullanici>:<sifre>@<cluster>.mongodb.net/kampus` |
| `JWT_SECRET` | Token'ları imzalayan gizli anahtar; uzun ve rastgele olmalı, yoksa sunucu açılmaz | `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` ile üret |
| `JWT_EXPIRES_IN` | Token'ın geçerlilik süresi | `1h` |
| `CORS_ORIGIN` | İsteklerine izin verilen tek frontend adresi; sonunda `/` olmaz, yoksa sunucu açılmaz | `http://localhost:5173` |

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | /health | Sunucu ayakta mı | 200 | — | Çalışıyor |
| GET | /events | Listeyi getir | 200 | — | Çalışıyor |
| GET | /events?search=&category= | Başlıkta ara, kategoriye göre filtrele | 200 | — | Çalışıyor |
| GET | /events/upcoming | Bugün ve sonrası, tarihe göre sıralı | 200 | — | Çalışıyor |
| GET | /events/:id | Tek etkinlik (`:id` = MongoDB `_id`) | 200 | 404 | Çalışıyor |
| POST | /events | Yeni etkinlik (token gerekir, `owner` token'dan gelir) | 201 | 400, 401 | Çalışıyor |
| PATCH | /events/:id | Sadece gönderilen alanları güncelle (sadece sahibi) | 200 · güncel kayıt | 400, 401, 403, 404 | Çalışıyor |
| DELETE | /events/:id | Sil (sadece sahibi) | 204 · gövde yok | 401, 403, 404 | Çalışıyor |
| POST | /auth/register | Kayıt: `{ name, email, password }` → `{ _id, name, email }` | 201 | 400, 409 | Çalışıyor |
| POST | /auth/login | Giriş: `{ email, password }` → `{ token, user }` | 200 | 401 | Çalışıyor |
| GET | /auth/me | Token sahibini döndürür | 200 | 401 | Çalışıyor |

Tarih her yerde `GG-AA-YYYY` biçimindedir: `"15-10-2026"`. Geçersiz ya da olmayan id her yerde 404 döner.

Token gereken isteklerde başlık: `Authorization: Bearer <token>`. GET istekleri token istemez. Parola veritabanında bcrypt hash olarak durur; hiçbir yanıtta `passwordHash` yoktur.

**Status code'lar:** 200 tamam · 201 oluşturuldu · 204 içerik yok · 400 eksik/yanlış veri · 401 token yok/geçersiz · 403 sahibi değilsin · 404 bulunamadı · 409 e-posta kayıtlı · 500 sunucu hatası

Bütün hatalar aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```

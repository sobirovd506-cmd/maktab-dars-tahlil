# Maktab Dars Tahlil Tizimi

Maktablar uchun dars tahlil, eslatma va feedback tizimi (Next.js).

## Havolalar

| | Link |
|---|---|
| **Sayt (onlayn)** | https://maktab-ochre.vercel.app |
| **GitHub** | https://github.com/sobirovd506-cmd/maktab-dars-tahlil |

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda: [http://localhost:3000](http://localhost:3000)

## Rollar va demo loginlar

| Rol | Email | Parol |
|-----|-------|-------|
| Super Admin | `superadmin@maktab.uz` | `superadmin123` |
| Maktab Admin | `admin@maktab15.uz` | `admin123` |
| O'qituvchi | `dilnoza@maktab15.uz` | `teacher123` |

## Funksiyalar

### Super Admin
- Login / Register
- Maktablar jadvali (nom, manzil, admin, sinf/o'qituvchi soni, status)
- Maktab boshqaruv paneli (Active / Blocked switch)
- Yangi maktab qo'shish (admin profili avtomatik yaratiladi)

### Maktab Admin
- Navbar: maktab nomi, til (UZ/RU/EN), profil
- O'qituvchilar jadvali (hover animatsiya bilan Edit/Delete)
- O'qituvchi va sinf qo'shish (validatsiya, dropdown)
- Eslatma yuborish (modal: sinf, o'qituvchi, fan, vaqt)
- Eslatmalar: bajarilgan (yashil) / bajarilmagan (qizil)

### O'qituvchi
- Mobilga mos soddalashtirilgan interfeys
- Hamkasblar feedbacklari (card)
- Eslatmalar va feedback forma (ikonlar bilan)

Ma'lumotlar `localStorage` da saqlanadi (demo).

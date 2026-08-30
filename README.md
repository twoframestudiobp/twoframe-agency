# TwoFrame Agency — by TwoFrame Studio

A **TwoFrame Agency** a TwoFrame Studio modell-, talent- és kreatív képviseleti divíziója. A weboldal a modellképviseletet ötvözi a professzionális vizuális tartalomgyártás és kampányprodukció hátterével.

> **Márkapozicionálás:** *„Arcok. Karakterek. Lehetőségek. — Modell- és talent képviselet a TwoFrame Studio kreatív hátterével.”*  
> **Kreatív háttér:** [TwoFrame Studio (twoframe.hu)](https://twoframe.hu)

---

## 🛠️ Technológiai Stack

- **Framework:** Next.js (App Router)
- **Nyelv:** TypeScript
- **Stílus:** Tailwind CSS + Vanilla CSS tokens
- **Ikonok:** Lucide Icons
- **Képek:** Next.js Image optimalizálás
- **Lokalizáció:** Magyar (hu-HU), Europe/Budapest időzóna
- **Architektúra:** Clean component architecture, Standalone GitHub & Vercel kompatibilis

---

## 📂 Weboldal Struktúra & Oldalak

| Útvonal | Oldal / Funkció | Leírás |
|---|---|---|
| `/` | **Főoldal** | Hero szekció, kiemelt modellek, „Nem csak közvetítünk” koncepció, ügyfél előnézet, casting CTA |
| `/modellek` | **Modell Könyvtár** | Interaktív szűrők (Nő, Férfi, Talent & Karakter, Fashion, Commercial), magasság szerinti szűrés, keresés |
| `/modellek/[slug]` | **Modell Profil** | Dinamikus portfólió, comp-card galéria, méretek (magasság, mell, derék, csípő, cipő, haj, szem), közvetlen érdeklődési modal |
| `/jelentkezes` | **Modell Jelentkezés** | Fotózási útmutató („Nem kell profi fotó”), 4 db fotófeltöltési slot, űrlap validáció, 18 év alatti tájékoztató |
| `/ugyfeleknek` | **Ügyfeleknek & Casting** | Szolgáltatások (commercial, fashion, event, casting), „Kreatív produkció egy helyen” TwoFrame Studio szinergia, casting brief űrlap |
| `/rolunk` | **Rólunk** | Márkatörténet, filozófia, értékek, Powered by TwoFrame Studio blokk, menedzsment struktúra |
| `/kapcsolat` | **Kapcsolat** | 2-irányú megkeresés választó (Ügyfél casting brief vs. Talent megkeresés), közvetlen elérhetőségek |
| `/adatkezeles` | **Adatkezelési Tájékoztató** | GDPR & adatvédelmi jogi előkészítés |
| `/aszf` | **ÁSZF** | Általános szerződési feltételek struktúra |

---

## 📸 Képstruktúra

A képek és vizuális elemek a `/public/agency/` mappában találhatók:

```
public/
└── agency/
    ├── brand/          # Logó és márkajelzések
    ├── editorial/      # Kampány és casting bannerek
    └── models/         # Modell comp-card és portfólió képek
```

Modellképek egyszerűen cserélhetők a `src/data/models.ts` fájlban megadott elérési utakon keresztül.

---

## 🚀 Helyi Fejlesztés & Futtatás

### 1. Függőségek telepítése
```bash
npm install
```

### 2. Fejlesztői szerver indítása
```bash
npm run dev
```
Nyisd meg a böngészőben: [http://localhost:3000](http://localhost:3000)

### 3. Production build készítése
```bash
npm run build
```

### 4. Production szerver indítása
```bash
npm start
```

---

## ☁️ Telepítés (Vercel & GitHub)

A repository teljesen szabványos és azonnal telepíthető Vercelre:

1. Töltsd fel a repository-t GitHubra.
2. Kapcsold össze a Vercel fiókoddal (`Import Git Repository`).
3. Framework Preset: **Next.js**.
4. Nincs szükség adatbázisra vagy környezeti változókra a publikus oldal indításához.
5. Kattints a **Deploy** gombra.

---

© TwoFrame Agency — by TwoFrame Studio. Minden jog fenntartva.

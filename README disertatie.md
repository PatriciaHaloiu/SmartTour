# SmartTour - Aplicatie React pentru turism inteligent

Aceasta aplicatie ofera recomandari de trasee turistice, harti interactive, obiective din Romania, optiuni de cazare si functionalitati de cont pentru utilizatori.

## Caracteristici principale

- Afisare harta interactiva (Mapbox)
- Recomandari smart de obiective turistice
- Categorii de POI (cascade, castele, lacuri, biserici, varfuri, muzee)
- Trasee optimizate
- Trasee predefinite
- Sistem de cont (login, inregistrare)
- Pagini pentru cazare pe judet si localitate
- Sectiune cu obiective detaliate si filtrabile
- Salveaza traseul si gestioneaza punctele
- Interfata intuitiva, responsive

## Tehnologii folosite

- React
- React Router
- Mapbox GL JS
- CSS Modules
- JSON static pentru date
- Axios (pentru autentificare)
- Node.js (backend pentru auth)

## Instalare locala

1. Instaleaza Node.js (versiunea 16+)
   Link: https://nodejs.org

2. Cloneaza proiectul

```
git clone https://github.com/nume-utilizator/smarttour.git
cd smarttour
```

3. Instaleaza pachetele

```
npm install
```

4. Ruleaza aplicatia

```
npm run dev
```

5. Acceseaza aplicatia in browser

```
http://localhost:5173
```

## Cum creezi o aplicatie React de la zero

1. Creeaza proiectul

```
npm create vite@latest my-app -- --template react
cd my-app
```

2. Instaleaza dependintele

```
npm install
```

3. Ruleaza aplicatia

```
npm run dev
```

## Structura aplicatiei

- `src/` – Codul principal
  - `components/` – Componentele UI (Navbar, Sidebar, Map, etc.)
  - `pages/` – Pagini de aplicatie (Home, Login, Register, Cazari, etc.)
  - `data/` – Fisiere JSON cu POI si unitati
  - `services/` – Functii pentru autentificare
- `public/` – Resurse statice
- `package.json` – Configuratie pachete

## Autentificare

Folosim un backend simplu pe portul 5000 pentru login/register. Asigura-te ca ai serverul pornit inainte de a testa autentificarea.
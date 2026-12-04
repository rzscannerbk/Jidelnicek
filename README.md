# Hubnutí plán

Osobní PWA: týdenní jídelníček s přepočtem porcí na denní cíl kalorií a bílkovin, domácí cvičení s vlastní vahou (3 tréninky, 3 úrovně, přehrávač s odpočtem) a záznam váhy s grafem.

- Funguje offline (service worker `sw.js`), data jsou jen v telefonu (localStorage).
- Záloha a obnova dat: záložka Profil.
- Po změně souborů zvyš `VERZE` v `sw.js`, aby se v telefonu načetla nová verze.

## Nasazení

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.
Na iPhonu otevřít v Safari → Sdílet → Přidat na plochu.

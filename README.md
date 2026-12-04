# Hubnutí plán

Osobní PWA: týdenní jídelníček s přepočtem porcí na denní cíl kalorií a bílkovin, domácí cvičení s vlastní vahou (3 tréninky, 3 úrovně, přehrávač s odpočtem) a záznam váhy s grafem.

- Funguje offline (service worker `sw.js`), data jsou jen v telefonu (localStorage).
- Záloha a obnova dat: záložka Profil.
- Po změně souborů zvyš `VERZE` v `sw.js`, aby se v telefonu načetla nová verze.

## Nasazení

Firebase Hosting, projekt `hubnuti-91140` → https://hubnuti-91140.web.app

```
firebase login
firebase deploy --only hosting
```

`index.html`, `sw.js` a `manifest.json` se necachují (viz `firebase.json`), nová verze je v telefonu hned.
Na iPhonu otevřít v Safari → Sdílet → Přidat na plochu.

# Yumomo

En enkel receptapp med kantonesiska recept. Jag har gjort två versioner, en med React och en med Vue.

Båda apparna hämtar information från `yumomo.json` med `fetch()` och visar receptens namn, kategori, tid, portioner, favoritstatus, källa, ingredienser, tillagningssteg och AI-tips. Även informationen om AI-kocken Momo visas. AI-chatten fungerar inte än.

JSON-filen har samma struktur som i första uppgiften. Jag har lagt till mer receptinformation och riktiga länkar.

## Starta apparna

Installera Node.js om det inte redan finns.

**React:**

```bash
cd react
npm install
npm run dev
```

**Vue:**

```bash
cd vue
npm install
npm run dev
```

Öppna adressen som visas i terminalen.

## GitHub Pages

1. Skapa ett publikt repository på GitHub, till exempel `yumomo`.
2. Ladda upp projektfilerna, även `.github`-mappen.
3. Gå till **Settings → Pages** och välj **GitHub Actions** som publiceringsmetod.
4. Gå till **Actions** och kontrollera att publiceringen fungerar.
5. Webbplatsen finns sedan på `https://DITT-NAMN.github.io/yumomo/` om repositoryt heter `yumomo`.

Startsidan har länkar till React- och Vue-versionerna.

## Skillnaden mellan React och Vue

I React använder jag `useState` och `useEffect` för att hämta och visa data. I Vue använder jag `ref` och `onMounted`. Båda använder samma JSON-struktur och visar samma recept.

Källkoden och JSON-filerna ingår i ZIP-filen. `node_modules` ska inte lämnas in.

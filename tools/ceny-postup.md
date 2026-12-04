# Týdenní aktualizace cen z letáků

Cíl: do `ceny.json` zapsat pro suroviny z jídelníčku nejlevnější aktuální **akční** nabídku z obchodů **Kaufland, Lidl, Albert, Billa**. Aplikace to ukáže v nákupním seznamu.

## Postup

1. `node tools/ceny.js suroviny` vypíše seznam surovin (přesné názvy = klíče do `ceny.json`).
2. Pro každou surovinu najdi aktuální slevy. Nejlepší zdroj je kupi.cz, které letáky sbírá:
   - stránka `https://www.kupi.cz/sleva/<název-bez-diakritiky-s-pomlckami>` (např. `kureci-prsa`, `skyr`, `vejce`, `cottage`), případně kratší obecnější slug (`jogurt`, `tvaroh`, `losos`),
   - když stránka neexistuje nebo je prázdná, použij WebSearch `kupi.cz sleva <surovina>`, případně přímo letáky obchodů.
   - Šetři volání: jedna stránka často pokryje víc surovin (např. `jogurt` pro bílý i řecký jogurt).
3. Ber jen nabídky, které:
   - jsou z Kauflandu, Lidlu, Albertu nebo Billy,
   - platí v nejbližší pátek (den nákupu) – tedy začínají nejpozději v pátek a končí nejdřív v pátek,
   - odpovídají surovině rozumně (kuřecí prsa = prsní řízky/filety, ne obalované ani marinované hotovky; „i mražené“ znamená, že mražené je v pořádku; konzervy jen jako konzervy),
   - nejsou jen s věrnostní aplikací bez ceny pro běžného zákazníka (pokud je cena jen s aplikací typu Lidl Plus nebo Kaufland Card, vezmi ji, ale do `n` připiš „s aplikací“).
4. Z vyhovujících vyber **nejnižší cenu za jednotku** (Kč/kg, Kč/l nebo Kč/ks), ne nejnižší cenu balení.
5. Surovinu, která nikde v akci není, do `ceny.json` **nedávej**.

## Formát `ceny.json`

```json
{
  "u": "2026-12-10T19:00:00+01:00",
  "zdroj": "kupi.cz",
  "p": {
    "kuřecí prsa": { "s": "Lidl", "c": "149,90 Kč", "m": "1 kg", "n": "Kuřecí prsní řízky", "od": "2026-12-11", "do": "2026-12-14" },
    "skyr bílý":   { "s": "Billa", "c": "24,90 Kč", "m": "140 g", "n": "Skyr bílý Milko", "do": "2026-12-16" }
  }
}
```

- `s` obchod (přesně Kaufland / Lidl / Albert / Billa), `c` akční cena balení s „Kč“, `m` velikost balení, `n` název produktu z letáku, `od`/`do` platnost (RRRR-MM-DD, `od` nepovinné).
- Soubor celý přepiš (staré ceny se nepřenášejí).

## Kontrola a nasazení

1. `node tools/ceny.js kontrola` musí vypsat OK.
2. Commit jen `ceny.json` se zprávou `Ceny z letáků <datum>`, push na `main`. GitHub Action nasadí na Firebase sama. Lukáš s automatickým nasazením cen souhlasil; jiné soubory neměň.
3. Ověř přes `gh run list --limit 1`, že nasazení proběhlo.

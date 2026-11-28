# Iga Tuur 🛡️

**Xogtaada ka tirtir internetka.** / **Take yourself off the internet.**

DeleteMe-style data-broker removal for the Somali community — and everyone else. Free, open source, no account, no server: everything runs in your browser.

**[Fur website-ka](https://faratoon.github.io/iga-tuur/)** · [English](#english) · [Somali](#somali)

---

## English

### What it does

- **722 data brokers** in one ranked list (Spokeo, BeenVerified, Whitepages, Acxiom, LiveRamp, LexisNexis, …), each with its opt-out URL or privacy email.
- **Legal removal letters**: GDPR Art. 17 (EU/UK), CCPA §1798.105 (California), or a generic multi-law request — pre-filled with your details, copy-paste or `mailto:` ready.
- **AI check (bring your own key)**: paste a broker's search-results page and the model tells you whether the listing is you and which details match. Also sharpens a weak removal email.
- **Tracker**: per-broker status, dates, notes, and a 6-month recheck reminder (data reappears).
- **Somali-first UI** (Somali/English), built for how Somali names are written — multiple spellings and name orders are treated as the same person.

### What it does not do

- No automated scraping of broker sites, no captcha solving, no SMTP sending. You click the opt-out form or send the email yourself — that keeps it free and keeps your data off someone else's server.
- No accounts, no backend, no analytics. State lives in `localStorage`; AI calls go straight from your browser to the endpoint you configure.

### Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

### AI setup (optional)

Settings → API key. Any OpenAI-compatible endpoint works:

| Field | Default |
|---|---|
| Base URL | `https://openrouter.ai/api/v1` |
| Model | `nvidia/nemotron-3-ultra-550b-a55b:free` |

You can also point it at `https://api.openai.com/v1` with `gpt-4o-mini`. The key stays in your browser and is never included in exports.

### Deploy

The live site is served from the committed `docs/` folder (GitHub Pages, branch `main`, path `/docs`):

```bash
npm run build:pages   # build + copy dist/ to docs/
git add docs && git commit -m "deploy" && git push
```

`.github/workflows/deploy.yml` is included for accounts that have GitHub Actions enabled (Settings → Pages → Source: GitHub Actions).

### Credits & license

MIT. The broker dataset (`src/data/brokers.json`) and the legal letter bodies are adapted from [drumandbytes/eraser](https://github.com/drumandbytes/eraser) (MIT). Not legal advice.

---

## Somali

### Maxay qabataa

- **722 data broker** oo liis lagu kala hormeeyay, mid kastaa wata link tirtiris ama iimayl privacy.
- **Codsiyo sharci**: GDPR Art. 17 (EU/UK), CCPA (California), ama codsi guud — magacaaga, iimaylkaaga iyo telefoonkaaga horay ayaa loogu buuxiyay.
- **AI hubin (fure adiga kuu ah)**: soo dheji bogga natiijada brokerka, AI-na waxay kuu sheegaysaa haddii adiga lagu helay.
- **Raadraac**: xaalad broker kasta, taariikh, xusuusin 6 bilood kasta.
- **Luqadda Soomaaliga** horay, iyo Ingiriisi.

### Maxay samayn weydo

- Si otomaatig ah uma baarto bogagga brokerada, lamana dirto iimayl adiga kaa maqan. Adigu waad taabataa link tirtirista ama waad diraa iimaylka — sidaas ayaa bilaash u noqonaysa, xogtaaduna server kale ma tagto.

### Isticmaal guriga

```bash
npm install
npm run dev
npm run build
```

### AI (ikhtiyaari)

Dejinta → API key. Endpoint kasta oo OpenAI-compatible ah wuu shaqeeyaa. Furaha wuxuu ku harayaa browser-kaaga oo keliya.

### Sharciga

MIT. Liiska brokerada iyo qoraallada sharci waxaa laga soo xigtay [drumandbytes/eraser](https://github.com/drumandbytes/eraser) (MIT). Ma aha talo sharci.

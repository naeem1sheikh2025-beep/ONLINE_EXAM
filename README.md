# Online Exam — GitHub / PWA (installable app)

Eta apnar **nijer website er-i frontend**, GitHub e rakhar jonno ar phone/PC te **app hishebe install** korar jonno toiri kora. Eta apnar **purono Apps Script backend (Code.gs + Google Sheet) er sathei** kaj kore — tai apnar shob exam, question, grammar boi, student, result age moto-i thakbe. Kichu notun kora hoy ni, kichu data muche jay ni.

## Ei version e ki fix kora hoyeche
- **Font shob device e ek rokom** — Bangla/English font (Hind Siliguri) eager-load kora, tai phone, PC, tablet e ek rokom dekhabe.
- **Mobile e pashe scroll band** — choto screen e page ar beriye jay na.
- **App hishebe install** — Android/PC/iPhone e "Install / Add to Home screen" dile alada app hoye jabe (Student ar Teacher alada).

> Boro improvement (grammar boi line-by-line gochano, dhire audio, chapter-wise practice, settings-reset fix, speed) apnar **Code.gs** (server code) peley korbo — segulo backend e. Eta shei kaj er age-i ekta cholar moto GitHub app.

## Kivabe GitHub e rakhben (5 minute)
1. GitHub e notun repo banan (jemon `online-exam`).
2. Ei folder er **shob file** (index.html, teacher/, icons/, manifest, sw.js, .nojekyll) upload korun.
3. Repo → **Settings → Pages** → Branch: `main`, Folder: `/ (root)` → **Save**.
4. 1-2 minute por link pabe:
   - Student: `https://<username>.github.io/online-exam/`
   - Teacher: `https://<username>.github.io/online-exam/teacher/`

## Backend URL (jodi notun deploy koren)
`index.html` ar `teacher/index.html` — duto file e ekta line ache:
```
window.OE_API = "https://script.google.com/macros/s/AKfy.../exec";
```
Apnar Apps Script notun deploy korle, shudhu ei URL ta bodle diben (duto file-e). Ekhon apnar bortoman deployment URL boshano ache, tai shonge shonge kaj korbe.

## Phone e install
- **Android/Chrome:** link khulun → ⋮ menu → *Install app* / *Add to Home screen*.
- **iPhone/Safari:** Share → *Add to Home Screen*.

## Mone rakhben
- Eta apnar live backend er sathe direct kotha bole (cross-origin POST, test kora hoyeche — kaj kore).
- Apnar purono `/exec` link ta band korar dorkar nai; eta tar sathei chole.

# Muzej bez dodira

Interaktivna web-galerija za muzeje s upravljanjem gestama ispred web-kamere. Sučelje je na hrvatskom jeziku i optimizirano za Full HD ili 4K ekran te korisnika na udaljenosti oko 2 metra.

## Pokretanje u 3 koraka (bez instalacije paketa)

1. Raspakirajte cijeli ZIP.
2. U terminalu otvorite mapu projekta.
3. Pokrenite `python3 -m http.server 8000` i otvorite **http://localhost:8000** u web-pregledniku.

Na Windowsima može funkcionirati `py -m http.server 8000`. Server služi isključivo za posluživanje statičnih datoteka i nema backend za prikupljanje podataka.

**Pokretanje u VS Codeu pomoću Live Servera:**

1. Otvorite mapu projekta u VS Codeu.
2. Instalirajte proširenje **Live Server** (Ritwick Dey), ako već nije instalirano.
3. U Exploreru desnom tipkom miša kliknite `index.html` i odaberite **Open with Live Server**. Možete i kliknuti **Go Live** u statusnoj traci.
4. Galerija će se otvoriti u pregledniku na lokalnoj adresi; dopustite pristup kameri kada preglednik to zatraži.

**Alternativa s Viteom:** `npm install`, zatim `npm run dev` i otvorite adresu koju Vite ispiše. Za ovaj način potrebna je internetska veza prilikom instalacije.

## Kontrole

| Način rada | Radnja | Rezultat |
| --- | --- | --- |
| Demo | → | Sljedeća slika |
| Demo | ← | Prethodna slika |
| Demo | I | Otvori / zatvori informacije |
| Demo | Escape | Zatvori informacije / postavke |
| Geste | Otvoreni dlan | Pomicanje pokazivača |
| Geste | Zatvorena šaka | Klik na označeni gumb |
| Geste | Pokazivanje ulijevo | Prethodno umjetničko djelo |
| Geste | Pokazivanje udesno | Sljedeće umjetničko djelo |
| Geste | Dlanovi prema kameri, zajedno pa razmaknuti | Otvorite informacije o djelu |
| Geste | Dlanovi prema kameri, razmaknuti pa zajedno | Zatvorite informacije o djelu |
| Geste | Palac i kažiprst spojeni (pinch) | Povucite gore/dolje za pomicanje izložbi ili informacija |

Početni zaslon nudi izložbe **Impresionizam i nasljednici**, **Barok**, **Japanska grafika** i **Bečka secesija**, uz mogućnost pregleda svih djela. Pregled kamere ostaje vidljiv i na početnom zaslonu. Kamera se automatski pokreće pri otvaranju aplikacije i preglednik će zatražiti dopuštenje. Dok je aktivna, ne može se isključiti iz sučelja. Ako kamera nije dostupna ili je dopuštenje odbijeno, galerija ostaje u demo načinu rada; kameru možete pokušati uključiti gumbom gore desno. Gumb s postavkama otvara debug, a drugi gumb uključuje fullscreen.

Za upravljanje pokazivačem podignite otvoreni dlan i pomičite ga po kadru. Zadržite zatvorenu šaku kratko kako biste kliknuli kontrolu ispod pokazivača. Lijevo/desno pokazivanje i dalje mijenja djelo. Za otvaranje ili zatvaranje informacija držite oba dlana okrenuta prema kameri te ih spojite ili razmaknite. Za pomicanje izložbi ili dugog teksta informacija spojite palac i kažiprst pa povucite ruku gore ili dolje.

## Tehnologije i mreža

- Statički HTML, CSS i JavaScript moduli, bez backenda.
- MediaPipe Hand Landmarker, model praćenja s 21 točkom šake.
- MediaPipe paket (`@mediapipe/tasks-vision@1.2.3`) učitava se s jsDelivr CDN-a **tek nakon uključivanja kamere**. Model se preuzima sa službenog Google MediaPipe repozitorija.
- Obrada video-kadrova odvija se na uređaju. Aplikacija ne sprema snimke i ne šalje video serveru.
- Googleov MediaPipe runtime može zasebno prikupljati tehničke metrike u skladu s vlastitim pravilima. Za javnu muzejsko instalaciju potrebno je pregledati pravila pružatelja i obavijest o privatnosti.
- Reprodukcije 40 javnodomenskih djela i naslovne slike izložbi učitavaju se s Wikimedia Commons. **Za reprodukcije je potrebna internetska veza.** Ako nije dostupna, jasno označene lokalne demo ilustracije ostaju na ekranu umjesto reprodukcija.
- Zbog zahtjeva kamere nemojte otvarati `index.html` preko `file://`. Upotrebljavajte `localhost` ili HTTPS.

## Testiranje na 2 metra

1. Koristite kameru barem 720p, po mogućnosti 1080p, usmjerenu prema posjetitelju.
2. Osvijetlite ruku bez jakog pozadinskog svjetla.
3. Stanite ispred ekrana tako da kamera jasno vidi cijelu šaku.
4. Podignite ruku u gornji dio kadra; geste se ne aktiviraju dok je dlan niže od približno 62 % visine slike.
5. Na početnom zaslonu odaberite izložbu pokazivačem i zatvorenom šakom.
6. Usmjerite kažiprst ulijevo za prethodno djelo ili udesno za sljedeće.
7. Pomičite otvoreni dlan za upravljanje pokazivačem; zatvorite šaku da aktivirate označenu kontrolu.
8. Za otvaranje informacija držite oba otvorena dlana zajedno pa ih razmaknite.
9. Za pomicanje izložbi ili teksta informacija spojite palac i kažiprst pa povucite gore/dolje.
10. Prikazujte debug samo tijekom namještanja.

Pouzdanost na 2 m ovisi o optici, vidnom polju, rasvjeti i uređaju. Rad s konkretnom kamerom nije moguće potvrditi bez fizičkog testiranja. Na starijim računalu CPU inference može biti sporija.

## Struktura

- `index.html` - muzejski prikaz i kontrole
- `src/styles.css` - vizualni identitet, responsive izgled i animacije
- `src/main.js` - stanje aplikacije i korisničke akcije
- `src/gesture.js` - klasifikacija pokazivanja, otvorenog dlana, šake i pinch geste
- `src/camera.js` - kamera i MediaPipe
- `src/effects.js` - vizualni puls, smjerni tragovi
- `src/artworks.js` - 40 umjetničkih djela (10 po izložbi), naslovne reprodukcije i izvori
- `assets/` - generičke offline demo ilustracije za jednostavni lokalni server
- `public/assets/` - kopije istih ilustracija za Vite produkcijsku izgradnju
- `docs/pregled_sucelja.png` - snimka sučelja u demo načinu rada

## Prava i izvori umjetničkih djela

Svaka izložba sadrži 10 javnodomenskih djela. Naslovne slike početnog zaslona koriste odabrane reprodukcije iz odgovarajućih zbirki; nisu generičke demo ilustracije. Poveznica do zapisa reprodukcije dostupna je u panelu s informacijama. Izvorne reprodukcije učitavaju se putem interneta; ako određeni URL nije dostupan, galerija prikazuje označenu offline demo ilustraciju.

## Napomene o prototipu

- Praćenje detektira do dvije ruke i bira podignutu ruku za upravljanje.
- Geste se moraju stabilno prepoznati prije aktivacije, a zatim vrijedi kratki cooldown.
- Otvoreni dlan pomiče pokazivač, šaka aktivira označenu kontrolu, a pinch povlači trenutno označeni scrollable sadržaj.
- Geste se prepoznaju samo kada je dlan u gornjih 62 % kadra.
- Krug oko praćene ruke vizualizira napredak prepoznavanja geste.
- U slučaju odbijene kamere aplikacija automatski ostaje u demo načinu rada.
- Pojedini pragovi ovise o stvarnim uvjetima u muzeju i namjerno su podesivi.

## Provjera gesti

Ako je instaliran Node.js, pokrenite `node src/gesture.test.mjs` za provjeru klasifikacije gesti i filtriranja ponovljenih aktivacija.

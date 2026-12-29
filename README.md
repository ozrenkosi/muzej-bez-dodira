# Muzej bez dodira

Interaktivna web-galerija u kojoj posjetitelji muzeja pokretima ruku pregledavaju izložbu. Sučelje je na hrvatskom jeziku i osmišljeno za prikaz na Full HD ili 4K zaslonu s udaljenosti od oko 2 metra.

## Demo

[ozrenkosi.github.io/muzej-bez-dodira/](https://ozrenkosi.github.io/muzej-bez-dodira/)

Na početnom zaslonu možete odabrati jednu od četiriju izložbi ili otvoriti **Pregledajte sva djela** i razgledati sva 42 djela.

| Izložba | Broj djela |
| --- | ---: |
| Impresionizam i nasljednici | 12 |
| Barok | 10 |
| Japanska grafika | 10 |
| Bečka secesija | 10 |

## Pokretanje u 3 koraka

1. Raspakirajte ZIP i otvorite mapu koja sadrži `index.html` u Visual Studio Codeu.
2. Ako ga već nemate, instalirajte proširenje **Live Server** autora Ritwicka Deya.
3. Desnom tipkom miša kliknite `index.html`, odaberite **Open with Live Server** i dopustite pristup kameri kada preglednik to zatraži.

Galerija je statička web-stranica. Za pokretanje nisu potrebni Python, Node.js ni dodatne skripte. Koristite lokalnu adresu koju otvori Live Server ili HTTPS. Izravno otvaranje datoteke putem `file://` može spriječiti učitavanje JavaScript modula i pristup kameri.

### Pokretanje bez kamere

Za demonstraciju bez upita za pristup kameri dodajte `?demo` na kraj adrese, primjerice `http://localhost:5500/?demo`. Ako kamera nije dostupna ili odbijete pristup, galerijom i dalje možete upravljati mišem, dodirom ili tipkovnicom. Za ponovni pokušaj odaberite **Uključi kameru** u gornjem desnom kutu.

## Kontrole

| Način rada | Radnja | Rezultat |
| --- | --- | --- |
| Geste | ✋ Pomičite otvoreni dlan unutar okvira | Pomicanje pokazivača |
| Geste | ✊ Zatvorite šaku i mirno je držite oko 0,35 sekundi | Odabir označenog gumba |
| Geste | 👈 Podignutim kažiprstom pokažite ulijevo | Prethodno djelo |
| Geste | 👉 Podignutim kažiprstom pokažite udesno | Sljedeće djelo |
| Geste | ✋←→✋ Kratko držite dlanove zajedno pa ih razmaknite | Otvaranje informacija o djelu |
| Geste | →✋✋← Kratko držite dlanove razmaknute pa ih spojite | Zatvaranje informacija o djelu |
| Geste | 🤏 Spojite palac i kažiprst pa povucite gore ili dolje | Pomicanje popisa izložbi ili teksta |
| Tipkovnica | `←` ili `→` | Prethodno ili sljedeće djelo dok su informacije zatvorene |
| Tipkovnica | `I` | Otvaranje ili zatvaranje informacija |
| Tipkovnica | `Tab` i `Enter` | Prelazak na sljedeću kontrolu i odabir |
| Tipkovnica | `Escape` | Zatvaranje informacija ili povratak na izložbe |

### Upravljanje jednom rukom

Usmjerite otvoreni dlan prema označenoj zoni u pregledu kamere. Pomičite ga dok se željeni gumb ne istakne. Zatvorite šaku i pričekajte da se krug oko pokazivača ispuni. Prije sljedećeg odabira ponovno otvorite dlan.

Za čitanje opisa jednom rukom odaberite **Informacije** pokraj strelica za listanje. Nakon čitanja odaberite **Nastavi razgledavanje**. Gumb **Izložbe** vraća vas na početni zaslon.

### Upravljanje objema rukama

Okrenite oba dlana prema kameri i držite ih približno na istoj visini. Za otvaranje informacija počnite sa skupljenim dlanovima i razmaknite ih vodoravno. Dok čitate, možete spustiti ruke. Za zatvaranje ponovno podignite razmaknute dlanove i približite ih jedan drugome.

## Sučelje i neaktivnost

Nakon prve promjene djela upute se sažimaju kako bi slika bila vidljivija. Ponovno ih možete prikazati gumbom **Upute**. Gumb za prikaz preko cijelog zaslona nalazi se u gornjem desnom kutu.

Dok je kamera aktivna, galerija reagira na neaktivnost posjetitelja.

| Vrijeme bez aktivnosti | Ponašanje galerije |
| --- | --- |
| 20 sekundi | Ponovno se prikazuju upute za geste. |
| 45 sekundi | Pojavljuje se pozdravni zaslon. |
| 90 sekundi | Galerija se vraća na izbor izložbi za sljedećeg posjetitelja. |

Dok su informacije otvorene i kamera prepoznaje prisutnost posjetitelja, odbrojavanje se odgađa. Za nastavak razgledavanja pomaknite dlan ili dodirnite zaslon.

## Tehnologije i mreža

- **HTML, CSS i JavaScript** čine statičku stranicu koja se izvršava u pregledniku.
- **MediaPipe Hand Landmarker** prati 21 točku svake šake, a **Pose Landmarker** određuje područje upravljanja od glave do struka.
- **Web Worker** obrađuje kadrove u pozadini kada preglednik to podržava. Ako se radnik ne može pokrenuti, obrada se izvršava na glavnoj dretvi.
- MediaPipe Tasks Vision 1.2.3, datoteke WebAssembly i modeli učitavaju se s jsDelivra i Googleovog spremišta modela. Za prepoznavanje gesti potrebna je internetska veza. Aplikacija obrađuje kadrove na uređaju; ne sprema snimke i ne šalje video na poslužitelj.
- Reprodukcije i naslovne slike izložbi učitavaju se s platforme Wikimedia Commons. **Za izvorne reprodukcije potrebna je internetska veza.** Ako se slika ne učita, galerija prikazuje lokalnu ilustraciju s oznakom **DEMO**.

Za provjeru prikaza bez mrežnog učitavanja slika dodajte `?offline=1` na kraj lokalne adrese. Ta mogućnost isključuje samo učitavanje slika; za upravljanje gestama i dalje je potrebna internetska veza. Kombinacija `?demo&offline=1` pokreće galeriju bez kamere i s lokalnim demo ilustracijama.

## Testiranje na 2 metra

1. Postavite kameru razlučivosti barem 720p tako da se vide glava, obje šake i kukovi. Izbjegavajte jako svjetlo iza posjetitelja.
2. Stanite oko 2 metra od zaslona i pričekajte da se u pregledu kamere pojavi okvir. Pomaknite dlan od gornjeg do donjeg ruba okvira i provjerite doseže li pokazivač oba kraja zaslona.
3. Odaberite izložbu zatvorenom šakom. Otvorite dlan i pokažite kažiprstom ulijevo pa udesno. Svaku gestu kratko zadržite.
4. Otvorite informacije objema rukama, spustite ruke na 15 sekundi i ponovno ih podignite. Spojite razmaknute dlanove kako biste zatvorili informacije.
5. Ponovite postupak jednom rukom pomoću gumba **Informacije**. Ako je tekst dulji od vidljivog prostora, spojite palac i kažiprst iznad teksta pa povucite ruku prema gore.
Ako se okvir ne pojavi, odmaknite se toliko da kamera vidi glavu i kukove. Ako pokazivač nestaje, poboljšajte osvjetljenje i provjerite je li cijela šaka u kadru. Pouzdanost na 2 metra ovisi o kameri, rasvjeti i računalu pa galeriju prije izlaganja isprobajte u stvarnom prostoru.

## Struktura projekta

| Datoteka ili mapa | Namjena |
| --- | --- |
| `index.html` | Početni zaslon, galerija i kontrole |
| `src/styles.css` | Vizualni identitet, prilagodba veličini zaslona i animacije |
| `src/main.js` | Povezivanje sučelja, kamere i korisničkih radnji |
| `src/config.js` | Pragovi prepoznavanja gesta, postavke kamere i trajanje neaktivnosti |
| `src/gallery.js` | Izbor izložbe, prijelazi između djela i informacije |
| `src/artworks.js` | Katalog djela, opisi i poveznice na izvore |
| `src/image-loader.js`, `src/local.js` | Učitavanje slika, predmemorija i popis lokalnih reprodukcija |
| `src/camera.js`, `src/worker.js`, `src/inference.js` | Pristup kameri i obrada kadrova |
| `src/detection-zone.js`, `src/preview.js` | Izračun i prikaz zone upravljanja |
| `src/gesture.js`, `src/hand-selector.js` | Prepoznavanje gesta i odabir aktivne ruke |
| `src/interaction.js`, `src/aim-assist.js` | Ciljanje gumba i pomicanje sadržaja |
| `src/effects.js`, `src/idle.js` | Vizualne povratne informacije i neaktivnost |
| `assets/` | Tri lokalne demo ilustracije |

## Prava i izvori umjetničkih djela

U informacijama o svakom djelu odaberite **Izvor reprodukcije** za otvaranje odgovarajućeg zapisa na platformi Wikimedia Commons. Ondje možete provjeriti autorstvo, podrijetlo datoteke i uvjete uporabe pojedine reprodukcije. MediaPipe Tasks Vision učitava se s [jsDelivr](https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/), a paket je licenciran pod [Apache 2.0](https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE). Modeli se učitavaju s Googleovih poveznica za [Hand Landmarker](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task) i [Pose Landmarker Lite](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task).

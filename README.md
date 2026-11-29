# Roma · 6–9 dicembre 2026

PWA statica in italiano per consultare il programma del viaggio a Roma. Il progetto è pronto per essere pubblicato con GitHub Pages.

## Funzioni
- Riepilogo delle quattro giornate e programma in timeline.
- Mappa OpenStreetMap con tappe numerate e link alle indicazioni Google Maps.
- Note per giornata salvate nel `localStorage` del dispositivo.
- Service worker per consultare offline l'app shell e il programma già caricato.
- Layout responsive per smartphone e desktop.

## Avvio locale
Un service worker funziona su `localhost` o HTTPS. Dalla cartella del progetto:
```bash
python -m http.server 8000
```
Apri `http://localhost:8000`.

## Pubblicazione su GitHub Pages
1. Crea un repository GitHub (pubblico).
2. Carica tutti i file e le cartelle di questo progetto nella root del repository.
3. Vai in **Settings → Pages**.
4. In **Build and deployment**, seleziona **Deploy from a branch**, branch `main`, cartella `/ (root)`, quindi salva.
5. Attendi la pubblicazione e apri l'URL mostrato da GitHub Pages.

## Privacy
Questa versione non include l'indirizzo dell'alloggio, codici di prenotazione, nominativi o dati di contatto. Le note inserite dall'utente sono memorizzate soltanto nel browser del dispositivo. Prima di pubblicare, controlla che eventuali modifiche non introducano dati personali.

## Offline e mappe: limiti
Dopo il primo caricamento online, il service worker conserva i file essenziali dell'app: riepiloghi, tappe e note restano accessibili senza rete. Le mappe e i riquadri cartografici sono forniti da servizi esterni e richiedono Internet; il percorso tratteggiato è schematico, non un routing pedonale verificato. Anche i link per la navigazione esterna richiedono connessione.

## Dati e verifiche
- Gli orari sono il programma di viaggio concordato, non prenotazioni verificate.
- Gli orari di apertura delle chiese, gli eventi di Piazza Navona, i trasporti ATAC e gli accessi allo Stadio Olimpico vanno ricontrollati a ridosso del viaggio.
- La visita a San Pietro alle 14:00 e la partita alle 21:00 sono riportate come impegni indicati nel programma, senza dati personali di prenotazione.
- Le coordinate delle tappe sono indicative e possono essere perfezionate.

## Stack
HTML, CSS, JavaScript vanilla, Leaflet 1.9.4, OpenStreetMap, Web App Manifest e Service Worker.

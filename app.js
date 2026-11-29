const days = [
 {id:"sun",date:"DOMENICA 6 DICEMBRE",number:"06",title:"Il cuore di Roma",short:"Antica Roma, piazze e fontane",intro:"Un primo pomeriggio tra i grandi simboli della città, con una passeggiata panoramica fino a Piazza di Spagna e rientro a Monti.",count:"7 tappe",stops:[
  ["12:00–13:00","Arrivo a Roma Termini","Arrivo previsto in stazione tra le 12:00 e le 13:00."],
  ["13:00–14:30","Trasferimento e pausa","Raggiungi l’alloggio nella zona di Monti, sistema i bagagli e prenditi una pausa. L’indirizzo privato non è incluso in questa versione pubblica."],
  ["14:30–15:00","Colosseo e Arco di Costantino","Prima passeggiata all’esterno: ammira il Colosseo e l’arco trionfale."],
  ["15:00–15:40","Via dei Fori Imperiali","Percorri la strada monumentale e goditi le vedute sui Fori Imperiali."],
  ["15:40–16:15","Piazza Venezia e Vittoriano","Sosta ai piedi dell’Altare della Patria e sulla grande piazza."],
  ["16:15–16:45","Campidoglio","Raggiungi la piazza michelangiolesca e la terrazza panoramica sul Foro Romano."],
  ["16:45–17:30","Passeggiata verso Fontana di Trevi","Cammina nel centro storico in direzione della fontana."],
  ["17:30–18:00","Fontana di Trevi","Sosta per ammirare la fontana, particolarmente suggestiva con le luci della sera."],
  ["18:00–18:30","Piazza di Spagna","Raggiungi la scalinata di Trinità dei Monti."],
  ["18:30–19:00","Rientro verso Monti","Rientro a piedi passando per Via Sistina e proseguendo verso Monti. Metro come piano B se siete stanchi."],
  ["Dalle 19:00","Cena a Monti","Trattoria tipica da scegliere: nessun ristorante è prenotato o confermato."]
 ],coords:[[41.9010,12.5018],[41.8902,12.4922],[41.8903,12.4923],[41.8925,12.4853],[41.8955,12.4823],[41.8925,12.4856],[41.9009,12.4833],[41.9009,12.4833],[41.9059,12.4828],[41.8958,12.4940]]},
 {id:"mon",date:"LUNEDÌ 7 DICEMBRE",number:"07",title:"Caravaggio e il barocco",short:"Chiese, capolavori e mercatini",intro:"Mattina dedicata ai capolavori nelle chiese del centro; pomeriggio tra Via del Corso, Piazza di Spagna e i mercatini di Piazza Navona.",count:"9 tappe",stops:[
  ["08:00","Partenza dalla zona Monti","Inizia la giornata a piedi verso San Pietro in Vincoli."],
  ["08:10–08:40","San Pietro in Vincoli","Ammira il Mosè di Michelangelo e le catene di San Pietro."],
  ["08:40–09:15","Trasferimento a Santa Maria del Popolo","Da Cavour, Metro B fino a Termini; cambio con Metro A in direzione Battistini e discesa a Flaminio. Verifica il servizio del giorno."],
  ["09:15–09:45","Santa Maria del Popolo","Cerca le tele di Caravaggio: Conversione di San Paolo e Crocifissione di San Pietro."],
  ["10:00–10:25","Sant’Agostino","Visita la Madonna dei Pellegrini di Caravaggio."],
  ["10:40–11:15","San Luigi dei Francesi","Nella Cappella Contarelli: Vocazione, Martirio e San Matteo e l’angelo di Caravaggio."],
  ["11:25–12:00","Santa Maria sopra Minerva","Cristo risorto di Michelangelo, Cappella Carafa di Filippino Lippi, tomba di Santa Caterina. All’esterno, l’elefantino di Bernini."],
  ["12:00–13:00","Pranzo rapido in zona Pantheon","Pausa pranzo leggera. Opzioni da valutare: Pizza e Mozzarella, Brucio Coppelle o La Sagrestia."],
  ["13:00–14:00","Galleria Alberto Sordi e Via del Corso","Passeggiata tra la galleria e le vie dello shopping."],
  ["14:00–15:00","Via dei Condotti e Piazza di Spagna","Vetrine e piazza ai piedi della scalinata."],
  ["15:00–15:45","Passeggiata verso Piazza Navona","Attraversa il centro storico a piedi."],
  ["16:00–18:30","Mercatini di Natale a Piazza Navona","Tempo per visitare la piazza e le bancarelle. Programma e apertura effettiva 2026 da ricontrollare."],
  ["Dalle 18:30","Rientro a Monti e cena da asporto","Scegli sul momento un locale o un’app di consegna. Nessun ordine è stato effettuato."]
 ],coords:[[41.8947,12.4922],[41.8947,12.4922],[41.9105,12.4768],[41.9059,12.4767],[41.8992,12.4731],[41.8992,12.4738],[41.8986,12.4793],[41.8986,12.4793],[41.9002,12.4784],[41.9059,12.4828],[41.8990,12.4731],[41.8990,12.4731]]},
 {id:"tue",date:"MARTEDÌ 8 DICEMBRE",number:"08",title:"San Pietro e la partita",short:"Monti, Basilica e Stadio Olimpico",intro:"Mattina tranquilla nel quartiere, visita prenotata alla Basilica di San Pietro alle 14:00 e serata allo Stadio Olimpico.",count:"5 momenti",stops:[
  ["09:30–10:00","Via Urbana","Passeggiata tra le strade del quartiere Monti."],
  ["10:00–10:30","Via del Boschetto","Scopri le botteghe e l’atmosfera del rione."],
  ["10:30–11:00","Piazza della Madonna dei Monti","Sosta nella piazza del quartiere."],
  ["11:00–11:30","Rientro e riposo","Torna all’alloggio e prenditi una pausa. Indirizzo escluso dal repository pubblico."],
  ["12:00–12:45","Pranzo leggero","Pranzo veloce prima di partire per il Vaticano."],
  ["13:15 circa","Partenza per San Pietro","Pianifica il trasferimento con i mezzi in base al servizio del giorno e alle eventuali chiusure."],
  ["14:00","Basilica di San Pietro","Visita prenotata. Porta con te la conferma e considera i controlli di sicurezza."],
  ["16:00–17:00 circa","Rientro e pausa","Dopo la visita, rientra in alloggio e riposati prima della partita."],
  ["18:30–19:00","Partenza per lo Stadio Olimpico","Controlla gli avvisi ATAC e il piano trasporti dell’evento. Ipotesi: Metro A fino a Flaminio e tram 2 per Piazza Mancini, poi tratto a piedi; alternativa da Ottaviano con bus 32, se attivo e utile."],
  ["21:00","Roma – Sporting CP","Partita allo Stadio Olimpico. Verifica orario, accessi e indicazioni ufficiali prima di partire."]
 ],coords:[[41.8950,12.4938],[41.8954,12.4922],[41.8940,12.4901],[41.8950,12.4938],[41.9022,12.4539],[41.9022,12.4539],[41.9022,12.4539],[41.9022,12.4539],[41.9335,12.4547],[41.9335,12.4547]]},
 {id:"wed",date:"MERCOLEDÌ 9 DICEMBRE",number:"09",title:"Arrivederci, Roma",short:"Colazione e rientro",intro:"Una mattina senza fretta, con il tempo necessario per preparare i bagagli e raggiungere la stazione.",count:"3 momenti",stops:[
  ["Mattina","Colazione e bagagli","Colazione in appartamento e ultimi preparativi."],
  ["10:30–11:00","Check-out e trasferimento","Lascia l’alloggio e raggiungi Roma Termini. L’indirizzo preciso non è pubblicato in questa app."],
  ["Intorno alle 12:00","Partenza da Termini","Orario indicativo: controlla il biglietto e il binario."]
 ],coords:[[41.9010,12.5018],[41.9010,12.5018],[41.9010,12.5018]]}
];
let activeDay=null, map=null, markerLayer=null, installPrompt=null;
const $=s=>document.querySelector(s);
function renderHome(){
 $('#homeView').hidden=false;$('#dayView').hidden=true;
 $('#dayCards').innerHTML=days.map(d=>`<button class="day-card" data-day="${d.id}"><div class="card-top"><span class="day-number">${d.number}</span><span class="day-label">${d.date}</span></div><h3>${d.title}</h3><p>${d.short}</p><div class="card-bottom"><span>${d.count}</span><span>Apri giornata →</span></div></button>`).join('');
 document.querySelectorAll('[data-day]').forEach(b=>b.addEventListener('click',()=>openDay(b.dataset.day)));
}
function openDay(id){
 activeDay=days.find(d=>d.id===id);$('#homeView').hidden=true;$('#dayView').hidden=false;
 $('#dayDate').textContent=activeDay.date;$('#dayTitle').textContent=activeDay.title;$('#dayIntro').textContent=activeDay.intro;
 $('#timeline').innerHTML=activeDay.stops.map((s,i)=>`<article class="stop"><div class="time">${s[0]}</div><div class="stop-content"><h3>${s[1]}</h3><p>${s[2]}</p></div></article>`).join('');
 const key='roma-notes-'+id;$('#dayNotes').value=localStorage.getItem(key)||'';
 $('#dayNotes').oninput=()=>{localStorage.setItem(key,$('#dayNotes').value);$('#saveStatus').textContent='Nota salvata su questo dispositivo';};
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab==='plan'));
 $('#planPanel').hidden=false;$('#mapPanel').hidden=true;
 history.replaceState(null,'','#'+id);
}
function showMap(){
 $('#planPanel').hidden=true;$('#mapPanel').hidden=false;
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab==='map'));
 $('#mapStops').innerHTML=activeDay.stops.map((s,i)=>`<div class="map-stop"><b>${i+1}</b><span>${s[1]}</span></div>`).join('');
 const valid=activeDay.coords;
 const points=valid.map((p,i)=>({lat:p[0],lng:p[1],name:activeDay.stops[Math.min(i,activeDay.stops.length-1)][1]}));
 $('#directionsLink').href='https://www.google.com/maps/dir/'+points.map(p=>p.lat+','+p.lng).join('/');
 if(!window.L){$('#map').innerHTML='<p style="padding:20px">Per visualizzare la mappa serve una connessione Internet.</p>';return;}
 if(map){map.remove();map=null;}
 map=L.map('map').setView(points[0],14);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19}).addTo(map);
 const line=[];
 points.forEach((p,i)=>{line.push([p.lat,p.lng]);L.marker([p.lat,p.lng]).addTo(map).bindPopup(`<b>${i+1}. ${p.name}</b>`);});
 L.polyline(line,{color:'#496b59',weight:4,dashArray:'7 8',opacity:.8}).addTo(map);
 if(points.length>1)map.fitBounds(line,{padding:[25,25]});
 setTimeout(()=>map.invalidateSize(),150);
}
$('#backBtn').addEventListener('click',()=>{history.replaceState(null,'',location.pathname);renderHome();});
$('#homeLink').addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',location.pathname);renderHome();});
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>t.dataset.tab==='map'?showMap():(()=>{$('#planPanel').hidden=false;$('#mapPanel').hidden=true;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));})()));
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(days.some(d=>d.id===id))openDay(id);else renderHome();});
renderHome();if(days.some(d=>d.id===location.hash.slice(1)))openDay(location.hash.slice(1));
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#installBtn').hidden=false;});
$('#installBtn').addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#installBtn').hidden=true;});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

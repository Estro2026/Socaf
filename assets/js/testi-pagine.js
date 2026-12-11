/* Testi delle pagine del wireframe Socaf (consegna del copywriter del 07/12/2026, consolidata il 09/12/2026).

   Chiave = indirizzo della pagina sul sito nuovo. Ogni testo ha un nome fisso che il modello
   della pagina legge mentre la costruisce (vedi wireframe.js, sezione 5c):
     famiglia, briciola, h1, intro, h2 …   testi singoli della pagina
     sezioni: [ { h, tab?, b: [paragrafi] } ]   testi lunghi, nell'ordine (spesso diventano linguette;
                                                tab = titolo breve della linguetta). null = resta il
                                                riquadro « Servono informazioni »
     faq: [ [domanda, risposta] ]               risposta null = resta il riquadro « Servono informazioni »
     articoli: [titoli]                         card della sezione Approfondimenti, nell'ordine
   Un testo { giallo: '…' } esce evidenziato in giallo: informazione da chiedere o verificare con Socaf.
   { giallo: '…', nota: '[DA DEFINIRE …]' }: la nota resta nascosta sul sito (solo per noi).
   Riquadri con nome: comprende, panoramica, articoliElenco, elencoProdotti, domandeRiquadro (testo al posto del riquadro « Servono informazioni »).
   linguette: [titoli] dei settori; null = titolo del modello.
   Un paragrafo è una stringa; un elenco puntato è un array di stringhe.
   Testi delle schede macchina: correlateTitolo (titolo dei correlati), crumbSottocategoria / crumbFamiglia (briciole),
   pillolaUsata (testo della pillola « usata »; stringa vuota = pillola vuota), catalogoNuovo (pagine dell'usato:
   {n} = macchine del catalogo, {t} = tipologie, calcolati dal sito), senzaApprofondimenti: true (toglie la sezione),
   linguetteGruppi, agganci.
   ritocchi: [ [tag, testo di partenza, …] ] e agganci sono legati al testo ESATTO della pagina: usarli solo se non c'è un testo con nome.
   Se un testo non trova più il suo posto nella pagina, la console del browser lo segnala. */
window.SOCAF_TESTI_PAGINE = {
  "/altri-macchinari/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["SPAN","Retail",0,["Industria"],0]
    ],
    piuRichieste: { giallo: "Gli altri macchinari più richiesti" },
    usatoTitolo: "Anche usati",
    usatoTesto: "Prima di entrare nel parco usato, ogni macchina viene ricondizionata in tutte le sue parti.",
    sezioni: [
      { h: "Monospazzole", b: ["Le monospazzole professionali si adattano a ogni ambiente e superficie: stuccano, lucidano, cristallizzano o igienizzano materiali come cotto, pietra, gres, marmo e klinker, e lavorano anche su tessili.", "Le monospazzole sono disponibili anche a noleggio e usate, con garanzia da 3 a 12 mesi sull'usato."] },
      { h: "Vasche lavapezzi", b: ["Le vasche lavapezzi ad alta pressione lavano pezzi di varie dimensioni e di diversi settori merceologici. Nelle officine si usano per lavare i prodotti prima della consegna al cliente.", "Il processo di lavaggio si sceglie con i consulenti Socaf, dopo un'analisi delle tue esigenze. Tra i processi c'è il lavaggio ad acqua calda con detergenti biodegradabili o ad acqua fredda, meccanico o manuale."] },
      { h: "Lavamoquette e lavatappezzeria", b: ["La lavatappezzeria professionale tratta ogni tipo di moquette e unisce due funzioni: estrae lo sporco, sciogliendo con il vapore quello più difficile, e lava i tessuti con la spazzolatura.", "È indicata per i grandi ambienti e, negli autolavaggi, per la pulizia degli interni auto."] },
      { h: "Generatori di vapore", b: ["I generatori di vapore Socaf igienizzano e puliscono senza bagnare, con vapore fino a 180 °C. Sono indicati per la pulizia e disinfezione degli ambienti industriali."] },
      { h: "Pannelli solari", b: ["La pulizia periodica dei pannelli fotovoltaici ne mantiene l'efficienza nel tempo ed evita una perdita di resa dall'8% al 30%.", "Si lavano senza detergenti: l'acqua purificata o demineralizzata evita i residui calcarei."] },
      { h: "Vasche lavapezzi", b: ["Le vasche Socaf lavano pezzi di settori merceologici diversi.", "La consulenza Socaf aiuta a individuare la vasca adatta alle esigenze di ogni cliente."] }
    ],
    faq: [
      ["Come si sceglie il macchinario giusto?", "Si parte dal lavoro da fare: pavimenti da trattare o lucidare, pezzi da lavare in officina, moquette e tessuti, superfici da igienizzare a vapore o pannelli solari da pulire. Per le vasche lavapezzi il processo di lavaggio, ad acqua calda o fredda, manuale o meccanico, si sceglie insieme ai consulenti Socaf."],
      ["Quali macchinari lavorano anche all'esterno?", "Le macchine per la pulizia dei pannelli solari lavorano all'esterno e si portano a terra o in quota, su piattaforme aeree e tetti."],
      ["Si noleggiano?", "Sì: come tutte le macchine Socaf, si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."],
      ["Esistono anche usati?", "Sì: Socaf propone anche questi macchinari usati, ricondizionati e garantiti da 3 a 12 mesi."],
      ["Che assistenza è compresa?", "Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. L'assistenza tecnica è inclusa in entrambe le formule di noleggio."]
    ],
    articoli: [
      "Pulire con la monospazzola: cosa sapere, come utilizzarla",
      "Come scegliere la migliore lavatappezzeria",
      "Quanto ne sai su lavatappeti e lavatessuti?"
    ],
  },
  "/aspiratori/battitappeti/": {
    famiglia: "Aspiratori",
    briciola: "Battitappeti",
    intro: "I battitappeti Socaf hanno maniglia regolabile, per una maggiore ergonomia, e tubo estensibile per raggiungere anche le zone più difficili.",
    h2: "I battitappeti",
    approfondimento: "Come si sceglie un battitappeto professionale",
    usato: "Aspiratori usati",
    sezioni: [
      { h: "Cosa sono", b: ["I battitappeti sono aspirapolvere professionali con spazzola rotante e setole robuste, pensati per rimuovere a fondo sporco e polvere da tappeti e moquette. Hanno una dotazione di accessori che li rende versatili."] },
      { h: "Come si scelgono", b: ["La scelta dipende dalla superficie da pulire: i modelli hanno una pista di lavoro di 36 o 46 cm e la spazzola regolabile su 4 posizioni. La bocchetta in dotazione serve per moquette e tappeti e non è idonea ai pavimenti duri."] },
      { h: "Dove si usano", b: ["Si usano in ambienti pubblici molto frequentati, come uffici, hotel, negozi e strutture residenziali, anche di grandi superfici."] }
    ],
    faq: [
      ["Che differenza c'è tra battitappeto e scopa elettrica?", "La scopa elettrica è leggera e maneggevole, con motore ad alta aspirazione, sacco doppio strato, filtro HEPA e accessori intercambiabili. Il battitappeto ha la spazzola rotante regolabile in altezza, per moquette e polveri sottili."],
      ["Raggiunge le zone difficili?", "Sì: il tubo di aspirazione manuale è telescopico e il battitappeto assume una forma piatta che gli permette di aspirare la polvere sotto letti e mobili."],
      ["Serve un'abilitazione per usarla?", null],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", null],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
  },
  "/aspiratori/battitappeti/battitappeto-sebo/": {
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/generatori-di-vapore/": {
    briciola: "Generatori di vapore",
    intro: "I generatori di vapore e vapore saturo Socaf igienizzano e puliscono senza bagnare, con vapore fino a 180 °C.",
    h2: "I generatori di vapore",
    approfondimento: "Generatore di vapore professionale: tipi e usi",
    usato: "Altri macchinari usati",
    sezioni: [
      { h: "Cosa sono", b: ["I generatori di vapore sono macchine che trasformano l'acqua in vapore secco, fino a 180 °C, per pulire e igienizzare senza bagnare.", "Il vapore ad alta temperatura lavora su tutte le superfici senza saponi né detergenti, e igienizza a fondo ambienti di lavoro e commerciali."] },
      { h: "Igiene e accessori", b: ["Il calore, umido e secco, elimina virus e batteri dagli ambienti di lavoro in modo veloce, pratico e senza fatica.", "Con gli accessori che completano la macchina raggiungi zone e angoli nascosti: ottieni superfici pulite, sanificate e pronte all'uso.", ""] },
      { h: "Dove si usano", b: ["Si usano nell'industria alimentare e nella ristorazione, nelle imprese di pulizia, nelle industrie farmaceutiche e meccaniche, in alberghi, ospedali, scuole, palestre e autolavaggi."] },
      { h: "Differenze tra modelli", b: ["I modelli si differenziano per pressione e dotazioni: la pressione del vapore va da 5 a 10 bar; alcuni modelli hanno l'aspirazione dello sporco sciolto dal vapore, altri l'attacco idrico diretto per il servizio in continuo. Con Socaf non scegli mai da solo: un consulente valuta con te il generatore di vapore giusto per la tua attività e per le tue esigenze."] },
      { h: "Manutenzione", b: ["Con la manutenzione programmata Socaf fissi uno o più interventi l'anno con i tecnici specializzati. Il pronto intervento arriva sul posto entro 48 ore dalla chiamata."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Non c'è batteria: i generatori di vapore Socaf sono elettrici e la ricarica automatica della caldaia ne permette l'uso illimitato."],
      ["Serve il detergente?", "Non è necessario: il vapore ad alta temperatura pulisce e igienizza anche senza detergenti. Se serve, tutti i modelli hanno un serbatoio per il detergente."],
      ["Si usa anche su superfici delicate?", "Sì: il vapore secco lavora su tutte le superfici, anche sui materiali delicati."],
      ["Come si evita il calcare?", "Un modello ha una valvola di scarico che svuota completamente la caldaia ed elimina residui d'acqua e calcare; altri hanno in dotazione un kit decalcificante da 10 fialette."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
  },
  "/altri-macchinari/generatori-di-vapore/generatore-di-vapore-eco-air-plus/": {
    correlateTitolo: "Altri generatori di vapore",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/generatori-di-vapore/generatore-di-vapore-gv-8t-plus/": {
    correlateTitolo: "Altri generatori di vapore",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/generatori-di-vapore/generatore-di-vapore-vapor-3000-plus/": {
    correlateTitolo: "Altri generatori di vapore",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/generatori-di-vapore/generatore-di-vapore-vapor-9000/": {
    correlateTitolo: "Altri generatori di vapore",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/generatori-di-vapore/generatori-di-vapore-serie-gv-vesuvio/": {
    correlateTitolo: "Altri generatori di vapore",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/lavatappezzeria/": {
    briciola: "Lavamoquette e lavatappezzeria",
    intro: "Con il sistema a iniezione-estrazione, le lavamoquette Socaf lavano e asciugano in fretta ogni rivestimento in moquette o tessuto.",
    h2: "Le lavamoquette e lavatappezzeria",
    approfondimento: "Come si sceglie una lavamoquette professionale",
    usato: "Altri macchinari usati",
    sezioni: [
      { h: "Perché lavarle", b: ["Con il tempo moquette e tappezzeria accumulano polvere, briciole, macchie e batteri, un rischio per la qualità dell'aria e la pulizia dell'ambiente: per l'igiene serve una pulizia professionale regolare."] },
      { h: "Cosa sono", b: ["Le lavamoquette, o lavatappezzeria, sono macchine che puliscono e igienizzano moquette, tappeti, mobili imbottiti e rivestimenti in tessuto. Con il sistema a iniezione-estrazione lavano a fondo le fibre, aspirano lo sporco e le superfici asciugano in fretta.", "Raggiungono gli strati più profondi della moquette e delle superfici rivestite ed eliminano lo sporco accumulato nel tempo.", "La pulizia migliora l'aspetto delle superfici e aiuta a preservarne più a lungo durata, freschezza e qualità.", ""] },
      { h: "Caratteristiche da valutare", b: ["Per una pulizia efficace, nella scelta di una lavamoquette professionale contano diverse caratteristiche.", "", ["Potenza e prestazioni: una buona potenza di aspirazione e di lavaggio rimuove i residui di sporco e polvere più profondi."], "Per sedili auto, moquette, tappezzerie e poltrone ci sono modelli con doppia turbina di aspirazione; per tessuti imbottiti e interni auto, modelli compatti.", ["Capacità del serbatoio: un serbatoio grande riduce le interruzioni per svuotare e riempire l'acqua sporca e pulita e permette di coprire più superficie senza soste. I serbatoi vanno da 6,2 a 70 litri, a seconda del modello.", "Accessori e ugelli: spazzole intercambiabili e ugelli per fessure, scale o tessuti delicati ampliano gli usi della macchina. Verifica che siano inclusi quelli che ti servono.", "Facilità d'uso e manovrabilità: verifica che abbia un design ergonomico, un manico regolabile e un peso equilibrato, per ridurre l'affaticamento, e comandi intuitivi.", "Qualità costruttiva e durata: verifica materiali e componenti, come la struttura in polipropilene antiurto, la bocchetta infrangibile e il motore con protezione termica per il servizio continuo.", "Facilità di manutenzione e pulizia: la lavamoquette richiede una manutenzione regolare. Verifica che sia facile da pulire, con componenti smontabili, e segui le istruzioni per la manutenzione e la sostituzione di parti come filtri e spazzole."], "", ""] }
    ],
    faq: [
      ["Per cosa si usa?", "Per moquette, tappeti, sedili auto, poltrone e mobili imbottiti, negli autolavaggi, nelle imprese di pulizia, in hotel, uffici, negozi e ristoranti."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello e dagli accessori: la produttività teorica va da 25 a 100 m²/h. Il valore più alto si raggiunge con il set completo di accessori o con il modello per grandi superfici; per scegliere, il dato da confrontare è la superficie di moquette da pulire."],
      ["Come si usa una lavamoquette?", "Togli gli oggetti dalla moquette e aspirala; prova il detergente su una piccola zona poco visibile; pretratta le macchie; riempi il serbatoio con acqua pulita e la dose di detergente consigliata; procedi con movimenti lenti e costanti; lascia asciugare."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", null],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere la migliore lavatappezzeria",
      "Quanto ne sai su lavatappeti e lavatessuti?",
      "Lavamoquette: pulizia da 10 e lode"
    ],
  },
  "/altri-macchinari/lavatappezzeria/aspirolava-socaf-car/": {
    correlateTitolo: "Altri modelli di lavatappezzeria",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/lavatappezzeria/lavatessuti-aspirolava-grace/": {
    correlateTitolo: "Altri modelli di lavatappezzeria",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/lavatappezzeria/lavatessuti-aspirolava-lava/": {
    correlateTitolo: "Altri modelli di lavatappezzeria",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/lavatappezzeria/sabrina/": {
    correlateTitolo: "Altri modelli di lavatappezzeria",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/lavatappezzeria/sw-15/": {
    correlateTitolo: "Altri modelli di lavatappezzeria",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/monospazzole/": {
    briciola: "Monospazzole",
    intro: "Le monospazzole Socaf servono al trattamento professionale, alla manutenzione e alla pulizia di molti tipi di pavimenti e superfici.",
    h2: "Le monospazzole",
    approfondimento: "Perché scegliere una monospazzola per pavimenti",
    usato: "Altri macchinari usati",
    faq: [
      ["Su quali pavimenti si usa?", "Su granito, marmo, legno, gres, cotto, pietra, parquet, klinker e cemento."],
      ["A cosa serve una monospazzola?", "Lavare, lucidare, levigare, stuccare, cristallizzare e igienizzare i pavimenti, e vetrificare il marmo. Con la scarificatura tratta anche i pavimenti più difficili."],
      ["Come si usa una monospazzola?", "Libera l'area da ostacoli; scegli spazzole o pad adatti al materiale; pretratta macchie e sporco ostinato; regola la velocità, più bassa sulle superfici delicate; muoviti lentamente, sovrapponendo le strisce; pulisci bordi e angoli; aspira i residui."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", null],
      ["Si noleggiano?", "Sì: Socaf offre monospazzole a noleggio e anche usate, ricondizionate e garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Pulire con la monospazzola: cosa sapere, come utilizzarla",
      "La monospazzola Socaf: asso nella manica per la pulizia completa",
      "Le 10 regole d'oro per la manutenzione della tua lavapavimenti"
    ],
  },
  "/altri-macchinari/monospazzole/monospazzola-monofase-hg-17-kr-grinder/": {
    correlateTitolo: "Altre monospazzole",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/monospazzole/monospazzola-sb-143-l/": {
    correlateTitolo: "Altre monospazzole",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/nebulizzatori/": {
    briciola: "Nebulizzatori",
    intro: "I nebulizzatori Socaf sono pensati per la nebulizzazione atossica di liquidi detergenti a bassa densità.",
    h2: "I nebulizzatori",
    approfondimento: "Come si sceglie un nebulizzatore professionale",
    usato: "Altri macchinari usati",
    sezioni: [
      { h: "Cosa sono", b: ["I nebulizzatori professionali sono serbatoi a pressione che spruzzano e vaporizzano liquidi a bassa densità, come detergenti, disinfettanti e oli lubrificanti.", "Sono compatti, robusti e facili da spostare.", "I nebulizzatori Socaf hanno di serie indicatore di livello, imbuto con bordo antiriflusso, che evita la fuoriuscita del liquido durante il riempimento, e pistola nebulizzatrice.", "", "Nebulizzano il liquido in gocce minuscole, che restano aggrappate alle superfici trattate: così ottimizzano l'azione del prodotto e ne riducono il consumo."] },
      { h: "Come si scelgono", b: ["I nebulizzatori Socaf sono in acciaio verniciato o inox, con capacità da 24 a 100 litri."] },
      { h: "Dove si usano", b: ["Si usano dall'industria all'alimentare, dal giardinaggio all'agricoltura e all'allevamento fino alla garagistica: per il lavaggio e la lubrificazione di automezzi, la distribuzione di oli disarmanti e la nebulizzazione di disinfettanti."] }
    ],
    faq: [
      ["Che liquidi si nebulizzano?", "Liquidi a bassa densità: detergenti, disinfettanti, oli lubrificanti e oli disarmanti. Non vanno usati con liquidi infiammabili o corrosivi."],
      ["Serve l'aria compressa?", "Solo per caricarli: si pressurizzano con aria a 6-8 bar e poi lavorano in autonomia, senza collegamento continuo alla rete."],
      ["Che capacità hanno?", "Da 24 a 100 litri, in acciaio verniciato o inox."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", null],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
  },
  "/altri-macchinari/nebulizzatori/nebulizzatori-24lt-50lt-100lt/": {
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/pulizia-pannelli-solari/": {
    briciola: "Pulizia dei pannelli solari",
    intro: "Socaf fornisce la serie SOLAR, macchine per pulire i pannelli solari e fotovoltaici con acqua di rete filtrata, senza saponi né detergenti. Una pulizia periodica corretta evita una perdita di resa dall'8% al 30%.",
    h2: "Le macchine per la pulizia dei pannelli solari",
    approfondimento: "Perché è importante pulire i pannelli fotovoltaici?",
    usato: "Altri macchinari usati",
    sezioni: [
      { h: "Efficienza energetica", b: ["Nel tempo lo strato di vetro o di materiale plastico che protegge le celle fotovoltaiche è soggetto all'accumulo di sporco, polvere, foglie e detriti.", "Questi depositi riducono la quantità di luce solare che raggiunge le celle, diminuendo così l'efficienza degli impianti solari.", "Una pulizia regolare dei pannelli solari consente di massimizzare l'energia catturata e, di conseguenza, la produzione di elettricità."] },
      { h: "Durata dei pannelli", b: ["Nel lungo periodo l'accumulo di detriti e sporco rischia di danneggiare i pannelli fotovoltaici.", "Il rischio è una durata utile più breve e la sostituzione più frequente dei pannelli.", "La pulizia regolare è una manutenzione adeguata che serve ad allungare la vita dei pannelli e a ridurre i costi di sostituzione."] },
      { h: "Ritorni economici", b: ["Gli impianti fotovoltaici rappresentano un investimento significativo.", "Lavare i pannelli è un investimento minimo di tempo e risorse: una corretta pulizia costa meno del valore dell'energia persa senza pulirli.", "Maggiore è la produzione di energia solare, minori saranno le bollette energetiche e più rapidamente verrà ripagato l'investimento iniziale."] }
    ],
    faq: [
      ["Perché si lava con acqua pura?", "Perché l'acqua di rete contiene sali minerali che, asciugandosi, lasciano residui di calcare e aloni sui pannelli e riducono la luce che arriva alle celle. Con acqua pura, senza sali minerali né detergenti, i pannelli restano trasparenti."],
      ["Quanto tempo serve per lavare un impianto?", "Dipende dalle dimensioni dell'impianto e dal modello. Con il lavaggio in osmosi, un impianto da 10 kW, con 80 m² di pannelli, si lava in un tempo che va da 24 minuti a un'ora; un impianto da 1.000 kW, con 7.560 m² di pannelli, richiede da 38 a 98 ore. Per scegliere la macchina, conta la superficie di pannelli da lavare."],
      ["Come funziona una lavapannelli?", "Filtra l'acqua di rete con un pre-filtro, un filtro a carboni attivi e una membrana osmotica, che toglie i sali minerali. Poi lava in due modi: solo con acqua osmotizzata, oppure con un prelavaggio ad alta pressione per lo sporco più ostinato e un risciacquo finale a bassa pressione con acqua pura. Il prelavaggio è disponibile sui modelli con pompa ad alta pressione."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Il filtro osmotico a membrana, a cartuccia, si sostituisce dopo 50.000 o 200.000 litri d'acqua, secondo il modello: il momento del cambio dipende dai litri usati nei lavaggi."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
  },
  "/altri-macchinari/pulizia-pannelli-solari/lava-pannelli-serie-solar/": {
    crumbSottocategoria: "Pulizia dei pannelli solari",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/": {
    briciola: "Vasche lavapezzi",
    intro: "Le vasche lavapezzi Socaf lavano pezzi di varie dimensioni e di diversi settori merceologici, con differenti processi di lavaggio.",
    h2: "Le vasche lavapezzi",
    approfondimento: "Vasche lavapezzi per officina: tipi e usi",
    usato: "Altri macchinari usati",
    sezioni: [
      { h: "Cosa sono", b: ["Le vasche lavapezzi sono macchine per lavare pezzi e componenti di varie dimensioni, in officina e in diversi settori merceologici. Il lavaggio è manuale, con pennello o ugello ad alta pressione, oppure automatico: le vasche con cestello rotante e ugelli ad alta pressione funzionano come una lavastoviglie per i pezzi.", "Sono semplici da usare, si azionano subito e sono efficaci anche sullo sporco più ostinato, su vari tipi di materiale e in ogni settore merceologico."] },
      { h: "Vantaggi", b: ["Il lavaggio veloce accorcia i tempi di pulizia e risparmia fatica all'operatore.", "L'ambiente di lavoro resta più pulito e ordinato e si evita la contaminazione degli scarichi causata dai lavaggi manuali. Puoi lavare con acqua e detergenti riscaldati: acqua calda e alta pressione sono più efficaci contro lo sporco. Puoi usare anche detergenti e prodotti biologici."] },
      { h: "Dove si usano", b: ["Si usano spesso nelle officine, per lavare i prodotti prima della consegna al cliente, e in diversi settori merceologici."] },
      { h: "Differenze tra modelli", b: ["I modelli si differenziano per tipo di lavaggio e per carico: si va da 30 kg di carico nelle vasche manuali più piccole a 400 kg nel cesto delle vasche automatiche. Con Socaf non scegli mai da solo: un consulente valuta con te la vasca lavapezzi giusta per la tua attività e per le tue esigenze."] },
      { h: "Manutenzione", b: ["Con la manutenzione programmata Socaf fissi uno o più interventi l'anno con i tecnici specializzati. Il pronto intervento arriva sul posto entro 48 ore dalla chiamata, con ricambi originali."] }
    ],
    faq: [
      ["Si lava anche con acqua calda?", "Sì: diversi modelli hanno il serbatoio del detergente riscaldato e lavano con detergente a base acqua fino a 60 °C."],
      ["Che processi di lavaggio ci sono?", "Manuale a caldo o a freddo con pennello, manuale ad alta pressione con ugello, automatico con cestello rotante e a solvente. Con Socaf non scegli mai da solo: un consulente valuta con te la vasca lavapezzi giusta per la tua attività e per le tue esigenze."],
      ["Serve un'abilitazione per usarla?", null],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", null],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni macchina usata è ricondizionata in tutte le sue parti e garantita da 3 a 12 mesi."]
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/hp-compact/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/top-cleaner-140-bio-power/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/top-tinwash/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-manuale-eco-110-high-pressure/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-manuale-eco-high-pressure/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-top-cleaner-1200-top-cleaner-1200-power/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-top-cleaner-90-power/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-1150-e-power/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-60/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/altri-macchinari/vasche-lavapezzi/vasca-lavapezzi-washer-750-e/": {
    correlateTitolo: "Altre vasche lavapezzi",
    sezioni: [
      null
    ],
  },
  "/aspiratori/": {
    piuRichieste: { giallo: "Gli aspiratori più richiesti" },
    usatoTitolo: "Anche usato",
    usatoTesto: "Controllati e ricondizionati, gli aspiratori usati hanno l'efficacia di macchine al primo utilizzo.",
    usato: "Aspiratori usati",
    faq: [
      ["Quali dati tecnici guardare per scegliere un aspiratore?", "Contano tre dati: portata d'aria, potenza del motore e depressione. La portata si sceglie in base ai detriti da aspirare, alle dimensioni dell'ambiente e al tempo disponibile; contano anche i materiali e il fusto."],
      ["Perché usare un aspiratore ATEX?", "L'aspiratore ATEX previene la formazione di fonti di innesco, come l'elettricità statica e il surriscaldamento dei motori. Serve nelle zone a rischio di esplosione: industrie petrolchimiche, raffinerie, industrie farmaceutiche e ambienti con polveri di farine, zucchero e metalli leggeri."],
      ["Gli aspiratori industriali sono rumorosi?", "Dipende dal modello. Isolamento acustico e materiali fonoassorbenti riducono il rumore e rendono l'aspiratore adatto anche ad ambienti sensibili, come uffici e ospedali. Nella gamma Socaf, gli aspiratori professionali sono compatti e silenziosi."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."],
      ["Che assistenza è compresa?", "Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutti gli aspiratori Socaf."]
    ],
    articoli: [
      "Come scegliere i migliori aspiratori industriali?",
      "Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro",
      "Qual è il miglior aspirapolvere professionale?"
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/": {
    briciola: "Aspiratori certificati ATEX",
    intro: "Gli aspiratori Socaf con certificazione ATEX, regolamentata a livello UE, sono idonei alle aree a rischio di esplosione.",
    h2: "Gli aspiratori certificati ATEX",
    approfondimento: "Come si sceglie un aspiratore industriale certificato ATEX",
    usato: "Aspiratori usati",
    sezioni: [
      { h: "Cosa sono", b: ["Gli aspiratori ATEX sono aspiratori industriali certificati secondo la normativa europea ATEX per lavorare nelle zone a rischio di esplosione. Aspirano polveri e solidi, anche combustibili o potenzialmente reattivi, senza creare fonti di innesco."] },
      { h: "Normativa ATEX", b: ["La normativa ATEX regola e valuta l'uso di apparecchiature e macchine nelle zone a rischio di esplosione.", "Negli ambienti a rischio di esplosione un aspiratore ATEX evita infortuni e fermi di produzione.", "L'aspiratore ATEX previene la formazione di fonti di innesco come punti di elettricità statica e surriscaldamento dei motori."] },
      { h: "Dove si usano", b: ["Si usano nei settori dove le polveri rendono l'aria esplosiva: agroalimentare, elettronica, ottica, imballaggi, cementifici e impianti di ceramiche. Per le zone ad alto rischio c'è anche un modello ad aria compressa che aspira gas come idrogeno e acetilene."] }
    ],
    faq: [
      ["Che filtri hanno?", "Filtri in poliestere antistatico e un filtro assoluto di serie; su alcuni modelli è in classe H, con un'efficienza del 99,995%."],
      ["In quali settori servono?", "Nelle aree a rischio di esplosione per la presenza di polveri o gas combustibili. Servono nelle industrie petrolchimiche, nelle raffinerie e nelle industrie farmaceutiche, e dove l'aria si contamina di farine, zucchero, carta, metalli leggeri o altre polveri combustibili."],
      ["Quanto dura un aspiratore professionale?", "La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."],
      ["Che manutenzione richiede?", "Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."]
    ],
    articoli: [
      "Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro",
      "Come scegliere i migliori aspiratori industriali?",
      "Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/aspiratore-industriale-dm-2-el-1-3-d/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/aspiratore-industriale-dm-airex-1-2d/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/aspiratore-industriale-mtl-201-bl/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/aspiratore-industriale-mtl-452/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-certificati-atex/aspiratore-industriale-zefiro-z22/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/": {
    intro: "Gli aspiratori industriali Socaf aspirano polveri, solidi, liquidi e sporco umido. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze.",
    h2: "Gli aspiratori industriali",
    approfondimento: "Come si sceglie un aspiratore industriale per polveri e solidi",
    usato: "Aspiratori usati",
    faq: [
      ["Aspirano anche i liquidi?", "Dipende dal modello: alcuni aspirano polveri, solidi e liquidi, con sporco secco, liquido o umido; altri sono solo per polveri e solidi o per polveri sottili."],
      ["Che fusto scegliere?", "Dipende da cosa si aspira e dall'ambiente. Il fusto fisso è indicato per i liquidi, quello basculante si inclina per scaricare polveri e solidi con facilità. In polipropilene il fusto è flessibile e resiste agli agenti chimici, in acciaio inox resiste a graffi e urti."],
      ["Quanto dura un aspiratore industriale?", "La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."],
      ["Che manutenzione richiede?", "Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere i migliori aspiratori industriali?",
      "Aspiratore industriale MISTRAL 202: un gioiello nell’aspirazione",
      "Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro"
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-452-ds/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-dm3-el-100/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-industriale-dg-50-export-dg-70-export/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-industriale-mistral-202-ds/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-industriale-serie-dm-3-clear-aut-dm-3-clear-aut-endless-bag/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratore-zefiro-el-60-t-el-t4-hd/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratori-industriali-dbf-10-dbf-20-dbf-30/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratori-industriali-dbfv-5-10-20-30/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-industriali/aspiratori-industriali-dg200-dg-300-hd/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/": {
    intro: "Gli aspiratori TECNOIL di Socaf lavorano a uso continuo sulle macchine utensili: aspirano oli, refrigeranti, emulsioni e trucioli, separano i trucioli dai liquidi e rimettono i liquidi filtrati nella macchina.",
    h2: "Gli aspiratori per olio e trucioli",
    approfondimento: "Come si sceglie un aspiratore per olio e trucioli da officina",
    usato: "Aspiratori usati",
    sezioni: [
      { h: "Cosa sono", b: ["Gli aspiratori TECNOIL Socaf sono pensati per l'aspirazione industriale, anche dove pulire espone a fattori di rischio.", "Aspirano polveri e residui solidi di lavorazione insieme a liquidi di recupero, oli ed emulsioni, anche misti a fango.", "Monofase o trifase, raccolgono fino a 600 litri e si svuotano con l'inversione del flusso d'aria della turbina, con una pompa o con una valvola di scarico, a seconda del modello.", "", "", "", "Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."] },
      { h: "Come si scelgono", b: ["Gli aspiratori TECNOIL si distinguono soprattutto per la capacità del contenitore, cioè quanti litri di liquidi raccolgono prima di essere svuotati. Contano la quantità di liquidi da raccogliere e il tipo di impiego. Si va da 100 litri, con i modelli più compatti, adatti anche a svuotare vasche, a 600 litri, per la manutenzione quotidiana di più macchine CNC; in mezzo ci sono le versioni da 220 e 400 litri, quest'ultima per gli interventi impegnativi."] },
      { h: "Dove si usano", b: ["Si usano nell'edilizia, nell'industria meccanica e nel trattamento dei metalli: per la manutenzione delle macchine utensili CNC, lo svuotamento di vasche e la separazione del materiale solido e liquido recuperato."] }
    ],
    faq: [
      ["L'olio aspirato si riutilizza?", "Sì: gli aspiratori TECNOIL filtrano oli da taglio e liquidi refrigeranti e li rimettono nella macchina utensile. L'olio refrigerante si riutilizza e il fermo macchina si riduce, con l'intervento di un solo operatore."],
      ["Lavorano in continuo?", "Sì: sono pensati per carichi di lavoro pesanti e continuativi, fino a 24 ore al giorno."],
      ["Quanto dura un aspiratore professionale?", "La durata indicata per un aspiratore industriale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."],
      ["Che manutenzione richiede?", "Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere i migliori aspiratori industriali?",
      "Aspiratori industriali per il controllo di zone a rischio in ambiente di lavoro",
      "Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/aspiratore-tecnoil-220-if/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/aspiratore-tecnoil-600/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/aspiratore-tecnoil-dm-40-oil/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/serie-tecnoil-tc-100-if-tc-100-mpi/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-per-olio-e-trucioli/serie-tecnoil-tc-400-if-tc-400-t43/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-professionali/": {
    intro: "Gli aspiratori professionali Socaf, compatti e silenziosi, aspirano lo sporco secco e, a seconda del modello, anche i liquidi. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze.",
    h2: "Gli aspiratori professionali",
    approfondimento: "Come si sceglie un aspirapolvere professionale o un aspiraliquidi",
    usato: "Aspiratori usati",
    faq: [
      ["Quanto dura la batteria?", "Fino a 60 minuti con una carica completa: è l'autonomia del modello a batteria da 36 V. Gli altri modelli vanno a cavo, con un cavo da 8 a 15 m."],
      ["Quanto dura un aspiratore professionale?", "La durata indicata per un aspiratore professionale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."],
      ["Che manutenzione richiede?", "Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."],
      ["Aspira anche i liquidi?", "Dipende dal modello: alcuni aspirano polveri e liquidi, altri solo polveri e sporco secco."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."]
    ],
    articoli: [
      "Qual è il miglior aspirapolvere professionale?",
      "Il migliore aspirapolvere professionale per edilizia",
      "Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro"
    ],
  },
  "/aspiratori/aspiratori-professionali/aspiratore-professionale-as-130-270-370/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-professionali/aspiratori-spalla-serie-gd-gd5-gd-battery-gd-10/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/aspiratori-professionali/yp-1-6-eco-b/": {
    sezioni: [
      null
    ],
  },
  "/aspiratori/elettroventilatori/": {
    briciola: "Elettroventilatori",
    intro: "I depolveratori ZEFIRO Socaf tengono pulita l'aria negli ambienti di lavoro: un elettroventilatore ad alta portata aspira polveri sottili e fumi in sospensione e, su alcuni modelli, anche i trucioli di lavorazione.",
    h2: "Gli elettroventilatori e i depolveratori",
    approfondimento: "Come si sceglie un elettroventilatore o un depolveratore",
    usato: "Aspiratori usati",
    sezioni: [
      { h: "Cosa sono", b: ["Sono depolveratori: un elettroventilatore con girante ad alta portata d'aria aspira le polveri, un filtro in poliestere a tasche le trattiene e un fusto sganciabile le raccoglie, pronto da svuotare."] },
      { h: "Come si scelgono", b: ["La scelta dipende dalla quantità di polvere e dal tipo di lavorazione. Per l'aspirazione quotidiana delle polveri c'è il modello più compatto; per gli impianti di produzione c'è quello più potente, che muove fino a 2.700 m³/h di aria e raccoglie fino a 100 litri."] },
      { h: "Dove si usano", b: ["Si usano dove ogni giorno si liberano polveri nell'ambiente di lavoro; il modello più potente serve anche a depolverizzare le camere."] }
    ],
    faq: [
      ["Esistono in versione ATEX?", "Sì: i depolveratori ZEFIRO Socaf esistono anche in versione certificata ATEX, per gli ambienti a rischio di esplosione."],
      ["Aspirano anche i trucioli?", "Sì, il modello più potente: oltre alle polveri in sospensione aspira in continuo i trucioli sulle linee di produzione di PVC o alluminio, su troncatrici e CNC."],
      ["Quanto dura un aspiratore professionale?", "La durata indicata per un aspiratore professionale ben mantenuto va da 5 a 10 anni e oltre. Dipende dall'intensità d'uso e dall'ambiente di lavoro: con particelle abrasive o sostanze corrosive la manutenzione va seguita con più attenzione."],
      ["Che manutenzione richiede?", "Pulizia dei filtri, controllo delle cinghie e sostituzione delle parti usurate. Socaf offre il pronto intervento entro 48 ore su tutti gli aspiratori e la manutenzione programmata, con un tecnico in azienda nei giorni concordati."],
      ["Conviene usato o nuovo?", "Dipende dal budget. L'usato garantito Socaf è pensato per le aziende che cercano macchine più economiche senza rinunciare alla qualità: ogni aspiratore usato è ricondizionato in tutte le sue parti e garantito da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere i migliori aspiratori industriali?",
      "Per il tuo aspiratore la manutenzione si fa con 10 regole d’oro",
      "Le 10 regole d'oro per la manutenzione della tua lavapavimenti"
    ],
  },
  "/aspiratori/elettroventilatori/aspiratore-zefiro-ev-420/": {
    correlateTitolo: "Altri elettroventilatori",
    sezioni: [
      null
    ],
  },
  "/aspiratori/elettroventilatori/aspiratore-zefiro-ev-ap-560/": {
    correlateTitolo: "Altri elettroventilatori",
    sezioni: [
      null
    ],
  },
  "/azienda/innovazione-tecnologica/": {
    lede: "Un ufficio studi interno cerca nel panorama mondiale del cleaning le soluzioni tecnologiche da portare nella gamma Socaf: ogni macchina entra solo se soddisfa sei criteri di selezione.",
  },
  "/azienda/lavora-con-noi/": {
    linguetteGruppi: [["Crescita condivisa","Academy","Formazione continua","Onboarding","Feedback strutturati","Idea Box","Smart Working","Sede accogliente","Attenzione al territorio","Welfare aziendale","Attività extra","Entra nel team","Tecnico riparatore","Venditore tecnico commerciale","Socaf Academy Tech","Candidati",""]],
    agganci: {"data-p-lede":[[0,[[0,"In Socaf lavorano oltre 130 persone in 5 sedi tra Lombardia, Veneto e Friuli. Ognuna porta competenze, passioni e storie che arricchiscono il lavoro di ogni giorno."]]]]},
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Info: durata di due settimane, con lezioni in presenza dal lunedì al venerdì, mattina e pomeriggio.",0,["Info: durata di due settimane, con lezioni in presenza dal lunedì al venerdì, mattina e pomeriggio. [DA SOCAF: date della prossima edizione]"],1]
    ],
    lede: "In Socaf lavorano oltre 130 persone in 5 sedi tra Lombardia, Veneto e Friuli. Ognuna porta competenze, passioni e storie che arricchiscono il lavoro di ogni giorno.",
    paginaModulo: "Acconsento a che i miei dati personali vengano utilizzati in accordo con la privacy e cookie policy. *",
  },
  "/idropulitrici/": {
    piuRichieste: { giallo: "Le idropulitrici più richieste" },
    usatoTesto: "Le idropulitrici usate Socaf sono controllate, ricondizionate in ogni parte e in pronta consegna.",
    faq: [
      ["Come si sceglie la dimensione giusta?", "Dipende dalla superficie e dalle ore di utilizzo previste: si va da modelli pensati per un utilizzo fino a 3 ore a modelli per oltre 8 ore. Superfici ampie e turni lunghi richiedono macchine più grandi; per scegliere, il dato da confrontare è per quante ore deve lavorare la macchina."],
      ["Si usano anche all'esterno?", "Sì. Su facciate, muri e persiane si usano le idropulitrici ad acqua calda per pulizia esterna. Dove manca l'alimentazione elettrica, come nei cantieri, lavorano i modelli con motore a scoppio; alcuni modelli elettrici funzionano all'esterno collegati a un generatore di corrente."],
      ["Quanto costa una macchina professionale?", "Il costo di un'idropulitrice varia in base alle sue caratteristiche e all'uso previsto. Socaf propone esclusivamente idropulitrici di fascia alta."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."],
      ["Che assistenza è compresa?", "Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le idropulitrici Socaf."]
    ],
    articoli: [
      "Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro",
      "Idropulitrici ad alta pressione: perché sceglierle"
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/": {
    intro: "Le idropulitrici ad acqua calda Socaf rimuovono sporco, grasso e residui oleosi. L'acqua ad alta temperatura igienizza e riduce i tempi di pulizia.",
    approfondimento: "Come si sceglie un'idropulitrice ad acqua calda professionale",
    sezioni: [
      { h: "Cosa sono", b: ["Le idropulitrici ad acqua calda scaldano l'acqua con un sistema di riscaldamento e la spruzzano ad alta pressione. Il calore scioglie sporco e grasso ostinati con meno fatica per l'operatore e igienizza le superfici. Sono la scelta negli ambienti di lavoro dove la pulizia va completata in tempi brevi."] },
      { h: "Acquisto, usato, noleggio", b: ["Per ogni ambiente di lavoro Socaf propone idropulitrici ad acqua calda nuove, usate e a noleggio. Le macchine usate sono ricondizionate e garantite da 3 a 12 mesi: una soluzione per chi vuole un modello professionale e contenere l'investimento iniziale."] },
      { h: "Perché l'acqua calda", b: ["Dove ci sono grandi superfici da lavare e asciugare in breve tempo, l'acqua calda rimuove lo sporco difficile e oleoso, pericoloso soprattutto per chi lavora.", "L'acqua in pressione e il calore sviluppato da una serpentina agiscono insieme contro lo sporco grasso e difficile da eliminare. La sgrassatura è veloce sulle superfici e sulle componenti di macchine sporche di olio o motori.", "Quando velocità ed efficacia della pulizia sono il primo requisito, anche su spazi molto ampi, un'idropulitrice ad acqua calda è da preferire a una ad acqua fredda. Su alcuni tipi di sporco il lavaggio con acqua calda è più efficace fino al 50%. L'alta temperatura igienizza.", ""] },
      { h: "Scelta del modello", b: ["Il modello si sceglie in base all'alimentazione elettrica disponibile, monofase o trifase, e alle ore di utilizzo continuo. Si va da modelli per oltre 3 ore a modelli per oltre 8 ore di lavoro. Alcuni modelli scaldano l'acqua senza combustione. Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Manutenzione", b: ["Socaf offre la manutenzione programmata delle idropulitrici: nei giorni concordati un tecnico interviene in azienda e verifica tutte le funzioni della macchina. Sulle SPL un microdosatore, all'accensione della caldaia, invia anticalcare dal suo serbatoio all'acqua di alimentazione e impedisce la formazione di calcare nel circuito dell'acqua calda e in serpentina."] }
    ],
    faq: [
      ["Meglio l'acqua calda o l'acqua fredda?", "Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."],
      ["Quale motore scegliere?", "Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."],
      ["Quanto dura un'idropulitrice professionale?", "Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."],
      ["Che manutenzione richiede?", "Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Idropulitrice ad acqua calda: pulizia a vapore",
      "Idropulitrice o pulivapor professionale? Il risultato non cambia",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/idropulitrice-pw-e100-12kw-24-kw/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/idropulitrice-serie-srl-super-200-201-250/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/idropulitrice-tl-150-ts-plus/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/idropulitrici-spl-180-tsi-spl-200-tsi-spl-201-tsi/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-calda/idropulitrici-srl-150-tsi-srl-170-tsi-srl-200-tsi-srl-201/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-fredda/": {
    intro: "Le idropulitrici industriali ad acqua fredda Socaf puliscono ogni giorno macchinari, veicoli ed edifici. Con portate fino a 1.260 l/h e pressioni fino a 250 bar rimuovono anche lo sporco più incrostato.",
    approfondimento: "Come si sceglie un'idropulitrice ad acqua fredda professionale",
    sezioni: [
      { h: "Cosa sono", b: ["L'idropulitrice è la macchina che, con un getto d'acqua ad alta pressione, rimuove lo sporco ostinato e le incrostazioni profonde da superfici solide di diverso materiale. Quella a freddo usa l'acqua a temperatura ambiente e ha un regolatore che permette di adattare la pressione alle esigenze di pulizia."] },
      { h: "Criteri di scelta", b: ["Da valutare per prima è la pressione, cioè la forza con cui il getto d'acqua esce dalla macchina e colpisce le superfici. Più il getto è potente, minore è la fatica dell'operatore per rimuovere le incrostazioni. La pressione massima va da 120 a 250 bar, a seconda del modello.", "La portata è la quantità di acqua che l'idropulitrice pompa in un'ora: si va da 540 a 1.260 l/h. La temperatura dell'acqua si sceglie in base allo sporco e alla superficie: alcuni modelli, con motore raffreddato ad aria forzata, accettano con un kit acqua in ingresso fino a 80 °C.", "Potenza e tipo di motore determinano per cosa e per quanto tempo si usa l'idropulitrice. Più la superficie è grande e più sono le ore di lavoro, più la macchina deve essere grande, così il motore lavora senza surriscaldarsi. A seconda del modello, l'utilizzo continuo arriva fino a 3 ore o supera le 8 ore.", "", "Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Si usano nel settore commerciale, industriale e agricolo. La AF PRO 150-9 è pensata anche per chi ha un'alimentazione elettrica limitata o la usa in esterno con un generatore di corrente."] }
    ],
    faq: [
      ["Meglio l'acqua calda o l'acqua fredda?", "Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."],
      ["Quale motore scegliere?", "Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."],
      ["Quanto dura un'idropulitrice professionale?", "Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."],
      ["Che manutenzione richiede?", "Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza",
      "Idropulitrici ad alta pressione: perché sceglierle",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-fredda/af-k-120-11/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-fredda/af-k-200-15/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-fredda/idropulitrice-af-inox-200-15-200-21-250-15/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-ad-acqua-fredda/idropulitrice-af-pro-150-af-pro-170/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-alte-prestazioni/": {
    briciola: "Idropulitrici ad alte prestazioni",
    intro: "Le idropulitrici ad alte prestazioni puliscono ogni giorno macchinari, veicoli ed edifici. Con pressioni fino a 500 bar e portate fino a 1.800 l/h rimuovono anche lo sporco più incrostato.",
    h2: "Le idropulitrici ad alte prestazioni",
    approfondimento: "Come si sceglie un'idropulitrice ad alte prestazioni",
    sezioni: [
      { h: "Cosa sono", b: ["Le idropulitrici ad altissima pressione Socaf arrivano fino a 500 bar e sono costruite per impieghi continuativi ad alta intensità, anche in cantiere. I modelli elettrici hanno una struttura a gabbia in tubolare che protegge motore e pompa dagli urti, ruote industriali di grande diametro e attacchi per il sollevamento in quota in sicurezza. I modelli autonomi a benzina sono pensati per i lavori più gravosi nel settore industriale."] },
      { h: "Criteri di scelta", b: ["Da valutare per prima è la pressione: più il getto è potente, minore è la fatica dell'operatore per rimuovere le incrostazioni. Su queste idropulitrici la pressione va da 200 a 500 bar.", "La portata, cioè l'acqua pompata in un'ora, va da 900 a 1.800 l/h: sui modelli elettrici si sceglie tra alta portata e alta pressione. La qualità dei componenti si sceglie in base all'intensità d'uso e alla superficie.", "Potenza e tipo di motore determinano per cosa e per quanto tempo si usa la macchina. I modelli elettrici a 400 V lavorano oltre 8 ore; quelli a benzina sono pensati per i grandi lavori industriali.", "", "Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Si usano in cantiere, con le AF SERIE PRO IND, e nei grandi lavori del settore industriale, con la BLITZ CWP."] }
    ],
    faq: [
      ["Meglio l'acqua calda o l'acqua fredda?", "Dipende dallo sporco. Le idropulitrici ad alte prestazioni Socaf sono ad acqua fredda: con pressioni fino a 500 bar rimuovono sporco e incrostazioni. Per sciogliere grasso e olio e igienizzare le superfici servono le idropulitrici ad acqua calda."],
      ["Quale motore scegliere?", "Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore a scoppio, a benzina o diesel, serve dove l'elettricità non c'è, come in zone rurali o cantieri. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."],
      ["Quanto dura un'idropulitrice professionale?", "Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."],
      ["Che manutenzione richiede?", "Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Idropulitrici ad alta pressione: perché sceglierle",
      "Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"
    ],
  },
  "/idropulitrici/idropulitrici-alte-prestazioni/idropulitrice-af-ind-200-30-ind-250-21-ind-350-18/": {
    correlateTitolo: "Altre idropulitrici alte prestazioni",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-alte-prestazioni/idropulitrice-autonoma-a-benzina-blitz-cwp/": {
    correlateTitolo: "Altre idropulitrici alte prestazioni",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-autonome/": {
    intro: "Le idropulitrici autonome Socaf, diesel o a benzina, lavorano anche dove manca l'alimentazione elettrica. Con Socaf non scegli mai da solo: un consulente valuta con te il modello giusto per la tua attività e per le tue esigenze.",
    approfondimento: "Come si sceglie un'idropulitrice autonoma a scoppio",
    sezioni: [
      { h: "Cosa sono", b: ["Le idropulitrici autonome Socaf rimuovono lo sporco con un getto d'acqua ad alta pressione, azionato da un motore a scoppio diesel o a benzina.", "Si differenziano per il motore, diesel o a benzina, e hanno un telaio robusto, pensato per i cantieri.", ""] },
      { h: "Sicurezza e consulenza", b: ["Le idropulitrici autonome Socaf hanno sistemi di sicurezza che proteggono la macchina e chi la usa. Una struttura in tubolare d'acciaio ripara motore e pompa dagli urti e permette di sollevarle in quota in sicurezza. Se la pistola resta rilasciata a lungo, una valvola termica immette acqua fresca in bypass per non surriscaldare la pompa; sulla HC PRO 13 l'OIL ALERT spegne il motore se manca l'olio.", "Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Si usano dove manca l'alimentazione elettrica, come in zone rurali o cantieri edili: le HC PRO sono pensate per i cantieri. Senza rete idrica, la pompa autoadescante consente di alimentarle da una cisternetta o una vasca (HC PRO 10 D con kit opzionale)."] },
      { h: "Scelta del modello", b: ["Si considerano lo spazio da pulire, il tipo di superficie e le dimensioni della macchina. La pressione va da 180 a 250 bar e la portata da 1.020 a 1.080 l/h."] },
      { h: "Manutenzione", b: ["Socaf offre la manutenzione programmata delle idropulitrici: nei giorni concordati un tecnico interviene in azienda e verifica tutte le funzioni della macchina. La pompa a bielle e albero a gomiti richiede minor manutenzione; un riduttore abbassa i giri dal motore alla pompa e riduce l'usura dei componenti."] }
    ],
    faq: [
      ["Meglio l'acqua calda o l'acqua fredda?", "Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."],
      ["Quale motore scegliere?", "Dipende dal lavoro: l'autonoma diesel è per i lavori impegnativi, quella a benzina arriva a una pressione di 250 bar."],
      ["Quanto dura un'idropulitrice professionale?", "Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."],
      ["Che manutenzione richiede?", "Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Idropulitrice a scoppio: pulire grandi superfici senza fatica",
      "Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"
    ],
  },
  "/idropulitrici/idropulitrici-autonome/idropulitrice-ad-acqua-fredda-hc-pro-10-d/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-autonome/idropulitrice-hc-pro-13-l-h/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-impianti-fissi/": {
    briciola: "Idropulitrici a impianto fisso",
    intro: "Le idropulitrici a impianto fisso Socaf sono pensate per gli utilizzi professionali intensivi e continui. Si installano anche in locali diversi dal punto di lavaggio.",
    h2: "Le idropulitrici a impianto fisso",
    approfondimento: "Come si sceglie un'idropulitrice a parete o a impianto fisso",
    sezioni: [
      { h: "Cosa sono", b: ["Le idropulitrici a impianto fisso Socaf sono macchine ad alta pressione con componentistica di alto livello, per il lavaggio con acqua fredda o calda. Su alcuni modelli ad acqua calda l'acqua è scaldata da una caldaia alimentata a metano, che arriva fino a 99 °C.", "Si installano su cavalletti, a parete oppure in locali diversi dal punto di lavaggio, anche all'esterno, e puliscono superfici di ogni dimensione.", "", "", "", "", ""] },
      { h: "Come si scelgono", b: ["La scelta parte dal tipo di sporco, che decide tra acqua fredda e acqua calda. Poi contano l'alimentazione elettrica disponibile, monofase o trifase, e il punto di installazione: per l'esterno ci sono modelli con armadio chiuso a chiave. Per l'acqua calda c'è anche la versione con caldaia a metano. Con Socaf non scegli mai da solo: un consulente valuta con te l'impianto giusto per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Sono per l'ambito professionale con alti carichi di lavoro e utilizzi ripetuti. La PSL è adatta a tutti i settori industriali, in particolare all'alimentare; la HOT MODUS, con armadio coibentato e riscaldato (opzionale), si posiziona all'esterno in inverno."] }
    ],
    faq: [
      ["Meglio l'acqua calda o l'acqua fredda?", "Dipende dallo sporco. L'acqua fredda rimuove sporco e incrostazioni nella pulizia quotidiana di macchinari, veicoli ed edifici. L'acqua calda scioglie grasso e olio, igienizza le superfici e riduce i tempi di pulizia: è indicata in officine, industria alimentare e autofficine."],
      ["Quale motore scegliere?", "Dipende da dove si lavora. Il motore elettrico è facile da usare, richiede poca manutenzione e funziona collegato alla rete elettrica. Il motore trifase è per i lavori intensivi e prolungati in ambito industriale."],
      ["Quanto dura un'idropulitrice professionale?", "Le idropulitrici Socaf sono di fascia alta: con una manutenzione adeguata, alcuni modelli arrivano a 10 anni e oltre. La durata dipende anche dall'intensità d'uso, dall'ambiente di lavoro, dalla qualità dell'acqua e dalla pulizia della macchina."],
      ["Che manutenzione richiede?", "Va seguito il piano del produttore: risciacquo regolare del sistema, pulizia dei filtri e controlli periodici per individuare le parti da sostituire. Socaf garantisce il pronto intervento entro 48 ore e l'assistenza tecnica inclusa in entrambe le formule di noleggio."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'idropulitrice usata conviene a chi vuole risparmiare sui costi iniziali. Le idropulitrici usate Socaf sono controllate e ricondizionate, efficaci come al loro primo utilizzo, e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Come scegliere una idropulitrice: 5 caratteristiche che fanno la differenza",
      "Idropulitrici ad alta pressione: perché sceglierle",
      "Come fare manutenzione a un’idropulitrice? Segui le 10 regole d’oro"
    ],
  },
  "/idropulitrici/idropulitrici-impianti-fissi/idropulitrici-industriali-a-parete-psl-hot/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-impianti-fissi/idropulitrici-industriali-a-parete-psl/": {
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-impianti-fissi/idropulitrici-serie-hot-modus-2015-tst-2021-tst/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/idropulitrici/idropulitrici-impianti-fissi/idropulitrici-sh-solar-5m-1501020g-e-sh-solar-7p-1701200g/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/": {
    intro: "Le lavapavimenti Socaf aspirano i liquidi e lasciano il pavimento asciutto e pulito in una sola passata. Sono macchine professionali progettate per grandi superfici, come magazzini, fabbriche, centri commerciali e altri ambienti industriali: silenziose, efficaci e veloci. Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze.",
    piuRichieste: { giallo: "Le lavapavimenti più richieste" },
    usatoTesto: "Prima di far parte del parco usato, le lavapavimenti vengono ricondizionate in tutte le loro parti.",
    faq: [
      ["Batteria o cavo elettrico?", "Dipende da dove lavori. A batteria la lavapavimenti lavora per diverse ore senza cavo né prese ed è adatta agli spazi estesi. A cavo è collegata alla rete elettrica e ha un'alimentazione continua per i lavori prolungati vicino a una presa."],
      ["Si usano anche all'esterno?", "Sì. Le uomo a terra puliscono interni ed esterni di hotel, ristoranti e scuole; le combinate lavorano dai piccoli spazi interni alle ampie aree esterne. Alcune uomo a bordo montano sistemi di spazzamento e raccolta dei rifiuti per le aree esterne."],
      ["Quali prodotti chimici si usano?", "Si usano detergenti specifici per lavapavimenti, tra cui alcalini e acidi, sgrassanti e disinfettanti, secondo le istruzioni del produttore e le normative di sicurezza. Nel catalogo Socaf ci sono sgrassanti alcalini e disincrostanti acidi adatti alla lavasciuga."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."],
      ["Che assistenza è compresa?", "Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le lavapavimenti Socaf."]
    ],
  },
  "/lavapavimenti/lavapavimenti-verticali/": {
    briciola: "Lavapavimenti verticali",
    intro: "Le lavapavimenti verticali I-MOP uniscono la manovrabilità di un mocio alla potenza di pulizia di una lavapavimenti industriale. Leggere e agili, raggiungono angoli stretti e aree di difficile accesso; il motore a basso consumo e i sistemi di gestione dell'energia riducono al minimo l'uso di acqua e detergenti.",
    h2: "Le lavapavimenti verticali",
    approfondimento: "Come si sceglie una lavapavimenti verticale",
    sezioni: [
      { h: "Cosa sono", b: ["La I-MOP è una lavasciuga automatica per le superfici dure degli spazi interni. Pulisce il 70% più rapidamente del mocio e fino al 30% più rapidamente delle lavasciuga tradizionali; raggiunge tutti i bordi e pulisce sotto ogni ostacolo, quindi servono meno rifiniture a mano."] },
      { h: "Modelli a confronto", b: ["La I-MOP 36 ha una pista di 36 cm e 14 kg di pressione sulle spazzole: è la più piccola e maneggevole. La SOCAF I-MOP e la XL hanno 46 cm e 22,5 kg, per spazi piccoli e medi; la XXL 62 cm e 32 kg, per spazi piccoli e grandi."] },
      { h: "Dove si usano", b: ["Si usano negli spazi interni con pavimenti duri, dai corridoi aperti alle cucine e ai bagni pieni di ostacoli: raggiungono angoli stretti, aree di difficile accesso e spazi ristretti."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Con una carica la I-MOP lavora almeno un'ora senza fermarsi. Due modelli della gamma montano due batterie, che allungano il tempo di lavoro prima della ricarica. Per scegliere, confronta l'autonomia con la durata del turno di pulizia."],
      ["Che superficie riesce a pulire in un'ora?", "Da 700 a 1.800 m² in un'ora, secondo il modello: sono i valori di produttività pratica ed effettiva delle schede. Per scegliere il modello, confronta questo valore con i metri quadri da pulire in ogni turno."],
      ["Quanto è più rapida la I-MOP rispetto al mocio?", "Pulisce il 70% più rapidamente del mocio convenzionale e fino al 30% più rapidamente delle lavasciuga automatiche tradizionali. Raggiunge tutti i bordi e pulisce sotto gli ostacoli."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."]
    ],
  },
  "/lavapavimenti/lavapavimenti-verticali/lavapavimenti-i-mop-36/": {
    crumbSottocategoria: "Verticali",
    correlateTitolo: "Altre lavapavimenti verticali",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-verticali/lavapavimenti-i-mop-xl/": {
    crumbSottocategoria: "Verticali",
    pillolaUsata: "",
    correlateTitolo: "Altre lavapavimenti verticali",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-verticali/lavapavimenti-i-mop-xxl/": {
    crumbSottocategoria: "Verticali",
    pillolaUsata: "",
    correlateTitolo: "Altre lavapavimenti verticali",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-verticali/socaf-i-mop/": {
    crumbSottocategoria: "Verticali",
    correlateTitolo: "Altre lavapavimenti verticali",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-combinate/": {
    intro: "Le lavapavimenti combinate di Socaf consentono un perfetto spazzamento e lavaggio in un'unica passata! Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti combinata giusta per la tua attività e per le tue esigenze.",
    approfondimento: "Come si sceglie una lavapavimenti combinata",
    sezioni: [
      { h: "Cosa sono", b: ["La lavapavimenti combinata è la scelta quando bisogna spazzare e lavare lo stesso pavimento: lo fa in una sola passata, con un solo operatore alla guida.", "Raccoglie detriti, anche grandi, e polveri su qualsiasi superficie e intanto lava con acqua e detergente. È maneggevole, rapida e sicura.", "", "", ""] },
      { h: "Come si scelgono", b: ["Negli spazi stretti lavora la LA 700-110 R, grande come una lavapavimenti uomo a terra; negli ambienti interni o esterni molto ampi la GMG COMBINATA."] },
      { h: "Dove si usano", b: ["Si usano in ambienti di medie e grandi dimensioni: spazi commerciali, supermercati, magazzini, depositi e capannoni industriali, stazioni ferroviarie, aeroporti e parcheggi."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello e dal tipo di batteria: con una sola ricarica le lavapavimenti combinate lavorano senza soste fino a 7 ore, sui modelli uomo a bordo con batterie agli ioni di litio. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: la produttività teorica delle lavapavimenti combinate va da 4.140 a 17.000 m²/h."],
      ["Serve un'abilitazione per usarla?", "Per la LA 700-110 R non serve nessuna formazione."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."]
    ],
  },
  "/lavapavimenti/lavapavimenti-combinate/lavapavimenti-combinata-uomo-a-bordo-gmg/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-combinate/lavapavimenti-socaf-la-700-110-r/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/": {
    intro: "Le lavapavimenti piccole di Socaf, compatte e leggere, sono ideali per la pulizia di aree ristrette e per tutte le tipologie di pavimenti. Le lavasciuga pavimenti piccole sono progettate per la pulizia quotidiana di uffici, hotel e ospedali.",
    approfondimento: "Come si sceglie una lavapavimenti professionale piccola",
    sezioni: [
      { h: "Pulizia e durata", b: ["", "Le lavapavimenti piccole lasciano asciutte e lucide le superfici, fughe comprese; la pressione elevata rimuove le incrostazioni e lucida i pavimenti diseguali.", "Anche con l'uso quotidiano non richiedono cure particolari: ogni componente è studiato per durare nel tempo."] },
      { h: "Componenti e scelta", b: ["La scelta dipende da tre fattori: le ore di utilizzo, il tipo di sporco da rimuovere e l'alimentazione. Il modello a cavo lavora senza limiti di autonomia; quelli a batteria si spostano liberamente, senza bisogno di prese elettriche.", "Per pulire sotto i mobili e a filo muro ci sono i modelli a batteria, che lavano e asciugano in una sola passata. Su alcuni modelli la testata rotante integra i tergipavimento e trattiene l'acqua nella spazzola durante la pulizia.", "Nell'uso di tutti i giorni l'impugnatura regolabile rende la macchina facile da manovrare e da spostare, e il cassetto dell'acqua sporca si toglie e si svuota con facilità. Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze.", ""] },
      { h: "Dove si usano", b: ["Si usano in uffici, negozi, ristoranti, hotel e ospedali: puliscono ogni giorno cucine, bagni, corridoi e aree di passaggio, anche negli spazi commerciali più piccoli."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello. Tra le lavapavimenti piccole a batteria, una lavora fino a un'ora con una carica e ha la batteria al litio sostituibile rapidamente; altre, con batteria agli ioni di litio, si ricaricano velocemente e si usano più volte nella stessa giornata."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: la capacità massima delle lavapavimenti piccole va da 680 a 1.380 m²/h."],
      ["Dove si usano?", "Nella pulizia quotidiana di aree ristrette, come uffici, hotel e ospedali, su tutti i tipi di pavimento."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."]
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-la-360-8-b/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-la-360-8-c/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-mini/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/lavapavimenti-socaf-viva/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-piccole/lavapavimenti-v1/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/": {
    intro: "Le lavapavimenti uomo a bordo di Socaf sono lavasciuga pavimenti che possono essere utilizzate in tutte le situazioni di lavaggio e di asciugatura quotidiana. Le lavapavimenti uomo a bordo dispongono di un sistema che consente di regolare con facilità il flusso dell'acqua, del detergente e la pressione sulle spazzole nei casi in cui sia richiesta una maggiore forza lavante.",
    approfondimento: "Come si sceglie una lavapavimenti industriale uomo a bordo",
    sezioni: [
      { h: "Cosa sono", b: ["La lavapavimenti uomo a bordo unisce la pulizia di una lavapavimenti industriale alla mobilità di un veicolo, con l'operatore seduto alla guida: pulisce ampi spazi in tempi ridotti. Il primo criterio è la superficie: i modelli Socaf, tutti a batteria, vanno dai compatti ai più grandi."] },
      { h: "Scelta e utilizzo", b: ["Si sceglie tra modelli grandi e compatti: un modello grande aumenta la produttività e il comfort di guida. Le uomo a bordo puliscono in modo veloce anche gli spazi congestionati.", "Tra le dotazioni dei modelli ci sono ruote antiscivolo e antitraccia, controllo elettronico della stabilità e controllo in discesa.", "Tutti i modelli lavorano su superfici delicate e resistenti e sono semplici da usare, da spostare e da manutenere.", ""] },
      { h: "Dove si usano", b: ["Si usano su grandi superfici interne, anche in spazi congestionati."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello: con una carica completa le lavapavimenti uomo a bordo lavorano da 2 a 7 ore. Su alcuni modelli l'autonomia massima si raggiunge con la modalità ECO. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: la produttività teorica delle lavapavimenti uomo a bordo va da 3.000 a 10.980 m²/h."],
      ["Serve un'abilitazione per usarla?", "Per la LA 1020-110 B non serve nessuna formazione."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."]
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-mg-pro-e-mg-pro-cylindrical/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-serie-magna/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-socaf-1020-110-b/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-socaf-la-560-67-b/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-socaf-la-651-751-851-110b/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-uomo-a-bordo-mmg-base-e-mmg-cylindrical/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-bordo/lavapavimenti-vip-105/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/": {
    intro: "Le lavapavimenti uomo a terra di Socaf sono la soluzione perfetta per la pulizia di superfici di media dimensione ad alto tasso di frequentazione. Le lavapavimenti uomo a terra sono ideali per la pulizia di interni ed esterni di hotel, ristoranti e scuole.",
    approfondimento: "Struttura e caratteristiche delle lavapavimenti uomo a terra",
    sezioni: [
      { h: "Vantaggi", b: ["Le lavapavimenti uomo a terra Socaf sono progettate per ridurre al minimo manutenzione e costi di esercizio.", "Sono affidabili, durano nel tempo e affrontano lavori gravosi con un alto livello di produttività."] },
      { h: "Struttura e sicurezza", b: ["Si manovrano con facilità: la distribuzione dei pesi bilancia la macchina e rende il lavaggio leggero anche a serbatoio pieno. Le quattro ruote fanno scorrere la struttura portante, in polietilene antiurto nella maggior parte dei modelli.", "Per proteggere chi le usa e gli oggetti intorno non hanno spigoli vivi né parti fisse in metallo.", "Un'elettrovalvola regola il flusso di acqua e detergente ed evita sprechi: la soluzione arriva al centro della spazzola e si distribuisce in modo uniforme su tutta la superficie di lavaggio.", "", ""] },
      { h: "Dove si usano", b: ["Puliscono interni ed esterni di hotel, ristoranti e scuole. I modelli compatti lavorano anche negli spazi angusti e ingombri; quelli a doppia spazzola affrontano grandi superfici e sporco pesante."] },
      { h: "Differenze tra modelli", b: ["I modelli cambiano per larghezza di lavoro, numero di spazzole, tipo di batteria (ad acido, AGM o agli ioni di litio) e dotazioni. Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."] },
      { h: "Manutenzione", b: ["Il filtro è lavabile; su LA 430-30 e LA 500-30 l'allestimento semplice facilita la manutenzione. Con la manutenzione programmata Socaf un tecnico viene in azienda nei giorni concordati e verifica tutte le funzioni della macchina."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello e dal tipo di batteria: l'autonomia arriva fino a 4 ore sui modelli con batterie agli ioni di litio o con la modalità ECO."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: la produttività teorica delle lavapavimenti uomo a terra va da 1.215 a 3.040 m²/h."],
      ["Come si usa una lavapavimenti?", "Leggi il manuale e riempi il serbatoio dell'acqua pulita, aggiungendo se necessario il detergente raccomandato dal produttore. Controlla che il serbatoio dell'acqua sporca sia vuoto, regola spazzole, velocità e pressione e avanza a velocità costante."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole e i dischi abrasivi si sostituiscono prima che siano troppo consumati: l'usura eccessiva danneggia macchina e pavimento. Le lame del tergipavimento si controllano periodicamente; il filtro accanto all'elettrovalvola, se presente, ogni mese."],
      ["Conviene usata o nuova?", "Dipende dal budget. L'usato garantito Socaf è per chi cerca macchine più economiche senza rinunciare alla qualità: le lavapavimenti usate sono ricondizionate in tutte le loro parti, lavano come al primo utilizzo e sono garantite da 3 a 12 mesi."]
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-emx-50-bt-pro/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-industriale-uomo-a-terra-la-430-30-la-500-30/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-socaf-la-410-15-b/": {
    sezioni: [
      null
    ],
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-vip-66-76-bt/": {
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["SPAN","Retail",0,["Ho.Re.Ca."],0],
      ["P","A cappottina. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina."],1]
    ],
    piuRichieste: { giallo: "Le lavastoviglie più richieste" },
    sezioni: [
      { h: "Cosa sono", b: ["Le lavastoviglie professionali lavano stoviglie, bicchieri e vetreria in hotel, ristoranti, bar e catering. La gamma comprende lavabicchieri, lavapiatti anche a cappottina, lavaoggetti, lavastoviglie a traino e i sistemi che trattano l'acqua in ingresso, come addolcitori e impianti a osmosi."] },
      { h: "Come si scelgono", b: ["Si parte da che cosa si lava: bicchieri, piatti, vassoi o utensili. Contano poi l'altezza utile di passaggio, che nella serie AS arriva a 40 cm per vassoi e piatti pizza, e la durezza dell'acqua di rete, che incide sui dosaggi di detergente."] },
      { h: "Tipi a confronto", b: ["Le lavapiatti della serie AS hanno un'altezza utile di passaggio fino a 40 cm, per lavare vassoi, piatti pizza e bicchieri alti. Alcune lavabicchieri hanno l'osmosi inversa integrata. I sistemi di trattamento acqua (filtrazione, decarbonatatori, addolcitori a sale e osmosi inversa) trattano l'acqua che alimenta la lavastoviglie."] },
      { h: "Per quali ambienti", b: ["Le lavastoviglie professionali si usano nel settore Ho.Re.Ca. e nell'industria alimentare, anche in strutture con alti volumi di lavoro. Le lavabicchieri sono indicate per bar, caffetterie, gelaterie e piccola ristorazione."] },
      { h: "Costi indicativi", b: ["[DA DEFINIRE CON SOCAF: fattori che incidono sul costo e formule disponibili, acquisto o noleggio]"] },
      { h: "Manutenzione", b: ["Socaf offre piani di manutenzione programmata per lavastoviglie e lavabicchieri, per prevenire guasti, migliorare le prestazioni e ridurre i consumi energetici. In caso di guasto i tecnici intervengono in tempi rapidi, con ricambi originali e strumenti diagnostici."] }
    ],
    faq: [
      ["Che differenza c'è tra lavabicchieri e lavapiatti?", "La lavabicchieri è compatta, con un cestello pensato per bicchieri e tazze. Tra le lavapiatti ci sono modelli a cappottina con un'altezza di passaggio fino a 56 cm e versioni con PowerWash per pentole e oggetti ingombranti."],
      ["Serve un sistema di trattamento dell'acqua?", "Dipende dall'acqua della zona. L'acqua dura lascia patine su stoviglie, bicchieri e vetreria e richiede più detergente: addolcitori e impianti a osmosi la trattano prima che entri in lavastoviglie e lavabicchieri."],
      ["Quanto costa una lavastoviglie professionale?", null],
      ["Le lavastoviglie professionali si noleggiano?", "Sì: come tutte le macchine Socaf, si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."],
      ["Che assistenza è compresa?", "Presso il tuo locale i tecnici Socaf installano lavastoviglie e lavabicchieri, ne curano la manutenzione e tarano i dosatori di detergente e brillantante. Formano gli operatori e garantiscono il pronto intervento entro 48 ore dalla chiamata."]
    ],
  },
  "/lavastoviglie/lavabicchieri/": {
    sezioni: [
      { h: "Cosa sono", b: ["Le lavabicchieri sono lavastoviglie compatte per bicchieri e tazze, usate in bar, ristoranti, hotel e strutture con alti volumi di lavoro. Su alcuni modelli il cestello misura 400x300 mm, il risciacquo è a temperatura controllata e la filtrazione mantiene pulita l'acqua."] },
      { h: "Acqua e detergenti", b: ["Per la lavabicchieri ci sono impianti a osmosi e addolcitori. Con acque dure si usano anche detergenti specifici, che evitano le patine su bicchieri e vetreria."] },
      { h: "Dove si usano", b: ["Si usano in bar, ristoranti, hotel e altre strutture di ristorazione."] }
    ],
    faq: [
      ["Che differenza c'è tra lavabicchieri e lavapiatti?", "La lavabicchieri è compatta, con un cestello pensato per bicchieri e tazze. La lavapiatti lava piatti e stoviglie nelle cucine professionali, anche con modelli a cappottina e a cappottina doppia."],
      ["Quanti cesti lava in un'ora?", "Dipende dal modello: su alcuni modelli il ciclo di lavaggio da 120 secondi arriva a 30 cesti all'ora, con 2 litri d'acqua per ciclo."],
      ["Serve un addolcitore per l'acqua?", "Con acqua dura sì: l'addolcitore o l'impianto a osmosi trattano l'acqua prima che entri nella lavabicchieri."],
      ["Quali detergenti e brillantanti usare?", "Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."],
      ["Chi installa la macchina e ne cura la manutenzione?", "I tecnici Socaf installano lavastoviglie e lavabicchieri presso il cliente, ne curano la manutenzione, anche programmata, e tarano i dosatori di detergente e brillantante."]
    ],
  },
  "/lavastoviglie/lavabicchieri/aristarco-as40-30-epi-prs-sd/": {
    correlateTitolo: "Altri modelli di lavabicchieri",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavabicchieri/meiko-m-iclean-us/": {
    correlateTitolo: "Altri modelli di lavabicchieri",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavaoggetti/": {
    sezioni: [
      { h: "Cosa sono", b: ["Sono lavastoviglie professionali per pentole, teglie, utensili e parti smontabili dei macchinari da cucina, anche con sporco organico incrostato o essiccato."] },
      { h: "Ammollo e lavaggio", b: ["Lo sporco organico incrostato o essiccato si toglie con detergenti specifici per lavaoggetti, anche con acque dure e molto dure. L'ammollo prepara gli oggetti al lavaggio: 10 minuti in acqua calda, a 40-50 °C, con uno sgrassante a bassa schiuma."] },
      { h: "Dove si usano", b: ["Nelle cucine di ristoranti e hotel e nell'industria alimentare."] }
    ],
    faq: [
      ["Che differenza c'è tra lavaoggetti e lavapiatti?", "La lavapiatti lava piatti, bicchieri e stoviglie. La lavaoggetti, o lavapentole, lava pentole, teglie e utensili, anche con sporco incrostato. Il dosaggio del detergente è più alto: con lo stesso prodotto, da 1,1 a 2 g/L contro 0,8-1,2 g/L, secondo la durezza dell'acqua."],
      ["Quali oggetti si possono lavare?", null],
      ["Serve l'ammollo prima del lavaggio?", "Con lo sporco incrostato o essiccato sì: 10 minuti in acqua calda, a 40-50 °C, con un detergente sgrassante a bassa schiuma, poi il lavaggio in lavaoggetti."],
      ["Quali detergenti usare con acque dure?", "Detergenti specifici per acque dure e molto dure, in polvere o liquidi, dosati con dosatori automatici nella vasca di lavaggio, a 45-60 °C. Il dosaggio cresce con la durezza dell'acqua."],
      ["Chi installa la macchina e ne cura la manutenzione?", "I tecnici Socaf installano impianti industriali per le cucine e fanno assistenza alle lavastoviglie presso il cliente, con piani di manutenzione programmata. I dosatori automatici dei detergenti vanno installati da personale tecnico qualificato."]
    ],
  },
  "/lavastoviglie/lavaoggetti/dihr-lp1-800/": {
    correlateTitolo: "Altri modelli di lavaoggetti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavaoggetti/dihr-lp1-s5-plus/": {
    correlateTitolo: "Altri modelli di lavaoggetti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavaoggetti/meiko-premium-class-m-iclean-pf-s/": {
    correlateTitolo: "Altri modelli di lavaoggetti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","A cappottina. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina."],1],
      ["P","A cappottina doppia. Scheda in arrivo: contenuti da Socaf.",0,["A cappottina doppia."],1]
    ],
    sezioni: [
      { h: "Cosa sono", b: ["Le lavapiatti professionali lavano piatti e stoviglie nelle cucine di hotel, ristoranti e catering. Socaf propone modelli a cappottina e a cappottina doppia."] },
      { h: "Acqua e detergenti", b: ["Il risultato del lavaggio dipende anche dall'acqua: con acqua dura la lavapiatti si abbina a un addolcitore o a un impianto a osmosi."] },
      { h: "Dove si usano", b: ["Si usano nel settore Ho.Re.Ca. (hotel, ristoranti, bar) e nell'industria alimentare."] }
    ],
    faq: [
      ["Quando conviene una lavapiatti a cappottina?", "Quando si lavano oggetti alti: ci sono modelli a cappottina progettati per elevate altezze di carico, disponibili anche con la funzione PowerWash per lavare pentole e oggetti ingombranti."],
      ["Che cosa cambia tra cesto singolo e doppio?", null],
      ["Quanti cesti lava in un'ora?", null],
      ["Quali detergenti e brillantanti servono?", "Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."],
      ["Chi installa la macchina e regola i dosatori?", "I tecnici Socaf installano la macchina, tarano i sistemi di dosaggio del detergente e del brillantante e formano gli operatori. Socaf offre anche piani di manutenzione programmata."]
    ],
  },
  "/lavastoviglie/lavapiatti/aristarco-as50-35-epi-prs-sd-s-tf/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/dihr-ht12-electron-plus/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/meiko-m-iclean-hxl/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/meiko-m-iclean-um/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/meiko-upster-h500/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavapiatti/meiko-upster-u-500/": {
    correlateTitolo: "Altri modelli di lavapiatti",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/lavastoviglie-a-traino/": {
    intro: { giallo: "Le lavastoviglie a traino sono lavastoviglie professionali per la ristorazione. Socaf ne cura l'assistenza tecnica, con interventi rapidi, ricambi originali e piani di manutenzione programmata.", nota: "[DA DEFINIRE CON SOCAF: come funzionano e per quali volumi di lavaggio]" },
    sezioni: [
      { h: "Cosa sono", b: [{ giallo: "Su socaf.it non c'è un testo per « Cosa sono »: da scrivere con Socaf." }] },
      { h: "Acqua e detergenti", b: ["Il risultato del lavaggio dipende anche dall'acqua: con acqua dura la lavastoviglie si abbina a un addolcitore o a un impianto a osmosi."] },
      { h: "Dove si usano", b: [{ giallo: "Su socaf.it non c'è un testo per « Dove si usano »: da scrivere con Socaf." }] }
    ],
    faq: [
      ["Come funziona una lavastoviglie a traino?", null],
      ["Per quanti coperti è indicata?", null],
      ["Quanto spazio serve per installarla?", null],
      ["Quali detergenti e brillantanti usare?", "Dipende dall'acqua: con acque dure e molto dure si usano detergenti specifici e un brillantante per il risciacquo, con acque trattate un additivo dedicato. Il dosaggio cresce con la durezza dell'acqua."],
      ["Che assistenza è compresa?", "Con il noleggio, a breve e a lungo termine, l'assistenza tecnica è inclusa. Per i guasti i tecnici Socaf intervengono entro 48 ore dalla chiamata, con ricambi originali, e offrono piani di manutenzione programmata."]
    ],
  },
  "/lavastoviglie/lavastoviglie-a-traino/meiko-upster-k-m-280/": {
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/trattamento-acqua/": {
    sezioni: [
      { h: "Cosa sono", b: ["Sistemi di filtrazione, decarbonatatori, addolcitori a sale e impianti a osmosi inversa trattano l'acqua che alimenta le lavastoviglie professionali."] },
      { h: "Quale sistema", b: ["Il sistema si sceglie in base alla durezza dell'acqua e alla macchina da alimentare. Filtri e decarbonatatori trattano l'acqua in ingresso; gli addolcitori a sale, anche a doppia vasca, ne riducono la durezza; gli impianti a osmosi inversa sono dedicati a lavastoviglie e lavabicchieri."] },
      { h: "Dove si usano", b: ["Trattano l'acqua di lavastoviglie e lavabicchieri professionali, anche nell'industria alimentare."] }
    ],
    faq: [
      ["Quando serve un addolcitore?", "Quando l'acqua della zona è dura. L'acqua dura lascia patine su stoviglie, bicchieri e vetreria e richiede più detergente: addolcitori e impianti a osmosi la trattano prima che entri in lavastoviglie e lavabicchieri."],
      ["Che differenza c'è tra addolcitore e osmosi inversa?", null],
      ["Ogni quanto si sostituisce la cartuccia del filtro?", null],
      ["Il trattamento acqua cambia il dosaggio del detergente?", "Sì. Il dosaggio del detergente dipende dalla durezza dell'acqua. Con lo stesso detergente si va, per esempio, da 0,8 g/L con acqua dolce (0-15 °F) a 1,2 g/L con acqua dura (oltre 25 °F). Con acque trattate, nel risciacquo si usa un additivo specifico."],
      ["Chi installa il sistema e ne cura la manutenzione?", null]
    ],
  },
  "/lavastoviglie/trattamento-acqua/brita-purity-clean-extra/": {
    correlateTitolo: "Altri modelli per il trattamento dell'acqua",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/trattamento-acqua/brita-purity-clean/": {
    correlateTitolo: "Altri modelli per il trattamento dell'acqua",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/trattamento-acqua/walo-addolcitore-b8020066-av5c/": {
    correlateTitolo: "Altri modelli per il trattamento dell'acqua",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/trattamento-acqua/walo-colibri-150-p/": {
    correlateTitolo: "Altri modelli per il trattamento dell'acqua",
    sezioni: [
      null
    ],
  },
  "/lavastoviglie/trattamento-acqua/walo-colibri-c-150-a-compact/": {
    correlateTitolo: "Altri modelli per il trattamento dell'acqua",
    sezioni: [
      null
    ],
  },
  "/lavatrici/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["SPAN","Essiccatoi Small Pro",0,0,1],
      ["SPAN","Retail",0,["Ho.Re.Ca."],0]
    ],
    intro: "Socaf è partner tecnico delle lavanderie industriali: fornisce lavatrici, lavacentrifughe ed essiccatoi professionali, in vendita e a noleggio, con attrezzature e prodotti, installa gli impianti e fa assistenza sulle macchine presso i clienti.",
    piuRichieste: { giallo: "Le lavatrici più richieste" },
    sezioni: [
      { h: "Cosa sono", b: ["Le lavatrici professionali lavano i tessuti in profondità, con un'azione delicata, e rimuovono le macchie più ostinate. Gli essiccatoi uniscono efficienza energetica e prestazioni: riducono i tempi di asciugatura e le pieghe sui capi."] },
      { h: "Consulenza", b: ["Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Tipi a confronto", b: ["Le lavatrici professionali lavano i tessuti con cicli programmabili e centrifughe ad alta velocità, fino a 1.200 giri/min. Le lavacentrifughe industriali sono free-standing, senza fissaggio a pavimento, e su alcuni modelli un fattore di oltre 350-400 G riduce i tempi di asciugatura. Gli essiccatoi asciugano i capi con un flusso d'aria calda e il controllo dell'umidità; i modelli a pompa di calore riducono i consumi di energia fino al 60% rispetto ai modelli tradizionali."] },
      { h: "Per quali ambienti", b: ["Lavatrici ed essiccatoi professionali si usano nelle lavanderie industriali, nel settore Ho.Re.Ca. (hotel, ristoranti e catering) e negli ambienti sanitari."] },
      { h: "Consumi e costi", b: ["Per il settore Ho.Re.Ca. Socaf offre una consulenza continua per ottimizzare i processi di lavaggio, ridurre i costi operativi e migliorare l'efficienza energetica."] },
      { h: "Manutenzione", b: ["Per il settore Ho.Re.Ca., Socaf offre piani di manutenzione programmata su lavatrici industriali, per prevenire guasti, migliorare le prestazioni e ridurre i consumi energetici. Gli interventi si fanno con ricambi originali e strumenti diagnostici."] }
    ],
    faq: [
      ["Come si sceglie la dimensione giusta?", "Dipende dai volumi di lavaggio. Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."],
      ["Serve fissarla a pavimento?", "Per i modelli free-standing no: si installano senza ancoraggio a pavimento, e i sistemi di bilanciamento riducono vibrazioni e rumore."],
      ["Consumano molta acqua ed energia?", "No: le lavatrici con sistema EcoPower ottimizzano l'uso di acqua ed energia, e gli essiccatoi a pompa di calore riducono i consumi fino al 60% rispetto ai modelli tradizionali."],
      ["Conviene comprarla o noleggiarla?", "Si acquistano o si noleggiano: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te la formula giusta per la tua attività e per le tue esigenze."],
      ["Che assistenza è compresa?", "Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. I nostri tecnici intervengono sulle lavatrici direttamente presso i clienti; nel noleggio l'assistenza tecnica è inclusa in entrambe le formule."]
    ],
  },
  "/lavatrici/essiccatoi/": {
    intro: "Gli essiccatoi professionali Socaf riducono il tempo di asciugatura e le pieghe sui capi, che escono asciutti, soffici e pronti da utilizzare.",
    approfondimento: "Come si sceglie un essiccatoio professionale",
    sezioni: [
      { h: "Cosa sono", b: ["Gli essiccatoi professionali asciugano i capi con un flusso d'aria calda che attraversa la biancheria. Alcuni modelli hanno il controllo dell'umidità, programmi predefiniti o personalizzabili e il cestello in acciaio inox."] },
      { h: "Come si scelgono", b: ["Con Socaf non scegli mai da solo: un consulente valuta con te l'essiccatoio giusto per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["In hotel, lavanderie professionali e centri di cura."] }
    ],
    faq: [
      ["Quanto dura la batteria?", null],
      ["Cos'è un essiccatoio a pompa di calore?", "È un essiccatoio a basso consumo: la tecnologia a pompa di calore (Heat Pump) riduce i consumi di energia fino al 60% rispetto ai modelli tradizionali."],
      ["Rovinano i tessuti?", "Dipende dal modello: su alcuni il calore si distribuisce in modo uniforme e il cestello ha i fori con bordo rialzato, che evitano il contatto della biancheria con spigoli vivi."],
      ["Che manutenzione richiedono?", "Dipende dal modello: su alcuni il filtro è autopulente e il ventilatore richiede una manutenzione minima. Socaf offre anche piani di manutenzione programmata."],
      ["Conviene comprarlo o noleggiarlo?", "Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."]
    ],
  },
  "/lavatrici/essiccatoi/gd450/": {
    correlateTitolo: "Altri modelli di essiccatoi",
    sezioni: [
      null
    ],
  },
  "/lavatrici/essiccatoi/gdz-275/": {
    correlateTitolo: "Altri modelli di essiccatoi",
    sezioni: [
      null
    ],
  },
  "/lavatrici/essiccatoi/gdz-350/": {
    correlateTitolo: "Altri modelli di essiccatoi",
    sezioni: [
      null
    ],
  },
  "/lavatrici/essiccatoi/gdz-600/": {
    correlateTitolo: "Altri modelli di essiccatoi",
    sezioni: [
      null
    ],
  },
  "/lavatrici/fx/": {
    intro: "Le lavatrici professionali FX integrano il sistema EcoPower, che ottimizza l'uso di acqua ed energia. Alcuni modelli hanno cicli programmabili e centrifuga ad alta velocità.",
    approfondimento: "Come si sceglie una lavatrice professionale FX",
    sezioni: [
      { h: "Cosa sono", b: ["Sono lavatrici centrifughe professionali; alcuni modelli hanno tamburo in acciaio inox e centrifuga ad alta velocità, che riduce i tempi di asciugatura."] },
      { h: "Come si scelgono", b: ["Con Socaf non scegli mai da solo: un consulente valuta con te la lavatrice giusta per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Nelle lavanderie industriali e nelle strutture Ho.Re.Ca.: alberghi, ristoranti, catering e bar."] }
    ],
    faq: [
      ["Quanto dura la batteria?", null],
      ["Che cos'è il sistema EcoPower?", "È il sistema integrato in tutte le lavatrici della serie FX che ottimizza l'uso di acqua ed energia e riduce i consumi e i costi operativi."],
      ["I cicli sono programmabili?", "Su alcuni modelli sì: il pannello di controllo programmabile adatta i cicli di lavaggio al tipo di tessuto e alle esigenze del carico."],
      ["Serve fissarla a pavimento?", "No: le lavatrici centrifughe free-standing si installano senza nessun ancoraggio a pavimento, e i sistemi di bilanciamento riducono vibrazioni e rumore."],
      ["Conviene comprarla o noleggiarla?", "Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."]
    ],
  },
  "/lavatrici/fx/fx-105/": {
    correlateTitolo: "Altri modelli FX",
    sezioni: [
      null
    ],
  },
  "/lavatrici/fx/fx-135/": {
    correlateTitolo: "Altri modelli FX",
    sezioni: [
      null
    ],
  },
  "/lavatrici/fx/fx-180/": {
    correlateTitolo: "Altri modelli FX",
    sezioni: [
      null
    ],
  },
  "/lavatrici/lavacentrifughe/": {
    intro: "Le lavacentrifughe professionali Socaf lavano e centrifugano la biancheria.",
    approfondimento: "Come si sceglie una lavacentrifuga professionale",
    sezioni: [
      { h: "Cosa sono", b: ["Sono lavatrici centrifughe industriali: ottimizzano l'uso di acqua, energia e prodotti chimici e si programmano in modo semplice."] },
      { h: "Come si scelgono", b: ["Con Socaf non scegli mai da solo: un consulente valuta con te la lavacentrifuga giusta per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Nelle lavanderie industriali e nelle strutture Ho.Re.Ca.: alberghi, ristoranti, catering e bar."] }
    ],
    faq: [
      ["Quanto dura la batteria?", null],
      ["A cosa serve la centrifuga ad alta velocità?", "A ridurre i tempi di asciugatura: alcuni modelli arrivano a 1.000 giri/min, con un fattore di oltre 350-400 G."],
      ["Serve fissarla a pavimento?", "Dipende dal modello: alcuni sono free-standing e non hanno bisogno di nessun ancoraggio."],
      ["Richiedono molta manutenzione?", "No: sono progettate per una manutenzione ridotta. Socaf offre comunque piani di manutenzione programmata e assistenza presso il cliente."],
      ["Conviene comprarla o noleggiarla?", "Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."]
    ],
  },
  "/lavatrici/lavacentrifughe/gvh80/": {
    sezioni: [
      null
    ],
  },
  "/lavatrici/small-pro/": {
    h1: { giallo: "Essiccatoi Small Pro" },
    intro: { giallo: "Lavatrici, lavacentrifughe ed essiccatoi professionali, anche della linea Small Pro. [DA FORNIRE: testo introduttivo]" },
    approfondimento: { giallo: "Come si sceglie un essiccatoio Small Pro" },
    sezioni: [
      { h: "Cosa sono", b: [{ giallo: "Su socaf.it non c'è un testo per « Cosa sono »." }] },
      { h: "Come si scelgono", b: ["Con Socaf non scegli mai da solo: un consulente valuta con te l'essiccatoio giusto per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: [{ giallo: "Su socaf.it non c'è un testo per « Dove si usano »." }] }
    ],
    faq: [
      ["Quanto dura la batteria?", null],
      ["Che superficie riesce a pulire in un'ora?", null],
      ["Serve un'abilitazione per usarla?", null],
      ["C'è un piano di manutenzione programmata?", "Sì: per le lavatrici industriali e gli altri macchinari dell'Ho.Re.Ca. ci sono piani di manutenzione programmata, per prevenire i guasti, migliorare le prestazioni e ridurre i consumi energetici."],
      ["Conviene comprarlo o noleggiarlo?", "Dipende da quanto usi la macchina. Socaf vende e noleggia lavatrici ed essiccatoi: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."]
    ],
  },
  "/lavatrici/small-pro/gdc201/": {
    correlateTitolo: "Altri modelli Small Pro",
    sezioni: [
      null
    ],
  },
  "/lavatrici/small-pro/gh10/": {
    correlateTitolo: "Altri modelli Small Pro",
    sezioni: [
      null
    ],
  },
  /* 10/12/2026: la famiglia è diventata sottocategoria di Altri macchinari. Intro e titoli sono quelli che il copywriter
     aveva scritto per la pagina famiglia (catalogo.js, 07/12/2026); « h2 » è nuovo (titolo dell'elenco prodotti), da rivedere. */
  "/altri-macchinari/macchine-del-ghiaccio/": {
    intro: "Socaf vende e noleggia fabbricatori di ghiaccio professionali per bar, ristoranti e hotel: modelli a cubetti, pieni o vuoti, e a scaglie granulari, con raffreddamento ad aria o ad acqua.",
    h2: "Le macchine del ghiaccio",
    approfondimento: "Caratteristiche delle macchine del ghiaccio",
    sezioni: [
      { h: "Cosa sono", b: ["Il fabbricatore di ghiaccio CP 20.6 è una macchina professionale per la produzione continua di ghiaccio: i cubetti sono compatti, cristallini e puri e rinfrescano le bevande senza alterarne il gusto."] },
      { h: "Dati tecnici", b: ["Il CP 20.6 produce fino a 20 kg di ghiaccio al giorno e ne conserva fino a 6 kg, per gestire i picchi di richiesta. Il raffreddamento ad aria o ad acqua permette un funzionamento costante anche in condizioni ambientali difficili; l'interfaccia è semplice e il design compatto ne consente l'installazione anche in spazi ristretti."] },
      { h: { giallo: "Tipi a confronto" }, b: [{ giallo: "I fabbricatori a cubetti producono ghiaccio pieno o vuoto. Quelli a scaglie producono ghiaccio granulare, indicato per granite e cocktail, per esporre pesce e frutta e per laboratori di ricerca e ospedali." }] },
      { h: "Per quali ambienti", b: ["Il CP 20.6 è progettato per ambienti come bar, ristoranti, hotel e locali con alti volumi di lavoro."] },
      /* tolta la voce vuota (costi): la pagina sottocategoria ha 5 sezioni; i costi restano nella FAQ « Quanto costa » */
      { h: "Manutenzione", b: ["Il CP 20.6 è in acciaio inossidabile AISI 304, resistente alla corrosione e facile da pulire. Il sistema di autodiagnosi monitora il funzionamento e riduce i tempi di manutenzione."] }
    ],
    faq: [
      ["Come si sceglie la dimensione giusta?", "Dipende da quanto ghiaccio serve ogni giorno e da quanto ne va tenuto di scorta per i picchi. Ci sono modelli compatti da 20 kg di ghiaccio al giorno, con 6 kg di stoccaggio, e modelli da 100 kg in 24 ore, con 15 kg di stoccaggio."],
      ["Che tipo di ghiaccio producono?", "Ghiaccio pieno o vuoto, oppure ghiaccio granulare. Il ghiaccio in granuli è indicato per granite e cocktail e per esporre cibi come pesce e frutta. Il raffreddamento è ad aria o ad acqua."],
      ["Quanto costa una macchina professionale?", null],
      ["Conviene comprarla o noleggiarla?", "Le macchine del ghiaccio si acquistano o si noleggiano: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."],
      ["Che assistenza è compresa?", "Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. L'assistenza tecnica è inclusa in entrambe le formule di noleggio."]
    ],
    elencoProdotti: { giallo: "Elenco dei prodotti di questa famiglia: da fornire." },
  },
  "/noleggio/": {
    faq: [
      ["Qual è la durata minima di noleggio?", "La durata minima è di 1 giorno: il noleggio a breve termine va da 1 giorno a 6 mesi. Il noleggio a lungo termine dura da 24 a 60 mesi."],
      ["La manutenzione è compresa nel canone?", "Sì, nel noleggio a lungo termine, da 24 a 60 mesi: la manutenzione è inclusa nel contratto. L'assistenza tecnica, con i materiali di consumo, è inclusa anche nel noleggio a breve termine."],
      ["La consegna è compresa nel noleggio?", "Sì, nel noleggio a lungo termine: la consegna della macchina è compresa nel contratto, insieme a formazione all'uso, assistenza e manutenzione."],
      ["E se la macchina si guasta durante il noleggio?", "Socaf interviene con il pronto intervento: i tecnici specializzati arrivano sul posto entro 48 ore dalla chiamata."],
      ["Quali macchine si noleggiano?", "Tutte le macchine Socaf: lavapavimenti, spazzatrici, idropulitrici, aspiratori, lavatrici, lavastoviglie e le altre famiglie del catalogo, a breve o a lungo termine."]
    ],
  },
  "/noleggio/idropulitrici/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",1,["[DA DEFINIRE CON SOCAF: accessori, detergenti e carburante per le macchine autonome compresi nel noleggio]"],1],
      ["SPAN","[DA DEFINIRE CON SOCAF: accessori, detergenti e carburante per le macchine autonome compresi nel noleggio]",0,[""],0]
    ],
    usatoTesto: "Le idropulitrici usate sono controllate, ricondizionate e garantite da 3 a 12 mesi.",
    faq: [
      ["Posso provare un'idropulitrice prima di comprarla?", "Sì: con il noleggio provi l'idropulitrice e le sue funzioni prima di impegnarti in un acquisto. È utile quando non conosci ancora il modello o la tecnologia adatta al tuo lavoro."],
      ["Da cosa dipende il canone di noleggio?", "Dipende dal tipo di macchina, dalle sue dimensioni e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."],
      ["Chi forma gli operatori all'uso della macchina?", "Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."],
      ["Le idropulitrici a noleggio sono pronte all'uso?", "Sì: tutte le idropulitrici a noleggio sono ben mantenute e pronte all'uso quando ne hai bisogno."]
    ],
    articoliElenco: "Noleggio idropulitrice: perché scegliere di affittarne una? · Noleggio di macchine per la pulizia: le formule",
    catalogo: "Il catalogo comprende 17 idropulitrici, divise in 5 tipologie.",
  },
  "/noleggio/lavamoquette/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,["[DA DEFINIRE CON SOCAF: periodicità del canone, detergente e accessori compresi nel noleggio della lavamoquette]"],1],
      ["SPAN","[DA DEFINIRE CON SOCAF: periodicità del canone, detergente e accessori compresi nel noleggio della lavamoquette]",0,[""],0]
    ],
    usatoTesto: "Le macchine usate Socaf sono ricondizionate e garantite da 3 a 12 mesi.",
    faq: [
      ["Cosa si pulisce con una lavamoquette?", "Moquette, tappeti, mobili imbottiti e ogni rivestimento in tessuto. La funzione igienizzante della lavamoquette allontana polveri e agenti dannosi per la salute."],
      ["Da cosa dipende il canone di noleggio?", "Dipende dal modello, dalla sua potenza e dalle sue caratteristiche, e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."],
      ["Chi forma gli operatori all'uso della macchina?", "Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."],
      ["Come si sceglie il detergente per la lavamoquette?", "In base al materiale da trattare, come lana, cotone, sintetico o tessuto delicato, e allo sporco da rimuovere, come macchie persistenti o odori. Segui sempre le indicazioni sui detergenti consigliati per la macchina."]
    ],
    articoliElenco: "Lavamoquette: pulizia da 10 e lode · Noleggio di macchine per la pulizia: le formule",
    catalogo: "Le lavamoquette sono tra gli altri macchinari del catalogo.",
  },
  "/noleggio/lavapavimenti/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,["[DA DEFINIRE CON SOCAF: batterie, caricabatterie e detergente compresi nel noleggio delle lavapavimenti]"],1],
      ["SPAN","[DA DEFINIRE CON SOCAF: batterie, caricabatterie e detergente compresi nel noleggio delle lavapavimenti]",0,[""],0]
    ],
    usatoTesto: "Le lavapavimenti usate sono ricondizionate e garantite da 3 a 12 mesi.",
    faq: [
      ["Posso provare una lavapavimenti prima di comprarla?", "Sì: la lavapavimenti si prova gratis nel tuo ambiente di lavoro, senza obbligo d'acquisto, e il trasferimento della macchina è a carico di Socaf."],
      ["Meglio una lavapavimenti a batteria o a cavo?", "Dipende da dove lavori. La lavapavimenti a batteria si muove senza cavi né prese e lavora per più ore senza ricaricare: è adatta agli spazi estesi. Quella a cavo ha alimentazione continua dalla rete ed è adatta ai lavori prolungati vicino a una presa."],
      ["Chi forma gli operatori all'uso della macchina?", "Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."],
      ["Posso prolungare il noleggio?", "Sì, entro la durata della formula: il noleggio a breve termine arriva fino a 6 mesi, quello a lungo termine fino a 60 mesi. A fine noleggio restituisci la lavapavimenti, senza obbligo di acquisto."]
    ],
    catalogo: "Il catalogo comprende 23 lavapavimenti, divise in 5 tipologie.",
  },
  "/noleggio/spazzatrici/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,["[DA DEFINIRE CON SOCAF: batterie e caricabatterie, carburante per le macchine a benzina o diesel e accessori compresi nel noleggio]"],1],
      ["SPAN","[DA DEFINIRE CON SOCAF: batterie e caricabatterie, carburante per le macchine a benzina o diesel e accessori compresi nel noleggio]",0,[""],0]
    ],
    usatoTesto: "Le spazzatrici usate sono controllate, ricondizionate e garantite da 3 a 12 mesi.",
    faq: [
      ["Posso provare una spazzatrice prima di comprarla?", "Sì: la spazzatrice si prova gratis nel tuo ambiente di lavoro, senza obbligo di acquisto, e il trasferimento è a carico di Socaf. Con il noleggio a breve termine provi anche modelli diversi, in base alla superficie da pulire e al tipo di residui."],
      ["Da cosa dipende il canone di noleggio?", "Dipende dal tipo di macchina, dalle sue dimensioni e dalla durata del noleggio. Un consulente Socaf valuta le tue esigenze e ti prepara un preventivo personalizzato."],
      ["Chi forma gli operatori all'uso della macchina?", "Socaf: la formazione all'uso è compresa in entrambe le formule di noleggio ed è personalizzata."],
      ["Le spazzatrici a noleggio sono pronte all'uso?", "Sì: tutte le spazzatrici a noleggio sono ben mantenute e pronte all'uso quando ne hai bisogno."]
    ],
    articoliElenco: "Vantaggi del noleggio di spazzatrici Socaf · Noleggio di macchine per la pulizia: le formule",
    catalogo: "Il catalogo comprende 19 spazzatrici, divise in 3 tipologie.",
  },
  "/pagine-restanti/": {
    sezioni: [
      { h: "Come funziona l'intervento", b: ["La centrale operativa è in costante contatto con le officine mobili, che contano su un magazzino sempre fornito di ricambi originali, gestito da tecnici esperti. Così l'intervento sul posto è veloce."] },
      { h: "Tempi di risposta", b: ["I nostri tecnici specializzati garantiscono il pronto intervento entro 48 ore dalla chiamata del cliente. Chi aderisce alla manutenzione programmata ha anche un canale preferenziale per le urgenze."] },
      { h: null, b: ["Socaf noleggia tutte le sue macchine: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Propone anche macchine usate ricondizionate, con garanzia da 3 a 12 mesi."] },
      null
    ],
  },
  "/prodotti-per-la-pulizia/": {
    faq: [
      ["Che differenza c'è tra detergente e disinfettante?", "Il detergente rimuove sporco, oli e grassi da pavimenti e superfici. Il disinfettante controlla batteri, funghi e virus; i Presidi Medico Chirurgici sono registrati presso il Ministero della Salute. I detergenti disinfettanti fanno entrambe le cose."],
      ["I prodotti si vendono anche all'ingrosso?", "Sì: i prodotti si vendono a confezioni, per esempio 4 taniche da 5 kg o 12 flaconi da 1 litro, e a bancale. I formati più grandi sono cisterne da 1.000 e 1.200 kg."],
      ["Quali detergenti si usano nelle lavasciuga?", "Nelle lavasciuga si usano detergenti alcalini, detergenti acidi, sgrassanti e disinfettanti sviluppati per queste macchine, secondo le istruzioni del produttore e le normative di sicurezza."],
      ["Cosa significa che un prodotto è Ecolabel?", "Significa che il prodotto ha l'Ecolabel UE, il marchio europeo di qualità ecologica che identifica prodotti e servizi a ridotto impatto ambientale durante l'intero ciclo di vita. Socaf offre detergenti Ecolabel UE per bagni, superfici, pavimenti e cucina."],
      ["Fornite anche le schede di sicurezza?", "Sì, per i detergenti della linea GREEN CLEAN: un codice QR in etichetta porta al video d'uso del prodotto e alle schede tecniche e di sicurezza da scaricare."]
    ],
  },
  "/prodotti-per-la-pulizia/attrezzature/": {
    faq: [
      ["Fino a che altezza arrivano manici e aste?", "I manici telescopici in alluminio arrivano a 4,5 metri; le aste telescopiche in alluminio fino a 11 metri."],
      ["Che larghezze hanno i telai per lo spolvero dei pavimenti?", "I telai con placca e snodo vanno da 40 a 100 cm. C'è anche la scopa a forbice da 2 x 100 cm."],
      ["Fornite sistemi a osmosi per il lavaggio dei vetri?", "Sì: le macchine della serie SOLAR lavano vetrate, facciate e infissi con acqua purificata per osmosi, che riduce i depositi di calcare. Il preventivo si fa su richiesta, in base alle esigenze."],
      ["Avete panni monouso per i pavimenti?", "Sì: panni usa e getta con attacco a velcro per il lavaggio, in confezioni da 25, e garze monouso per lo spolvero, in confezioni da 100."]
    ],
    catalogoPdf: "Catalogo Attrezzature 2023",
    comprende: "La categoria comprende: attrezzi e telai per lo spolvero di superfici e pavimenti; scope, scovoli e palette; attrezzi e raschietti per vetri; sistemi a osmosi per il lavaggio dei vetri; mop, frange e panni per il lavaggio dei pavimenti; spingiacqua e tamponi abrasivi; manici e aste telescopiche; secchi e segnali di pavimento bagnato; pattumiere e bidoni carrellati; scale in alluminio.",
  },
  "/prodotti-per-la-pulizia/bclean/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Detergenti professionali e prodotti in carta: 45 detergenti in 8 linee e 5 articoli in carta.",0,["La gamma Bclean comprende 9 linee: 8 di detergenti, con 45 prodotti, e la linea Carta, con 5 articoli."],0]
    ],
    h1: "Bclean",
  },
  "/prodotti-per-la-pulizia/carrelli-per-pulizie/": {
    faq: [
      ["Che capacità hanno carrelli e secchi?", "I carrelli vanno da 25 a 50 litri, anche con due vasche da 25 litri; il NICK HERMETIC monta un secchio da 10 litri. I secchi con strizzino arrivano a 15 litri; il secchio doppio ha due vasche da 8 e 6 litri."],
      ["Sacco e coperchio portasacco sono compresi?", "No: sui carrelli che li montano, sacco plastificato e coperchio portasacco sono accessori complementari, da ordinare a parte."],
      ["Avete un sistema per stendere la cera?", "Sì: spandicera da 35 e da 40 cm e un secchio lavavello con ruote e strizzino per applicare la cera con il vello."],
      ["Quali accessori si montano sui carrelli?", "Strizzatori per mop, ganci, cestini, coperchi portasacco e segnali di pavimento bagnato."]
    ],
    catalogoPdf: "Catalogo Attrezzature 2023",
    comprende: "La categoria comprende: carrelli in plastica, cromati e in acciaio inox; carrelli chiusi, anche per l'housekeeping; secchi con strizzatore, singoli e doppi; carrelli e secchi per l'applicazione della cera; strizzatori e presse; vasche; portamanici e ganci; cestini e coperchi per sacchi; dispenser per minigarze; segnali di pavimento bagnato; tubi per il riempimento dei secchi.",
    panoramica: "I carrelli in plastica sono leggeri e resistenti; quelli in acciaio inox garantiscono resistenza, igiene e durabilità negli ambienti esigenti. I carrelli chiusi tengono il materiale al sicuro dagli agenti esterni.",
  },
  "/prodotti-per-la-pulizia/horeca/": {
    faq: [
      ["Come si dosa il detergente per lavastoviglie?", "Con dosatori automatici installati da personale tecnico qualificato. La dose cambia con la durezza dell'acqua: dolce, media o dura."],
      ["Avete detergenti per la cucina conformi all'HACCP?", "Sì: uno sgrassante per forni, fornelli, cappe, lavelli, piani di lavoro e attrezzature, da usare nel rispetto delle procedure HACCP, e un detergente disinfettante conforme all'HACCP."],
      ["Quali contenitori vanno nel microonde?", "Le scatole in carta kraft e PE, adatte anche ad alimenti caldi a 70 °C per 2 ore; i prodotti in polpa di cellulosa, da -10 a +120 °C; piatti e ciotole in foglia di palma, che vanno anche in freezer."],
      ["Le stoviglie in melamina vanno in lavastoviglie?", "Sì: la melamina è leggera e resistente, si lava in lavastoviglie, regge fino a 70 °C, va in frigorifero e in freezer e non assorbe gli odori."]
    ],
    comprende: "La categoria comprende: detergenti per lavastoviglie e per i piani di lavoro della cucina; accessori per la ristorazione; tovaglie, tovagliette, tovaglioli e sottopiatti; porta menu e accessori per la tavola; contenitori usa e getta, vaschette e contenitori in alluminio per alimenti; sacchetti in kraft, vassoi in cartone e shopper; carta paglia e buste porta posate; la linea cortesia per l'hotellerie; carrelli di servizio.",
    panoramica: "Gli articoli per la tavola e l'asporto sono anche in materiali naturali: bamboo; legno da foreste gestite in modo responsabile; PLA, CPLA, foglia di palma e polpa di cellulosa, compostabili. I detergenti per lavastoviglie hanno dosaggi diversi secondo la durezza dell'acqua e si usano con dosatori automatici installati da personale tecnico qualificato.",
  },
  "/prodotti-per-la-pulizia/carta-e-dispenser/": {
    faq: [
      ["Che piegature di asciugamani accettano i distributori?", "Il distributore per asciugamani piegati accetta le piegature a C, a V e a Z, fino a 400 fogli."],
      ["Che diametro di bobina accettano supporti e cavalletti?", "Il cavalletto con carenatura accetta bobine fino a 280 mm di diametro, il cavalletto in ABS con ruote fino a 420 mm. Il supporto da appoggio o a parete arriva a 350 mm."],
      ["Avete dispenser per gli ambienti HACCP?", "Sì: c'è un dispenser per bobina HACCP con carenatura."],
      ["Che capacità hanno i dispenser per il sapone?", "Da 0,35 a 1,2 litri. Il modello da 1 litro è anche a fotocellula."]
    ],
    catalogoPdf: "Catalogo Carta 2023",
    comprende: "La categoria comprende: asciugamani piegati e in rotolo; bobine asciugatutto; carta igienica in rotoli, intercalata, Mini Jumbo e Maxi Jumbo; lenzuolini medici; carta copriwater e sacchetti igienici; tovaglioli, tovagliette e veline levatrucco; TNT; cavalletti e supporti per bobine; dispenser per asciugamani e carta igienica; dispenser per il sapone; diffusori per deodoranti spray; accessori per il bagno.",
  },
  "/prodotti-per-la-pulizia/detergenti-disinfettanti/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I disinfettanti Socaf servono al settore alimentare e alla ristorazione, a ospedali, case di cura e ambulatori, a scuole, impianti sportivi e comunità."],0],
      ["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Ci sono disinfettanti pronti all'uso senza risciacquo e disinfettanti idroalcolici a rapida azione ed evaporazione. Per i tessuti ci sono disinfettanti adatti a materassi, cuscini, tende, divani, tappeti e moquette."],0]
    ],
    faq: [
      ["Contro quali microrganismi agiscono?", "Contro batteri, funghi e virus. Alcuni prodotti hanno anche azione tubercolicida e sporicida."],
      ["Vanno bene nelle aree alimentari?", "Sì: diversi disinfettanti sono indicati per i piani di autocontrollo HACCP. Le compresse al cloro disinfettano anche attrezzi da cucina e stoviglie, che dopo l'uso si risciacquano abbondantemente con acqua potabile."],
      ["Quanto tempo devono agire?", "Dipende dal prodotto: almeno 5 minuti per l'igienizzante spray delle aree alimentari, 15 minuti per il disinfettante degli impianti dell'acqua, 30 nei protocolli anti-Legionella."],
      ["Esiste un metodo di disinfezione senza cloro?", "Sì: il metodo di deter-disinfezione senza cloro unisce un detergente sgrassante e un disinfettante ad acido peracetico, miscelati in simultanea. Si usa nelle aree alimentari e per lavare i pavimenti in lavasciuga; dopo si risciacqua."]
    ],
    comprende: "La categoria comprende: disinfettanti idroalcolici pronti all'uso; disinfettanti a base di alcol etilico; compresse effervescenti al cloro; disinfettanti sgrassanti; disinfettanti autoasciuganti; disinfettanti per superfici e tessuti; sanitizzanti ai sali quaternari di ammonio; sanitizzanti al cloro in gel; disinfettanti ad acido peracetico per l'industria alimentare; disinfettanti per impianti dell'acqua; salviette igienizzanti per superfici; la linea Biocidi Bclean.",
  },
  "/prodotti-per-la-pulizia/detergenti-enzimatici/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,0,1],
      ["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["Le vasche lavapezzi HP COMPACT e TOP CLEANER 140 BIO POWER lavano i pezzi anche con soluzioni enzimatiche o biologiche, fino a 45 °C."],0],
      ["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Per l'efficacia di un detergente contano la composizione e soprattutto l'utilizzo: Socaf offre consulenza sull'utilizzo adatto ed efficace dei prodotti per la pulizia."],0]
    ],
    comprende: { giallo: "Elenco delle tipologie di questa categoria: da fornire (Socaf)." },
    domandeRiquadro: { giallo: "[DA DEFINIRE CON SOCAF: domande frequenti sulla categoria]" },
  },
  "/prodotti-per-la-pulizia/detergenti-multiuso-sgrassanti/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I detergenti multiuso e sgrassanti servono a uffici, cucine e ristorazione, industrie ed esercizi alimentari, ospedali, scuole, case di riposo e comunità."],0],
      ["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["Rimuovono unto, grassi, oli, residui organici, colle e inchiostri da piani di lavoro, cappe, filtri, attrezzature e macchinari. Per il grasso cotto o carbonizzato ci sono detersolventi super concentrati; per le superfici riflettenti, detergenti a base alcolica a effetto antistatico. Diversi prodotti sono idonei ai piani HACCP; uno sgrassante è conforme ai CAM per gli acquisti pubblici."],0]
    ],
    faq: [
      ["Serve il risciacquo?", "Per i detergenti multiuso pronti all'uso no: sgrassano e asciugano rapidamente senza aloni. Sulle superfici a contatto con alimenti, gli sgrassanti per la cucina si risciacquano abbondantemente con acqua corrente."],
      ["Su quali materiali non si usano?", "Lo sgrassante universale senza risciacquo non è adatto ad ABS e policarbonato; lo sgrassante multiuso per pavimenti non va usato sull'alluminio. Per l'alluminio ci sono sgrassanti a bassa alcalinità."],
      ["A quale diluizione si usano gli sgrassanti concentrati?", "Dipende dal prodotto. Lo sgrassante bicomponente superconcentrato per la cucina si diluisce dal 3 al 5% (da 300 a 500 g ogni 10 litri d'acqua), o di più con lo sporco ostinato. Lo sgrassante multiuso non schiumogeno si diluisce dall'1 al 5%."],
      ["Cosa sono le monodosi?", "Fiale concentrate da 40 g, in confezioni da 30, da diluire in flaconi da 500 ml d'acqua. La fiala si apre senza forbici e la dose è controllata."]
    ],
    comprende: "La categoria comprende: detergenti multiuso pronti all'uso; sgrassanti universali; detergenti per vetri e superfici riflettenti; detergenti antistatici; sgrassanti per grasso cotto e carbonizzato; detergenti per forni, piastre e friggitrici; detergenti per piani di lavoro, fornelli e piastrelle; detergenti schiumogeni per impianti di schiumatura; disincrostanti per macchinari e impianti; detergenti per acciaio e metalli; monodosi concentrate da diluire; alcol etilico denaturato e ammoniaca.",
  },
  "/prodotti-per-la-pulizia/detergenti-pavimenti-parquet/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Socaf mette inoltre a disposizione detergenti per il bucato a mano o in lavatrice, saponi lavamani e detergenti disincrostanti per gli utensili da cucina",0,["I detergenti per pavimenti Socaf coprono la manutenzione ordinaria, la manutenzione straordinaria e i trattamenti speciali, come cere, sigillanti e cristallizzanti."],0],
      ["P","Perché i detergenti possano essere efficaci e funzionare perfettamente è giusto informare sulla loro composizione, ma soprattutto sul loro utilizzo. Per esempio ci sono detergenti pensati per pavimenti e superfici: si tratta di prodotti professionali che oltre a pulire aiutano nella manutenzione e sanificazione, alzando notevolmente il livello di igiene.",0,["I detergenti per la manutenzione ordinaria vanno dai prodotti acidi per il gres porcellanato lucido ai neutri a schiuma controllata, fino agli alcalini sgrassanti; diversi non richiedono risciacquo. Per la manutenzione straordinaria ci sono sgrassanti per le tracce di muletti e pneumatici e disincrostanti per ruggine, calce e residui di cemento. Diversi prodotti sono idonei ai piani di autocontrollo HACCP."],0]
    ],
    faq: [
      ["Che detergente si usa sul gres porcellanato?", "Per la manutenzione quotidiana del gres porcellanato lucido c'è un detergente concentrato senza risciacquo, che impedisce aloni e macchie di calcare e si usa a mano o a macchina. Se il gres è ingrigito per lo sporco nelle microporosità, si usa uno sgrassante alcalino specifico."],
      ["Un detergente normale va bene nella lavasciuga?", "No: nella lavasciuga si usano detergenti sviluppati per queste macchine, che non fanno schiuma o sono a schiuma frenata e proteggono la superficie trattata."],
      ["Come si pulisce un pavimento in marmo senza rovinarlo?", "Si lava con detergenti adatti anche al marmo, senza disincrostanti acidi, che non vanno usati su marmi e graniti. Per proteggerlo e lucidarlo ci sono cristallizzanti per la pietra calcarea ed emulsioni per i pavimenti levigati a piombo."],
      ["Che diluizione si usa per lavare i pavimenti?", "Dipende dal prodotto e dallo sporco. Lo sgrassante per pavimenti si usa dallo 0,3% nei lavaggi ordinari al 4% nel lavaggio di fondo delle superfici molto sporche. In lavasciuga, anche su pavimenti molto sporchi, si usa dall'1 al 3%."]
    ],
  },
  "/prodotti-per-la-pulizia/detersivi-lavanderia-industriale/": {
    faq: [
      ["A che temperatura lavano i detersivi?", "Il detersivo liquido è attivo già a 30 °C; quello per i delicati lava in acqua fredda lana, seta e tessuti colorati."],
      ["Quanto detersivo serve per kg di biancheria?", "Il detersivo liquido concentrato si dosa da 3 a 6 g per kg di biancheria asciutta in prelavaggio e da 8 a 15 g in lavaggio, secondo la durezza dell'acqua e lo sporco."],
      ["Quanto additivo sbiancante si usa?", "Da 4 a 8 g per kg di biancheria asciutta, insieme al normale detersivo, nei lavaggi sopra i 40 °C. Va bene per capi bianchi e colorati."],
      ["Come si disinfetta la biancheria?", "Con le compresse disinfettanti al cloro, indicate anche per la biancheria resistente al cloro."]
    ],
    catalogoPdf: "Catalogo Detergenti 2023",
    comprende: "La categoria comprende: detersivi liquidi per lavatrice; detersivi in polvere; detersivi per delicati, lana e seta; ammorbidenti; additivi sbiancanti e smacchianti; pretrattanti per colli e polsini; prodotti enzimatici per il preammollo; compresse al cloro per disinfettare la biancheria; disincrostanti per lavatrici; la Linea Lavanderia Bclean.",
    panoramica: "I detersivi per indumenti, liquidi e in polvere, lavano in lavatrice o a mano fibre naturali, sintetiche e miste. Gli ammorbidenti si usano nell'ultimo risciacquo; gli sbiancanti hanno un'azione igienizzante e candeggiante.",
  },
  "/prodotti-per-la-pulizia/dispositivi-di-protezione-individuale/": {
    faq: [
      ["I guanti sono adatti al contatto con gli alimenti?", "Sì: ci sono guanti monouso e pluriuso idonei al contatto con ogni tipo di alimento, secondo il Regolamento (CE) 1935/2004 e il Regolamento (UE) 10/2011."],
      ["Avete guanti senza lattice?", "Sì: i guanti monouso in nitrile sono senza lattice, senza polvere e ambidestri. L'assenza di polvere riduce il rischio di dermatiti e contaminazione."],
      ["Avete guanti antitaglio?", "Sì: i guanti da lavoro con maglia in HPPE hanno la resistenza al taglio di livello C, secondo la norma EN 388:2016."],
      ["Che mascherine avete?", "Mascherine FFP2 conformi alla norma EN 149 e mascherine chirurgiche di tipo IIR conformi alla norma UNI EN 14683:2019."]
    ],
    catalogoPdf: "Catalogo DPI 2023",
    comprende: "La categoria comprende: guanti monouso in nitrile, lattice e TPE; guanti pluriuso in lattice e nitrile; guanti da lavoro, anche antitaglio; guanti in pelle; sottoguanti in cotone; visiere; mascherine FFP2; mascherine chirurgiche; camici; tute protettive; copriscarpe monouso; cuffie.",
  },
  "/prodotti-per-la-pulizia/ecolabel/": {
    faq: [
      ["Perché l'Ecolabel conta negli appalti pubblici?", "Nei Criteri Ambientali Minimi (CAM) e negli acquisti verdi della pubblica amministrazione (GPP), le certificazioni EPD ed Ecolabel UE sono lo strumento per valutare le prestazioni ambientali dei prodotti."],
      ["I detergenti Ecolabel si usano in lavasciuga?", "Sì: i detergenti universali Ecolabel per le superfici dure si usano anche in lavasciuga."],
      ["I detergenti Ecolabel vanno bene negli ambienti alimentari?", "Sì, quelli indicati per gli ambienti HACCP, come i disincrostanti a base di acidi organici e i detergenti multiuso per arredi e superfici."],
      ["In che formati sono disponibili?", "In flaconi da 0,5 a 1 litro e in taniche da 5 kg, 4 taniche per confezione. I prodotti GREEN CLEAN sono anche in taniche da 6 a 25 kg."]
    ],
    catalogoPdf: "Catalogo Ecolabel 2023",
    comprende: "La categoria comprende: disincrostanti e anticalcare per bagni e WC; detergenti per superfici, arredi e vetri; detergenti per pavimenti, anche per la lavasciuga; sgrassatori per cucina; prodotti per la deceratura; la linea GREEN CLEAN, che comprende anche detergenti per piatti a mano, lavastoviglie e brillantante; detersivi per lavanderia; lavamani in schiuma; carta igienica, asciugamani e bobine.",
  },
  "/prodotti-per-la-pulizia/igiene-mani/": {
    faq: [
      ["Cosa si usa per togliere olio e grasso dalle mani?", "La pasta lavamani professionale, che rimuove sporco grasso, olio, lubrificanti e idrocarburi."],
      ["Il gel mani è un Presidio Medico Chirurgico?", "Sì: il gel mani è registrato come Presidio Medico Chirurgico. È a base di alcol etilico oltre il 70%, con azione virucida, fungicida e battericida."],
      ["C'è un lavamani adatto agli ambienti alimentari?", "Sì: il detergente lavamani igienizzante inodore è indicato per gli ambienti industriali, alimentari e ospedalieri."],
      ["Quante dosi eroga una ricarica di sapone in schiuma?", "Un sacchetto da 900 ml eroga 2.250 dosi."]
    ],
    catalogoPdf: "Catalogo Detergenti 2023",
    comprende: "La categoria comprende: saponi in crema a pH fisiologico; creme lavamani con microgranuli vegetali; paste lavamani per lo sporco grasso; lavamani igienizzanti inodore; lavamani senza profumo per l'industria alimentare; saponi in schiuma, in sacchetti e cartucce; saponi igienizzanti e creme barriera; gel mani a base di alcol; salviette igienizzanti per le mani; dispenser manuali ed elettronici, a parete e da tavolo; piantane porta dispenser.",
    panoramica: "Il sapone in crema a pH fisiologico è indicato per scuole, comunità e uffici; la crema con microgranuli, a pH epidermico, è adatta a un uso frequente. Il lavamani in cartuccia eroga il sapone in schiuma: una dose da 0,5 ml basta per un lavaggio.",
  },
  "/prodotti-per-la-pulizia/panni-stracci-microfibra/": {
    faq: [
      ["Le spugne sono adatte al contatto con gli alimenti?", "Sì: le spugne per uso alimentare sono idonee al contatto con gli alimenti secondo il Regolamento (CE) 1935/2004."],
      ["A cosa serve il codice colore delle spugne?", "Ogni colore corrisponde a un tipo di alimento: verde per i vegetali, giallo per le carni cotte, rosso per le carni crude, blu per il pesce. Nelle cucine e nelle mense evita la contaminazione da allergeni, come prevede il protocollo HACCP."],
      ["Avete panni per vetri e acciaio inox?", "Sì: panni in microfibra per vetri da 40 x 53 cm e panni in microfibra per acciaio inox da 30 x 32 cm."],
      ["Come si vende il pezzame?", "In scatole o pacchi da 10 kg: bianco in cotone, bianco da lenzuola o colorato chiaro."]
    ],
    catalogoPdf: "Catalogo Panni e spugne 2023",
    comprende: "La categoria comprende: panni in microfibra per superfici, vetri e acciaio inox; panni antibatterici e in PVA; pannispugna; spugne abrasive e antigraffio, anche per uso alimentare; spirali in acciaio inox; TNT in bobina e in fogli; panni usa e getta in TNT; minigarze in rotolo e stese; panni usa e getta per pavimenti; pezzame in cotone; secchi con coperchio per i panni impregnati.",
  },
  "/prodotti-per-la-pulizia/sacchi/": {
    faq: [
      ["Avete sacchi biodegradabili?", "Sì, in tre misure: 50 x 60, 70 x 110 e 90 x 110 cm, in rotolo o stesi."],
      ["Quanti sacchi ci sono in una confezione?", "Da 136 sacchi sfusi per la misura 92 x 120 cm a 1.000 sacchi in rotolo per la misura 50 x 60 cm."],
      ["I sacchi sono in rotolo?", "Sì, in rotoli da 20, 25 o 50 pezzi. Le misure 70 x 105, 92 x 120 e 104 x 130 cm sono sfuse; i sacchi biodegradabili 90 x 110 cm sono stesi, in pacchi da 10."],
      ["Che colori avete?", "Neri, neutri e trasparenti, e colorati in giallo, azzurro, grigio e viola."]
    ],
    catalogoPdf: "Catalogo Sacchi 2023",
    comprende: "La categoria comprende: sacchi in polietilene LDPE, MDPE e HDPE; sacchi neri, neutri e trasparenti; sacchi colorati; sacchi biodegradabili; sacchi in rotolo, stesi o sfusi.",
  },
  "/robot/": {
    piuRichieste: { giallo: "I robot più richiesti" },
    approfondimento: "Vantaggi dei robot per la pulizia industriale",
    sezioni: [
      { h: "Perché un robot", b: ["I robot Socaf portano in azienda tre vantaggi: più tecnologia, più tempo per le attività strategiche e più prestigio per l'immagine aziendale.", "Nelle aziende manifatturiere e nelle imprese di servizi la pulizia robotizzata riduce i margini di errore e si svolge anche quando il personale non è presente, senza interrompere la produzione."] },
      { h: "Attività strategiche", b: ["Il robot spazzatrice pulisce oltre 40.000 m² in una notte e riduce il lavoro manuale.", "Molte aziende riducono i costi non legati direttamente alla produzione: affidare ai robot la pulizia degli ambienti permette al personale di dedicarsi ad attività più remunerative."] },
      { h: "Immagine e impieghi", b: ["Le soluzioni robotiche aumentano il valore di innovazione e l'immagine dell'azienda.", "I robot lavapavimenti e spazzatrici Socaf offrono vantaggi in termini di tempo, costi e sicurezza. Sono indicati dove si pulisce di frequente e il traffico pedonale è alto: ospedali, industrie, logistica, scuole e istituti, aeroporti, retail e centri commerciali."] },
      { h: "Programmazione e sicurezza", b: ["La programmazione è facile e intuitiva e si fa direttamente a bordo macchina. L'utilizzo è duplice, automatico o manuale, e si regolano tutti i parametri di pulizia, tra cui pressione e rotazione delle spazzole, quantità d'acqua e velocità di avanzamento.", "Il riciclo dell'acqua ne riduce il consumo e l'interconnessione con i sistemi di fabbrica permette di ricevere input da remoto, secondo i criteri dell'industria 4.0.", "Gli ECOBOT si muovono in piena sicurezza, senza rischio di urtare mezzi o persone."] },
      { h: "PHANTAS all-in-one", b: ["PHANTAS è un robot lavapavimenti all-in-one per ambienti da 400 a 700 m², con 4 modalità di pulizia. Riconosce pavimenti, ostacoli e macchie di sporco e torna da solo alla base di ricarica."] },
      { h: "Robot lavapavimenti PHANTAS all-in-one", b: ["Phantas è un robot agile e dal design compatto: pulisce in spazi stretti, in punti difficili da raggiungere e lungo i bordi.", "Con la tecnologia \"deep learning\" identifica i tipi di pavimento e riconosce gli ostacoli lungo il percorso. La funzione \"spot cleaning\" rileva in autonomia le macchie di sporco.", "Con workstation e IoT l'intervento umano si riduce al minimo."] }
    ],
    faq: [
      ["Come si sceglie la dimensione giusta?", "Dipende dalla superficie da pulire in ogni turno. Alcuni modelli sono per ambienti piccoli e medi, corridoi stretti o piccole aree; altri puliscono fino a 10.000 m² per turno. Per magazzini, fabbriche e grandi strutture c'è il robot spazzatrice."],
      ["Lavorano anche quando l'azienda è chiusa?", "Sì: la pulizia si programma negli orari in cui il personale non è presente. I modelli con base di ricarica si ricaricano da soli; il robot spazzatrice copre oltre 40.000 m² in una sola notte."],
      ["Si noleggiano?", "Sì: come tutte le macchine Socaf, i robot si noleggiano a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule; consegna e manutenzione nel lungo termine."],
      ["Consumano molta acqua?", "No: i modelli ECOBOT filtrano e riciclano l'acqua di lavaggio. Con un uso quotidiano il sistema di riciclo fa risparmiare fino a 4.000 litri d'acqua al mese con l'ECOBOT 50 PRO e fino a 6.000 con l'ECOBOT 75."],
      ["Che assistenza è compresa?", "Il pronto intervento Socaf arriva entro 48 ore dalla chiamata, con officine mobili e ricambi originali. Con la manutenzione programmata un tecnico viene in azienda nel giorno concordato, verifica il robot e istruisce l'operatore."]
    ],
    articoli: [
      "I robot Socaf: la pulizia ai tempi dell’industria 4.0",
      "Due supporti a CR 700: i robot lavapavimenti",
      "Scegli le lavapavimenti usate: più risparmio, maggiore convenienza"
    ],
  },
  "/robot/robot-lavapavimenti/": {
    briciola: "Robot lavapavimenti",
    intro: "I robot lavapavimenti Socaf lavorano in ambienti trafficati grazie ai sensori; l'ultima generazione anche su pavimenti molto sporchi.",
    h2: "I robot lavapavimenti",
    approfondimento: "Come si sceglie un robot lavapavimenti professionale",
    sezioni: [
      { h: "Cosa sono", b: ["I robot lavapavimenti sono lavasciuga autonome: lavano i pavimenti da sole, senza un operatore alla guida, e grazie ai sensori si muovono in sicurezza anche negli ambienti trafficati. L'ultima generazione pulisce anche i pavimenti molto sporchi ed è adatta alle superfici industriali e di produzione.", "Negli ultimi anni Socaf li ha aggiunti al proprio parco macchine."] },
      { h: "Vantaggi", b: ["Il primo vantaggio è il tempo: il robot pulisce mentre il personale si dedica ad altre attività e il lavoro si pianifica in anticipo. La pulizia si programma anche negli orari in cui l'azienda è chiusa, senza fermare la produzione, ed elimina la fatica del lavaggio manuale. Il robot mantiene lo stesso livello di pulizia in spazi molto ampi, anche con ingombri e ostacoli. Su alcuni modelli il sistema di riciclo filtra e riusa l'acqua: con un uso quotidiano si risparmiano fino a 6.000 litri d'acqua al mese."] },
      { h: "Dove si usano", b: ["I modelli per le grandi superfici lavorano su aree oltre i 1.000 m², pulite spesso e con molto traffico pedonale: ospedali, industrie, logistica, scuole, aeroporti, retail e centri commerciali. I modelli compatti puliscono ambienti piccoli e medi, anche negli spazi ristretti e lungo i bordi."] },
      { h: "Differenze tra modelli", b: ["I modelli si differenziano per dimensioni, larghezza di lavoro e capacità dei serbatoi: i più compatti sono pensati per gli spazi ristretti, i più grandi per l'uso industriale. Con Socaf non scegli mai da solo: un consulente valuta con te il robot giusto per la tua attività e per le tue esigenze."] },
      { h: "Manutenzione", b: ["Con la manutenzione programmata Socaf, un tecnico viene in azienda nel giorno programmato e verifica tutte le funzioni del robot. PHANTAS si collega da solo a una piattaforma cloud, che gli invia gli aggiornamenti software e ne fa la diagnostica da remoto."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello e dal tipo di lavoro: si va da 3 ore in lavaggio a 18 ore in spazzamento, e la ricarica richiede da 2 a 5 ore. Per scegliere, il dato da confrontare è la durata del turno di pulizia."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: si va da 400 a 2.500 m²/h, e il modello più grande pulisce fino a 10.000 m² per turno di lavoro. Per scegliere, il dato da confrontare è la superficie da pulire in ogni turno."],
      ["Come si programma?", "Dal pannello a bordo macchina, con una programmazione semplice. Si regolano pressione e rotazione delle spazzole, quantità d'acqua e velocità di avanzamento, e il robot lavora sia in automatico sia in manuale. Su alcuni modelli la pulizia si controlla anche da remoto, con un'app."],
      ["Riconoscono gli ostacoli?", "Sì: LiDAR, telecamere di profondità 3D e sensori anticollisione riconoscono gli ostacoli e il robot li evita. Alcuni modelli rilevano ostacoli a partire da 20 mm di altezza e riconoscono anche i tipi di pavimento e le macchie di sporco."],
      ["Conviene comprarla, noleggiarla o prenderla usata?", null]
    ],
    articoli: [
      "Due supporti a CR 700: i robot lavapavimenti",
      "I robot Socaf: la pulizia ai tempi dell’industria 4.0",
      "Le 10 regole d'oro per la manutenzione della tua lavapavimenti"
    ],
  },
  "/robot/robot-lavapavimenti/ecobot-50/": {
    sezioni: [
      null
    ],
  },
  "/robot/robot-lavapavimenti/ecobot-75/": {
    sezioni: [
      null
    ],
  },
  "/robot/robot-lavapavimenti/robot-lavapavimenti-phantas/": {
    sezioni: [
      null
    ],
  },
  "/robot/robot-spazzatrici/": {
    briciola: "Robot spazzatrici",
    intro: "I robot spazzatrici Socaf spazzano e aspirano da soli le grandi superfici industriali: magazzini, fabbriche e grandi strutture.",
    h2: "I robot spazzatrici",
    approfondimento: "Come si sceglie un robot spazzatrice industriale",
    sezioni: [
      { h: "Cosa sono", b: ["I robot spazzatrici sono macchine professionali automatiche, adatte alla pulizia di pavimenti di grandi superfici commerciali e industriali.", "Le necessità di pulizia, igienizzazione e spazzamento degli ambienti di lavoro evolvono: per questo Socaf ha introdotto macchinari robotizzati nella sua fornitura.", "Lavorano da soli, senza bisogno dell'intervento umano, e riducono i costi di manodopera. Si programmano dall'ampio display integrato con una semplice applicazione software, senza alcun supporto esterno.", "Sono adatti sia alle pavimentazioni dure sia a moquette e tessuti.", ""] },
      { h: "Come si scelgono", b: ["Socaf valuta l'area, il tipo e la quantità di sporco e il tempo di utilizzo, poi conferma la scelta con un sopralluogo e un test in azienda. Con Socaf non scegli mai da solo: un consulente valuta con te il robot spazzatrice giusto per la tua attività e per le tue esigenze."] },
      { h: "Dove si usano", b: ["Si usano in magazzini, fabbriche e strutture di grandi dimensioni. La BEETLE lavora anche con scarsa illuminazione, in aree con attività frequenti e in vasti spazi aperti."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Da 4 a 8 ore con una carica. Il robot spazzatrice ha una batteria LFP e una docking station per la ricarica autonoma, che gli permette di lavorare 24 ore su 24, 7 giorni su 7."],
      ["Che superficie riesce a pulire in un'ora?", "Fino a 3.240 m² all'ora: è l'efficienza di pulizia teorica, con una larghezza di pulizia di 750 mm."],
      ["Conviene comprarlo o noleggiarlo?", "Dipende da quanto usi la macchina. Socaf vende e noleggia i robot: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."],
      ["Puliscono anche lungo i muri?", "Sì: la pulizia arriva a filo muro, lungo i bordi. Il robot si orienta da solo con il LiDAR 3D, che mappa l'ambiente."],
      ["Trattengono le polveri sottili?", "Sì: il filtraggio HEPA trattiene le polveri fini e il cestino raccoglie fino a 45 litri di rifiuti."]
    ],
    articoli: [
      "I robot Socaf: la pulizia ai tempi dell’industria 4.0",
      "Come funziona una macchina lavapavimenti?",
      "Le 10 regole d'oro per la manutenzione della tua lavapavimenti"
    ],
  },
  "/robot/robot-spazzatrici/robot-spazzatrice-beetle/": {
    sezioni: [
      null
    ],
  },
  "/servizi/consulenza-tecnica/": {
    h1: "Consulenza tecnica",
    descrizione: "I nostri professionisti fanno un sopralluogo nella sede del cliente e provano macchine e prodotti sul suo sporco, per consigliare la soluzione adatta.",
  },
  "/servizi/pronto-intervento/": {
    h1: "Pronto intervento",
    descrizione: "Per guasti e malfunzionamenti di tutte le macchine Socaf, comprese lavastoviglie e lavatrici, i nostri tecnici intervengono entro 48 ore dalla chiamata.",
  },
  "/servizi/soluzioni-finanziarie/": {
    h1: "Soluzioni finanziarie",
    descrizione: "Finanziamento a lungo termine, leasing, canone fisso o extra sconti per il pagamento alla consegna: Socaf definisce con ogni cliente la formula adatta.",
    paginaModulo: "Soluzioni di finanziamento",
  },
  "/servizi/supervalutazione-dell-usato/": {
    descrizione: "Quando acquisti una macchina nuova, Socaf valuta la tua macchina usata, la ritira e si occupa dell'eventuale rottamazione.",
  },
  "/settori/assistenza-sociosanitaria/": {
    faq: [
      ["Quali disinfettanti si usano nelle strutture sanitarie?", "Nelle strutture sanitarie si usano concentrati a base di cloro: la dosatrice KALIBRA li dosa con l'acqua e il modello KALIBRA 100 controlla con precisione i PPM di cloro durante la diluizione."],
      ["Che cosa sono i presidi medico-chirurgici?", "Sono disinfettanti registrati presso il Ministero della Salute: nel nome compare la sigla PMC, come in DEORNET CLOR PMC e RIFRAXSAN PMC, entrambi nel catalogo Socaf."],
      ["Come si organizza la pulizia di una casa di riposo?", "Con un piano di lavoro che indica prodotti, dosaggi, frequenze e DPI, e con la formazione del personale. DEORNET CLOR PMC disinfetta pavimenti, sanitari e servizi igienici delle case di riposo; i robot spazzatrici puliscono i pavimenti in autonomia."],
      ["Le macchine per la sanità sono disponibili a noleggio?", "Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."]
    ],
    articoliElenco: "Pulizia negli ospedali: prevenire il rischio infezioni con le lavapavimenti · I-MOP di Socaf: regina in pulizia per il settore sanitario",
    articoliTitolo: "Approfondimenti per la sanità",
    linguette: ["Detersione e disinfezione", "Pavimenti e aspirazione", "Lavanderia della struttura", "Attrezzature e metodi", "Igiene delle mani", "Piano di lavoro"],
    macchine: "Le macchine per la sanità",
    prodotti: { giallo: "I prodotti più usati nella sanità" },
  },
  "/settori/edilizia-cantieri/": {
    sezioni: [
      { h: "Polvere e detriti", b: ["Nei lavori di costruzione e ristrutturazione gli aspiratori professionali rimuovono la polvere di cantiere e i detriti e aiutano a mantenere l'ambiente di lavoro pulito e sicuro. L'AS 130-270-370 è indicato anche per gli interventi post-cantiere."] },
      { h: "Idropulitrici da cantiere", b: ["Le idropulitrici con motore a scoppio, a benzina o diesel, servono dove manca l'alimentazione elettrica, come nei cantieri edili. HC PRO 10 D e HC PRO 13 sono pensate per i cantieri e per lavaggi continuativi ad alta intensità."] },
      { h: "Polveri, oli, trucioli", b: ["Gli aspiratori TECNOIL sono adatti anche all'edilizia: aspirano polveri, trucioli e residui solidi di lavorazione, oli ed emulsioni, anche misti a fango, e lavorano con carichi pesanti e continuativi, fino a 24 ore al giorno."] },
      { h: "Aree ATEX", b: ["Nelle zone a rischio di esplosione servono apparecchi certificati ATEX. L'aspiratore MTL 201 BL, certificato ATEX per zona 20 all'interno e zona 21 all'esterno, è progettato per ambienti industriali come i cementifici."] },
      { h: "Spazzatrici per esterni", b: ["Per le aree di grandi dimensioni e gli ambienti difficili, come i grandi spazi esterni e i cantieri edili, c'è la spazzatrice uomo a bordo PB 180 DK."] },
      { h: "Noleggio in cantiere", b: ["In edilizia le superfici cambiano spesso: noleggiare una motoscopa evita di investire in un mezzo che nel breve termine rischia di diventare inadatto. Anche l'idropulitrice autonoma HC PRO 10 D si noleggia, a breve o a lungo termine."] }
    ],
    faq: [
      ["Quale aspiratore serve in cantiere?", "Gli aspiratori professionali, come l'AS 130-270-370, rimuovono polvere e detriti dei lavori di costruzione e ristrutturazione, anche negli interventi post-cantiere. Per carichi pesanti e continuativi, fino a 24 ore al giorno, ci sono gli aspiratori TECNOIL."],
      ["Quali macchine servono in area ATEX?", "Nelle zone a rischio di esplosione servono apparecchi con la certificazione ATEX, regolamentata a livello UE. Socaf propone aspiratori certificati ATEX come DM AIREX 1/2D e MTL 201 BL, per zona 20 all'interno e zona 21 all'esterno."],
      ["Come si puliscono i pavimenti in resina?", "Le motoscope industriali raccolgono detriti, polveri fini e residui di lavorazione da superfici dure come cemento, resina e asfalto. Per il lavaggio ci sono i robot lavapavimenti ECOBOT 50 PRO ed ECOBOT 75, adatti anche alla resina epossidica."],
      ["Le macchine per il cantiere sono disponibili a noleggio?", "Sì: motoscope e idropulitrici, come l'idropulitrice autonoma HC PRO 10 D, si noleggiano a breve o a lungo termine. In edilizia le superfici cambiano spesso, e il noleggio evita di investire in un mezzo che rischia di diventare inadatto."]
    ],
    articoliElenco: "Il migliore aspirapolvere professionale per edilizia · Motoscopa industriale: guida completa",
    linguette: ["Polvere e detriti", "Idropulitrici da cantiere", "Polveri, oli, trucioli", "Aree ATEX", "Spazzatrici per esterni", "Noleggio in cantiere"],
    prodotti: { giallo: "I prodotti più usati in cantiere" },
  },
  "/settori/horeca/": {
    sezioni: [
      { h: "Prodotti e macchine", b: ["Per il settore Ho.Re.Ca. Socaf propone detergenti, attrezzature e macchine. Per la cucina ci sono detergenti e brillantanti per lavastoviglie professionali, sgrassanti per piani e attrezzature e disincrostanti per la manutenzione delle macchine. In cucina e al bar servono lavastoviglie, lavabicchieri, lavapentole e macchine del ghiaccio. Per pavimenti e superfici ci sono lavapavimenti, spazzatrici, idropulitrici e robot lavapavimenti; per moquette e tessuti, le lavatappezzeria."] },
      { h: "Pulizia di fondo", b: ["Le cucine sono gli ambienti con lo sporco più ostinato: oltre all'igiene quotidiana serve una pulizia di fondo. Gli sgrassanti tolgono il grasso da piani e attrezzature, le idropulitrici ad acqua calda sciolgono grasso e incrostazioni, i generatori di vapore igienizzano le superfici. I tecnici Socaf indicano prodotti, dosaggi e frequenze adatti alla tua cucina e installano anche gli impianti industriali."] },
      { h: "Aree di passaggio", b: ["Hall, corridoi e sale accumulano polvere di continuo e vanno puliti spesso. Le lavapavimenti piccole, compatte e leggere, sono pensate per la pulizia quotidiana degli hotel. I robot lavapavimenti puliscono in autonomia, senza fermare il servizio. All'esterno, per cortili e parcheggi, ci sono spazzatrici e idropulitrici."] },
      { h: "Opzioni di noleggio", b: ["Oltre all'acquisto, Socaf propone il noleggio a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione. Con il lungo termine il canone è costante, segue il reale tempo di utilizzo ed è completamente deducibile, senza ammortamenti. Si noleggiano tutte le macchine Socaf, comprese lavastoviglie e lavatrici."] },
      { h: "Lupo Srl", b: ["Sei il titolare di un ristorante, un hotel o di una azienda di catering? Stai cercando un valido supporto per le tue esigenze di pulizia e igienizzazione? Segui subito l’esempio di chi ci sceglie da tanti anni.", "Come ad esempio la nostra azienda partner Lupo Srl, che ha scelto detergenti, accessori e attrezzature per la pulizia come lavapavimenti, spazzatrici e idropulitrici firmate Socaf per garantire la miglior immagine ai propri ristoranti, offrendo ai proprio clienti il massimo in termini di qualità e stile nel servizio."] },
      { h: "Assistenza tecnica", b: ["Per lavastoviglie, lavabicchieri, lavapentole e lavatrici industriali l'assistenza tecnica Socaf fa manutenzione programmata per prevenire i guasti e interviene in tempi rapidi con ricambi originali, per evitare fermi del servizio."] }
    ],
    faq: [
      ["In quanto tempo interviene l'assistenza?", "Entro 48 ore dalla chiamata: i tecnici del pronto intervento arrivano sul posto con le officine mobili e i ricambi originali."],
      ["Quali macchine servono in area ATEX?", null],
      ["Le macchine sono disponibili a noleggio?", "Sì: si noleggiano tutte le macchine, comprese lavastoviglie e lavatrici, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."],
      ["Come si sceglie la macchina giusta?", "La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi indica la macchina e il processo adatti. La soluzione si prova direttamente nel locale del cliente."]
    ],
    articoliElenco: "La pulizia accoglie i clienti nel tuo hotel",
    linguette: ["Prodotti e macchine", "Pulizia di fondo", "Aree di passaggio", "Opzioni di noleggio", null, "Assistenza tecnica"],
    prodotti: { giallo: "I prodotti più usati nell'Ho.Re.Ca." },
  },
  "/settori/imprese-di-pulizia/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La consulenza personalizzata ti porta alla soluzione più adatta alle esigenze di ogni commessa.",0,[""],0]
    ],
    faq: [
      ["Quale macchina serve per un appalto di pulizia?", "Servono macchine facili da usare per gli operatori e adatte a una gestione flessibile: lavapavimenti uomo a terra per superfici medie molto frequentate, lavapavimenti piccole per le aree ristrette. Con Socaf non scegli mai da solo: un consulente valuta con te la macchina giusta per la tua attività e per le tue esigenze."],
      ["Quanto dura il noleggio a lungo termine?", "Da 24 a 60 mesi, calibrati sull'effettiva durata degli appalti. Il lungo termine comprende consegna, formazione all'uso, assistenza tecnica e manutenzione; per esigenze più brevi c'è il noleggio a breve termine, da 1 giorno a 6 mesi."],
      ["Come si forma il personale sulle macchine?", "Con la formazione dedicata: Socaf prepara gli operatori che usano le macchine e i prodotti di detergenza. Per ogni cliente definisce un piano di lavoro con metodo e tempi di intervento, prodotti, dosaggi, frequenze e DPI richiesti."],
      ["Che assistenza è prevista in caso di fermo macchina?", "L'assistenza sul campo riduce al minimo i tempi di fermo macchina. Il pronto intervento conta su officine mobili, una centrale operativa e un magazzino di ricambi originali, con intervento entro 48 ore dalla chiamata."]
    ],
    articoliElenco: "Attrezzature utilizzate per impresa di pulizie: quante, quali, come utilizzarle · Noleggio di macchine per la pulizia: le formule",
    linguette: ["Consulenza sugli appalti", "Forniture complete", "Flotta 4.0", "Noleggio, usato, finanziamenti", "Formazione e assistenza", null],
    prodotti: { giallo: "I prodotti più usati tra le imprese di pulizia" },
  },
  "/settori/industria/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Nell'industria alimentare non basta curare la produzione: contano anche le richieste del cliente finale, in un quadro di normative rigide. Socaf offre una consulenza tecnica a 360°, sulle macchine per la pulizia e sui prodotti di detergenza, per rispettare le regole e ottimizzare il lavoro degli operatori in modo efficace.",0,[""],0],
      ["P","",0,["Nell'industria alimentare pulizia, sanificazione e disinfezione richiedono interventi accurati, anche più volte al giorno: germi e batteri proliferano in fretta e le normative sono molto rigide. Socaf offre una consulenza tecnica a 360°, su macchine e detergenti, per rispettare le regole e ottimizzare il lavoro degli operatori."],0],
      ["SPAN","[DA DEFINIRE CON SOCAF: testo su igiene e sanificazione nell'industria alimentare]",0,[""],0],
      ["P","",1,["La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."],0],
      ["SPAN","[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un'azienda industriale]",0,[""],0]
    ],
    approfondimento: "Pulizie industriali con Socaf",
    faq: [
      ["Che macchina serve per un capannone di 5.000 m²?", "Una lavapavimenti uomo a bordo: nella gamma Socaf ci sono modelli che lavano fino a 4.675 m² all'ora, con serbatoi che hanno un'autonomia fino a 15.000 m². Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."],
      ["Quali macchine servono in area ATEX?", "Nelle zone a rischio di esplosione servono apparecchi con la certificazione ATEX, regolamentata a livello UE. Socaf propone aspiratori certificati ATEX: il modello dipende dall'area in cui si lavora. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."],
      ["Come si puliscono i pavimenti in resina?", "Con le motoscope industriali, che raccolgono detriti, polveri fini e residui di lavorazione anche dai pavimenti in resina, e con i robot lavapavimenti, adatti anche alla resina epossidica."],
      ["Le macchine per l'industria sono disponibili a noleggio?", "Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe; nel lungo termine anche consegna e manutenzione."]
    ],
    linguette: ["Settori industriali", "Scelta delle macchine", "Soluzioni per comparto", null, "Industria alimentare", "Consulenza tecnica"],
    prodotti: { giallo: "I prodotti più usati nell'industria" },
  },
  "/settori/logistica/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,["La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."],0],
      ["SPAN","[DA DEFINIRE CON SOCAF: testo su come si dimensiona il parco macchine in un'azienda logistica]",0,[""],0]
    ],
    faq: [
      ["Che macchina serve per un capannone di 5.000 m²?", "Una lavapavimenti uomo a bordo: alcuni modelli lavano fino a 4.675 m² all'ora e hanno serbatoi con un'autonomia fino a 15.000 m². Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti giusta per la tua attività e per le tue esigenze."],
      ["Il magazzino si pulisce senza fermare il lavoro?", "Sì: i robot lavapavimenti puliscono in autonomia, senza interrompere l'attività, e le macchine uomo a bordo coprono in fretta le grandi superfici."],
      ["Come si puliscono i pavimenti in resina?", "In due passaggi: le motoscope industriali raccolgono detriti, polveri fini e residui di lavorazione, poi i robot lavapavimenti lavano il pavimento, anche in resina epossidica."],
      ["Le macchine per il magazzino sono disponibili a noleggio?", "Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi."]
    ],
    articoliElenco: "Macchine per la pulizia Socaf a servizio di logistica e trasporti · Motoscopa industriale: guida completa",
    linguette: ["Pulizia professionale", "Macchine per magazzini", "Noleggio con assistenza", "Altri servizi", null, "Consulenza tecnica"],
    prodotti: { giallo: "I prodotti più usati nella logistica" },
  },
  "/settori/officine-metalmeccanica/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,0,1]
    ],
    faq: [
      ["Quale aspiratore serve per oli, emulsioni e trucioli?", "Servono gli aspiratori TECNOIL, a uso continuo: aspirano oli, refrigeranti, emulsioni e trucioli, anche misti a fango, e rimettono i liquidi filtrati nella macchina utensile. Tra i modelli ci sono TECNOIL DM40 OIL e TC 100 IF – TC 100 MPI."],
      ["Come funziona una vasca lavapezzi?", "Ha un cestello rotante e ugelli che spruzzano l'acqua ad alta pressione sui pezzi; lava con acqua e detergenti riscaldati e consuma meno acqua del lavaggio con acqua corrente. Nei modelli manuali, come TOP CLEANER 1200, si usa un pennello a setole rigide."],
      ["A cosa serve l'idropulitrice ad acqua calda?", "Serve a rimuovere sporco, grasso e residui oleosi, anche da motori e componenti delle macchine. L'acqua ad alta temperatura sgrassa, igienizza e riduce i tempi di pulizia, anche su grandi superfici da lavare e asciugare in breve tempo."],
      ["Come scelgo la macchina giusta per la mia officina?", "La consulenza tecnica Socaf analizza le dimensioni dell'area, il tipo di sporco (residui di lavorazione, polvere o liquidi) e il tempo di utilizzo, poi identifica la macchina più adatta. La soluzione proposta si prova nell'ambiente del cliente."]
    ],
    articoliElenco: "Come pulire i pavimenti di un’officina meccanica · Noleggio idropulitrice: perché scegliere di affittarne una? · Motoscopa industriale: guida completa",
    linguette: ["Esigenze dell'officina", "Vasche lavapezzi", "Oli e trucioli", "Idropulitrici a caldo", "Scelta della macchina", "Parco macchine"],
    prodotti: { giallo: "I prodotti più usati in officina" },
  },
  "/settori/pubblica-amministrazione/": {
    faq: [
      ["Come si disinfettano scuole e uffici?", "Nei luoghi molto frequentati, oltre alla pulizia ordinaria, serve la disinfezione di superfici, punti di contatto e pavimenti. Socaf propone prodotti come DEORNET CLOR e RIFRAXSAN, che sono insieme disinfettanti e detergenti."],
      ["Quali detergenti hanno l'Ecolabel UE?", "Hanno il marchio Ecolabel UE i detergenti della linea GREEN CLEAN, realizzata con plastiche riciclate, e il lavamani in schiuma DERMA FOAM Ecolabel. Nei CAM e nel GPP le certificazioni EPD ed Ecolabel UE valutano le prestazioni ambientali dei prodotti."],
      ["Quale spazzatrice serve per strade e piazze?", "Una spazzatrice stradale: è una macchina multiuso da esterno, utilizzabile in qualsiasi stagione, disponibile anche in versione elettrica. Per i marciapiedi ci sono modelli dedicati."],
      ["Il noleggio è disponibile per gli enti pubblici?", "Sì: il noleggio delle macchine Socaf si rivolge anche agli enti comunali che cercano una pulizia flessibile. Le formule sono due: breve termine, da 1 giorno a 6 mesi, e lungo termine, da 24 a 60 mesi, con assistenza tecnica inclusa in entrambe."]
    ],
    articoliElenco: "Spazzatrice manuale: guida all'acquisto · Noleggio di macchine per la pulizia: le formule",
    linguette: ["Uffici e scuole", "Strade e marciapiedi", "Sistema MICRORAPID", "Servizi igienici", "Noleggio e assistenza", "Formazione del personale"],
    prodotti: { giallo: "I prodotti più usati nella Pubblica Amministrazione" },
  },
  "/settori/retail/": {
    sezioni: [
      { h: "Aree di vendita", b: ["Supermercati, ipermercati e gallerie commerciali della grande distribuzione (GD) e della grande distribuzione organizzata (GDO) hanno aree di vendita molto affollate e tempi stretti per la pulizia. Servono macchine produttive, rapide e affidabili, in sicurezza per tutti i 360 giorni lavorativi dell'anno."] },
      { h: "Macchine e assistenza", b: ["Socaf è partner delle principali catene della distribuzione, direttamente o tramite imprese di servizio e cooperative, con la sua gamma di macchine e un'assistenza in loco che riduce al minimo i fermi macchina.", "Le lavapavimenti uomo a terra puliscono superfici di media dimensione ad alto tasso di frequentazione. Le spazzatrici uomo a terra, facilmente manovrabili e silenziose, servono la pulizia giornaliera di superfici medio-piccole, interne ed esterne. I robot lavapavimenti, dotati di sensori, lavorano senza guida dell'operatore anche in ambienti trafficati."] },
      { h: "Prodotti e servizi", b: ["Completano l'offerta il noleggio, la supervalutazione dell'usato, le formule di finanziamento e il pronto intervento entro 48 ore dalla chiamata."] },
      { h: "Il Gigante", b: ["Gestisci una catena o un singolo supermercato e sei interessato all’acquisto o al noleggio di lavapavimenti, idropulitrici o robot? Sei titolare di negozi o aree commerciali e stai valutando nuove soluzioni per la pulizia e l’igienizzazione delle tue aree di vendita? Fai anche tu come Il Gigante: punta alla massima qualità e affidabilità con i prodotti e i servizi per la pulizia di Socaf.", "La nota azienda Il Gigante, che dal lontano 1972 ad oggi ha portato avanti la propria politica di apertura di grandi superfici, centri commerciali e supermercati cittadini nelle Regioni Lombardia, Piemonte ed Emilia Romagna, ha scelto di affidarsi alle nostre macchine lavapavimenti, direttamente o tramite loro partner fidati, per la pulizia della pavimentazione e di tutte le superfici orizzontali dei suoi punti vendita."] },
      null,
      { h: "Consulenza tecnica", b: ["La consulenza tecnica Socaf analizza le dimensioni dell'area da lavare, il tipo di sporco e il tempo di utilizzo, poi identifica la macchina più adatta e il processo da adottare. La soluzione si prova nell'ambiente del cliente."] }
    ],
    faq: [
      ["Quali macchine servono per pulire un supermercato?", "Spazzatrici uomo a bordo per corsie e aree comuni nelle ore di chiusura, lavapavimenti uomo a terra per le superfici molto frequentate, robot lavapavimenti anche negli ambienti trafficati. Con Socaf non scegli mai da solo: un consulente valuta con te la macchina giusta per la tua attività e per le tue esigenze."],
      ["Che assistenza offre Socaf ai punti vendita?", "Socaf offre un'assistenza in loco che riduce al minimo i fermi macchina, con intervento garantito entro 48 ore dalla chiamata."],
      ["Le macchine sono disponibili a noleggio?", "Sì: si noleggiano tutte le macchine Socaf, a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule."],
      ["Come si sceglie la macchina giusta?", "Con la consulenza tecnica Socaf: si parte da superficie, tipo di sporco e tempo di utilizzo, e la soluzione si prova direttamente nel punto vendita."]
    ],
    articoliElenco: "Pulizia centri commerciali: il segreto sta in 1, 2, 3 macchine Socaf · Motoscopa industriale: guida completa",
    linguette: ["Aree di vendita", "Macchine e assistenza", "Prodotti e servizi", null, null, "Consulenza tecnica"],
    prodotti: { giallo: "I prodotti più usati nel retail" },
  },
  "/spazzatrici/": {
    piuRichieste: { giallo: "Le spazzatrici più richieste" },
    approfondimento: "Caratteristiche delle spazzatrici industriali",
    usatoTesto: "Prima di entrare a far parte dell'usato Socaf, le spazzatrici sono controllate e ricondizionate.",
    faq: [
      ["Come si sceglie la dimensione giusta?", "Dipende dall'area da pulire, che incide sulla larghezza di lavoro. Le uomo a terra sono pensate per superfici medio-piccole, interne ed esterne; le uomo a bordo per ambienti medio-grandi; le stradali per strade e spazi pubblici."],
      ["Si usano anche all'esterno?", "Sì: le spazzatrici e le motoscope Socaf sono adatte a ogni tipo di pavimentazione, interna ed esterna. Le stradali sono macchine multiuso da esterno, utilizzabili in qualsiasi stagione."],
      ["Quanto costa una macchina professionale?", "Il prezzo varia in base alle specifiche del modello. Vanno considerate anche la qualità e le esigenze d'impiego e, oltre all'acquisto, i costi di manutenzione, assistenza e ricambi."],
      ["Conviene usata o nuova?", "Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."],
      ["Che assistenza è compresa?", "Nel noleggio, a breve e a lungo termine, sono comprese la formazione all'uso e l'assistenza tecnica. Il lungo termine, da 24 a 60 mesi, comprende anche consegna e manutenzione. Il pronto intervento, entro 48 ore, copre tutte le spazzatrici Socaf."]
    ],
    articoli: [
      "Come scegliere una spazzatrice industriale: caratteristiche principali",
      "Manutenzione delle spazzatrici in 10 regole d’oro",
      "Una spazzatrice per ogni ambiente: sfida accettata"
    ],
  },
  "/spazzatrici/spazzatrici-stradali/": {
    intro: "Le spazzatrici stradali di Socaf rappresentano un elemento fondamentale nell'ambito dell'igiene urbana e nella manutenzione delle strade: sono macchine multiuso da esterno, utilizzabili in qualsiasi stagione, versatili, comode da manovrare e affidabili.",
    approfondimento: "Spazzatrici stradali: caratteristiche",
    faq: [
      ["Quanto dura la batteria?", "Dipende dall'alimentazione. I modelli elettrici lavorano da 8 a 10 ore con una carica; i modelli diesel funzionano senza batteria. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."],
      ["Quanto è grande il contenitore dei rifiuti?", "Dipende dal modello: le motoscope M10, MACRO M40 e MACRO M60 hanno contenitori fino a 1.000, 4.000 e 6.000 kg; la spazzatrice aspirante MC 250 ha un contenitore da 2,5 m³."],
      ["Si usano in ogni stagione?", "Sì: sono macchine multiuso da esterno, che si usano in qualsiasi stagione."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore."],
      ["Conviene usata o nuova?", "Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Spazzatrici stradali MACRO M40: la risposta in pulizia stradale",
      "Anche l’aria di città è più pulita grazie alle spazzatrici stradali",
      "Manutenzione delle spazzatrici in 10 regole d’oro"
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-macro-m40/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-macro-m60/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-macro-m7/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-stradale-electra-2-0/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-stradale-elettrica-electra-1-0/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-stradale-elettrica-maxwind/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-stradali/spazzatrice-stradale-mc-250/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/": {
    intro: "Nell'ambito dell'evoluzione costante delle tecnologie per il miglioramento delle operazioni di pulizia e igiene urbana, le spazzatrici con uomo a bordo rappresentano un passo avanti significativo. Queste macchine, dotate di avanzate caratteristiche e capacità, stanno rivoluzionando il modo in cui le città affrontano le sfide legate alla pulizia delle strade e degli spazi pubblici.",
    approfondimento: "Motoscope industriali uomo a bordo: caratteristiche",
    faq: [
      ["Quanto dura la batteria?", "Dipende dall'alimentazione. Sui modelli a batteria le schede indicano da 4 a 5 ore di lavoro continuato con una carica; ci sono anche modelli diesel. Per scegliere, il dato da confrontare è quante ore al giorno deve lavorare la macchina."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: si va da 5.500 a 28.000 m²/h. I valori più alti sono dei modelli diesel; per scegliere, il dato da confrontare è la superficie da spazzare ogni giorno."],
      ["Dove si usano?", "In aree interne ed esterne di dimensioni medio-grandi, come zone di carico e scarico, banchine delle stazioni, magazzini e parcheggi. Alcuni modelli passano in 80 cm di larghezza e anche in ascensore."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore. Sui modelli con carico anteriore gli intervalli di sostituzione della spazzola centrale sono più lunghi."],
      ["Conviene usata o nuova?", "Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Motoscopa industriale: guida completa",
      "Motoscope manuali e uomo a bordo: qual è la differenza?",
      "Come scegliere una spazzatrice industriale: caratteristiche principali"
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-pb-115e/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-pb-120dy-pb-120e/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-pb-200d/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-socaf-sp-1000/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-socaf-sp-1300/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-socaf-sp-1500-e-sp-1500-sa/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-sw-3000/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrice-uomo-a-bordo-pb-180-dk/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-bordo/spazzatrici-pb-160e-pb-160dk/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-terra/": {
    intro: "Le spazzatrici uomo a terra di Socaf, a batteria, benzina o diesel, sono pensate per la pulizia giornaliera di superfici medio-piccole interne ed esterne, per risparmiare tempo e fatica. Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice giusta per la tua attività e per le tue esigenze.",
    approfondimento: "Come si sceglie una spazzatrice uomo a terra",
    sezioni: [
      { h: "Cosa sono", b: ["Manuali o elettriche, raccolgono polveri e detriti con una spazzola centrale e una laterale; un filtro a pannello trattiene le polveri sottili.", "La scelta parte dalla superficie: la versione manuale è indicata per spazi piccoli e medi, i modelli elettrici per ambienti medi e medio‑grandi."] },
      { h: "Perché sceglierle", b: ["Le spazzatrici manuali permettono di spazzare riducendo al minimo gli sforzi e perfezionando il risultato finale. Le spazzatrici uomo a terra Socaf sono facili da manovrare e silenziose. Si differenziano per i rifiuti che raccolgono, dalla carta alle foglie e ai detriti da strada fino ai rifiuti meccanici, e per la superficie da spazzare.", ""] },
      { h: "Uso e spazzole", b: ["Per peso e dimensioni la spazzatrice manuale è detta anche «a spinta»: si direziona con facilità e pulisce anche gli spazi più difficili. Usarla è facile e richiede poco impegno fisico. Per l'efficacia della pulizia conta soprattutto la qualità delle spazzole: si sceglie tra fibra naturale, polipropilene e acciaio, e per i pavimenti più levigati vanno bene spazzole delicate."] }
    ],
    faq: [
      ["Quanto dura la batteria?", "Dipende dal modello: la spazzatrice manuale lavora senza batteria, mentre i modelli elettrici funzionano a batteria."],
      ["Che superficie riesce a pulire in un'ora?", "Dipende dal modello: si va da 2.345 a 3.150 m²/h. I valori più alti sono dei modelli elettrici, pensati per gli ambienti medi e medio-grandi; per scegliere, il dato da confrontare è la superficie da spazzare ogni giorno."],
      ["Si usano anche all'esterno?", "Sì: sono pensate per la pulizia giornaliera di superfici medio-piccole, interne ed esterne. Sono maneggevoli, silenziose e chiedono poco sforzo all'operatore."],
      ["Ogni quanto vanno sostituiti i materiali di consumo?", "Le spazzole si sostituiscono quando sono usurate e il filtro d'aspirazione quando è sporco o intasato, seguendo il piano di manutenzione del produttore."],
      ["Conviene usata o nuova?", "Dipende da quanto usi la macchina. La spazzatrice usata conviene per usi regolari ma non intensivi, quando vuoi contenere l'investimento iniziale. Le spazzatrici usate Socaf sono controllate e ricondizionate e sono garantite da 3 a 12 mesi."]
    ],
    articoli: [
      "Spazzatrice manuale: guida all'acquisto",
      "Spazzatrice a spinta: pulizia professionale a portata di mano",
      "Motoscope manuali e uomo a bordo: qual è la differenza?"
    ],
  },
  "/spazzatrici/spazzatrici-uomo-terra/spazzatrice-socaf-tk-306/": {
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-terra/spazzatrice-socaf-tk-506/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/spazzatrici/spazzatrici-uomo-terra/spazzatrice-socaf-tk-706/": {
    pillolaUsata: "",
    sezioni: [
      null
    ],
  },
  "/usato/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1]
    ],
    faq: [
      ["Quanto dura la garanzia su una macchina usata?", "La garanzia delle macchine usate Socaf va da 3 a 12 mesi, a seconda della macchina."],
      ["Cosa comprende il ricondizionamento?", "Ogni macchina è ricondizionata: la meccanica è controllata e, se necessario, revisionata; i materiali di consumo, come spazzole e lamine, sono verificati e sostituiti all'occorrenza; serbatoi e parti in acciaio sono riverniciati al bisogno."],
      ["Posso verificare se il modello che mi serve è disponibile?", "Sì: contatta Socaf e un consulente ti aiuta a trovare nel parco usato la macchina più adatta alle tue esigenze. L'usato Socaf comprende ogni tipo di macchina."],
      ["A chi si rivolge l'usato garantito?", "Alle aziende che cercano macchine per la pulizia più economiche senza rinunciare alla qualità."],
      ["Quanto vale la mia macchina usata in permuta?", "Dipende dalla macchina: la valutano di persona i tecnici Socaf. Con la supervalutazione dell'usato, all'acquisto di una macchina nuova Socaf ritira la vecchia, ne riconosce il valore di mercato e, se serve, si occupa della rottamazione."]
    ],
  },
  "/usato/altri-macchinari-usati/": {
    catalogoNuovo: "Il catalogo ha {n} altri macchinari nuovi, in {t} tipologie.",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1],
    ],
    sezioni: [
      { h: "Le tipologie dell'usato", b: ["Oltre a lavapavimenti, spazzatrici, idropulitrici e aspiratori, l'usato Socaf comprende generatori di vapore, lavatappezzeria e macchine per la pulizia di pannelli solari e vetrate.", "Sono disponibili anche monospazzole usate: compila la richiesta e un consulente ti dà tutte le informazioni."] },
      { h: "Cosa verificare in un macchinario usato", b: ["[DA DEFINIRE CON SOCAF: controlli da fare prima di acquistare un macchinario usato, tipologia per tipologia]"] },
      { h: "Usato o nuovo", b: ["Socaf propone questi macchinari nuovi, a noleggio e come usato garantito.", "L'usato conviene quando vuoi contenere l'investimento senza rinunciare alla qualità: il macchinario è ricondizionato in tutte le parti e garantito da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te il macchinario giusto per la tua attività e per le tue esigenze."] }
    ],
    faq: [
      ["Come trovo il macchinario usato adatto alla mia attività?", "Con Socaf non scegli mai da solo: un consulente valuta con te il macchinario usato giusto per la tua attività e per le tue esigenze."],
      ["Socaf ritira il mio vecchio macchinario?", "Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano il tuo macchinario, lo ritirano e, se serve, si occupano della rottamazione."],
      ["Si trovano i ricambi per i macchinari usati?", "Sì: il magazzino Socaf è sempre fornito di ricambi originali."],
      ["Posso provare un macchinario prima di comprarlo?", "Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."]
    ],
    domandaUsato: "Come trovo il macchinario usato adatto alla mia attività?",
  },
  "/usato/aspiratori-usati/": {
    catalogoNuovo: "Il catalogo ha {n} aspiratori nuovi, in {t} tipologie.",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1],
    ],
    sezioni: [
      { h: "Tipologie", b: ["L'usato Socaf comprende aspiratori professionali, industriali, TECNOIL e ATEX, oltre ai battitappeti.", "Gli aspiratori professionali sono compatti, silenziosi e mobili. Gli industriali aspirano polveri, solidi e liquidi. I TECNOIL, a uso continuo, aspirano oli, refrigeranti, emulsioni e trucioli e rimettono i liquidi filtrati nella macchina utensile.", "Gli aspiratori ATEX sono certificati per le aree a rischio di esplosione."] },
      { h: "Come sceglierlo", b: ["Prima dell'acquisto valuta queste caratteristiche.", ["Uso continuo: per quante ore la macchina lavora senza interruzioni.", "Alimentazione: quale tipo serve nel tuo ambiente di lavoro.", "Sporco da aspirare: polveri, solidi o liquidi orientano la scelta della tipologia.", "Portata d'aria, potenza del motore e depressione: dalla loro giusta combinazione dipende la resa della macchina.", "Materiale: il polipropilene resiste agli agenti chimici, l'acciaio inox a graffi e urti.", "Fusto: quello fisso è più adatto ai liquidi, quello basculante è più comodo per scaricare polveri e solidi."], ""] },
      { h: "Usato o nuovo", b: ["Socaf propone gli aspiratori nuovi, a noleggio e nella formula dell'usato garantito.", "Un aspiratore usato conviene quando vuoi contenere i costi di acquisto e di gestione senza rinunciare alla qualità: è ricondizionato e garantito da 3 a 12 mesi. Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore giusto per la tua attività e per le tue esigenze."] }
    ],
    faq: [
      ["Come trovo l'aspiratore usato adatto alla mia attività?", "Con Socaf non scegli mai da solo: un consulente valuta con te l'aspiratore usato giusto per la tua attività e per le tue esigenze."],
      ["Socaf ritira il mio vecchio aspiratore?", "Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano il tuo aspiratore, lo ritirano e, se serve, si occupano della rottamazione."],
      ["Si trovano i ricambi per gli aspiratori usati?", "Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."],
      ["Posso provare un aspiratore prima di comprarlo?", "Sì: Socaf ti offre la prova gratuita dell'aspiratore direttamente nella tua azienda, senza obbligo d'acquisto. Il trasferimento della macchina è a carico di Socaf."]
    ],
    domandaUsato: "Come trovo l'aspiratore usato adatto alla mia attività?",
  },
  "/usato/idropulitrici-usate/": {
    catalogoNuovo: "Il catalogo ha {n} idropulitrici nuove, in {t} tipologie.",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1]
    ],
    faq: [
      ["Come trovo l'idropulitrice usata adatta alla mia attività?", "Con Socaf non scegli mai da solo: un consulente valuta con te l'idropulitrice usata giusta per la tua attività e per le tue esigenze."],
      ["Socaf ritira la mia vecchia idropulitrice?", "Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua idropulitrice, la ritirano e, se serve, si occupano della rottamazione."],
      ["Si trovano i ricambi per le idropulitrici usate?", "Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."],
      ["Posso provare un'idropulitrice prima di comprarla?", "Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."]
    ],
    domandaUsato: "Come trovo l'idropulitrice usata adatta alla mia attività?",
  },
  "/usato/lavapavimenti-usate/": {
    catalogoNuovo: "Il catalogo ha {n} lavapavimenti nuove, in {t} tipologie.",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1],
    ],
    sezioni: [
      { h: "Prestazioni", b: ["Con controllo e manutenzione, le lavapavimenti usate Socaf mantengono le prestazioni nel tempo e lavano con la stessa efficacia di una macchina al primo utilizzo.", "Sono la scelta adatta a chi vuole alte prestazioni senza superare il budget.", ""] },
      { h: "Come sceglierla", b: ["Per scegliere la lavapavimenti usata adatta, valuta queste caratteristiche.", "", ["Dimensioni e serbatoi: adatti alle aree da pulire e al volume di lavoro, per non fermarsi spesso a riempire e svuotare.", "Larghezza di lavoro: determina l'area pulita in un solo passaggio.", "Alimentazione: a batteria, a cavo o a gasolio, in base all'ambiente di lavoro e all'energia disponibile.", "Aspirazione: lascia il pavimento asciutto e riduce il rischio di scivolamenti.", "", "", ""]] },
      { h: "Vantaggi dell'usato", b: ["Richiede un investimento iniziale contenuto, senza compromettere la qualità della pulizia. Ha già lavorato: capacità e rendimento sono noti. Riduce il consumo di nuove risorse.", "Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti usata giusta per la tua attività e per le tue esigenze."] }
    ],
    faq: [
      ["Come trovo la lavapavimenti usata adatta alla mia attività?", "Con Socaf non scegli mai da solo: un consulente valuta con te la lavapavimenti usata giusta per la tua attività e per le tue esigenze."],
      ["Socaf ritira la mia vecchia lavapavimenti?", "Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua lavapavimenti, la ritirano e, se serve, si occupano della rottamazione."],
      ["Si trovano i ricambi per le lavapavimenti usate?", "Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore dalla chiamata."],
      ["Posso provare una lavapavimenti prima di comprarla?", "Sì: Socaf ti offre la prova gratuita della lavapavimenti direttamente nel tuo ambiente di lavoro, senza obbligo d'acquisto. Il trasferimento della macchina è a carico di Socaf."]
    ],
    domandaUsato: "Come trovo la lavapavimenti usata adatta alla mia attività?",
  },
  "/usato/spazzatrici-usate/": {
    catalogoNuovo: "Il catalogo ha {n} spazzatrici nuove, in {t} tipologie.",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","La stessa delle macchine nuove.",0,0,1],
    ],
    sezioni: [
      { h: "Quando conviene", b: ["La spazzatrice usata conviene quando lo spazio da pulire è ampio, nel parco macchine manca il modello giusto e vuoi contenere l'investimento iniziale.", "È adatta a un impiego regolare e non intensivo."] },
      { h: "Come sceglierla", b: ["Tipologia: uomo a terra per la pulizia giornaliera di superfici medio-piccole, uomo a bordo per aree interne ed esterne, stradali per strade e spazi pubblici.", ["Pavimento e area: la spazzatrice deve essere adatta al tipo di pavimento (cemento, piastrelle, asfalto o altro). Le dimensioni dell'area da pulire influenzano la larghezza di lavoro.", "Raccolta: su aree molto grandi o molto sporche, una capacità di raccolta maggiore riduce la frequenza di svuotamento.", "Alimentazione: nei modelli a batteria l'autonomia deve coprire l'intera area senza ricariche frequenti. Esistono anche modelli elettrici, a benzina o diesel.", "Spazzole e filtri: le spazzole devono essere adatte al tipo di pavimento; i filtri trattengono le particelle di polvere.", "Guida: la spazzatrice deve essere facile da guidare, con regolazioni di altezza, sterzata agevole e comandi intuitivi.", ""], ""] },
      { h: "Usato o noleggio", b: ["Socaf propone le spazzatrici nuove, a noleggio e nella formula dell'usato garantito.", "Il noleggio conviene quando la spazzatrice serve per un periodo definito: a breve termine, da 1 giorno a 6 mesi, o a lungo termine, da 24 a 60 mesi. Formazione all'uso e assistenza tecnica sono incluse in entrambe le formule. L'usato conviene quando vuoi la macchina in proprietà con un investimento contenuto."] }
    ],
    faq: [
      ["Come trovo la spazzatrice usata adatta alla mia attività?", "Con Socaf non scegli mai da solo: un consulente valuta con te la spazzatrice usata giusta per la tua attività e per le tue esigenze."],
      ["Socaf ritira la mia vecchia spazzatrice?", "Sì, quando acquisti una macchina nuova: con la supervalutazione dell'usato i tecnici Socaf valutano la tua spazzatrice, la ritirano e, se serve, si occupano della rottamazione."],
      ["Si trovano i ricambi per le spazzatrici usate?", "Sì: il magazzino Socaf è sempre fornito di ricambi originali e il pronto intervento arriva sul posto entro 48 ore."],
      ["Posso provare una spazzatrice prima di comprarla?", "Sì: con il noleggio a breve termine, da 1 giorno a 6 mesi, provi il modello prima di impegnarti nell'acquisto."]
    ],
    domandaUsato: "Come trovo la spazzatrice usata adatta alla mia attività?",
  },
  "/lavapavimenti/lavapavimenti-uomo-terra/lavapavimenti-socaf-la-511-40-bt/": {
    pillolaUsata: "Disponibile a noleggio",
  },
  "/prodotti-per-la-pulizia/bclean/ecolabel/green-clean-pavimenti-agrumi/": {
    crumbFamiglia: "Bclean",
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,0,1],
      ["SPAN","[DESCRIZIONE DA FORNIRE dal cliente: impieghi e modalità d'uso]",0,["[DA SOCAF: a cosa serve il prodotto e dove si usa]"],0],
      ["SECTION","",2,0,1],
      ["SPAN","Scheda tecnica e scheda di sicurezza",0,[""],0],
      ["SPAN","PDF",0,["PDF Scheda tecnica e scheda di sicurezza [DA SOCAF: file PDF]"],0],
      ["SPAN","[DA FORNIRE]",0,[""],0],
      ["P","Verrai contattato da un nostro consulente.",0,["Verrai contattato da un nostro consulente entro 48 ore."],0]
    ],
  },
  "/prodotti-per-la-pulizia/bclean/linea-lavanderia/b-clean-cloractive/": {
    senzaApprofondimenti: true,
  },
  "/news/noleggio-lavapavimenti/": {
    agganci: {"data-demo-form":[[0,[[18,": Noleggio lavapavimenti: con Socaf conviene"]]]]},
  },
  "/settori/": {
    agganci: {"data-demo-form":[[0,[[18,": Prodotti e macchine per la pulizia per settore"]]]]},
  },
  "/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["EM","tra Lombardia, Veneto e Friuli",0,[""],0]
    ],
  },
  "/sedi/brescia/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["TD","[DA CONFERMARE]",0,0,1],
      ["TD","[DA CONFERMARE]",1,0,1],
      ["TD","[DA CONFERMARE]",2,0,1],
      ["TD","Chiuso",0,0,1],
      ["P","[NOME REFERENTE]",0,0,1]
    ],
  },
  "/sedi/milano/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["TD","[DA CONFERMARE]",0,0,1],
      ["TD","[DA CONFERMARE]",1,0,1],
      ["TD","[DA CONFERMARE]",2,0,1],
      ["TD","Chiuso",0,0,1],
      ["P","[NOME REFERENTE]",0,0,1]
    ],
  },
  "/sedi/osio-sotto/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["TD","[DA CONFERMARE]",0,0,1],
      ["TD","[DA CONFERMARE]",1,0,1],
      ["TD","[DA CONFERMARE]",2,0,1],
      ["TD","Chiuso",0,0,1],
      ["P","[NOME REFERENTE]",0,0,1]
    ],
  },
  "/sedi/pordenone/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["TD","[DA CONFERMARE]",0,0,1],
      ["TD","[DA CONFERMARE]",1,0,1],
      ["TD","[DA CONFERMARE]",2,0,1],
      ["P","[NOME REFERENTE]",0,0,1],
      ["TD","[DA CONFERMARE]",0,["8.00–13.00 e 14.00–19.00"],1],
      ["TD","[DA CONFERMARE]",1,["8.00–13.00 e 14.00–19.00"],1]
    ],
  },
  "/sedi/verona/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["TD","[DA CONFERMARE]",0,0,1],
      ["TD","[DA CONFERMARE]",1,0,1],
      ["TD","[DA CONFERMARE]",2,0,1],
      ["P","[NOME REFERENTE]",0,0,1],
      ["TD","[DA CONFERMARE]",0,["8.30–12.30 e 14.00–18.00"],1],
      ["TD","[DA CONFERMARE]",1,["8.30–12.30 e 14.00–18.00"],1]
    ],
  },
  "/azienda/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","Prima ancora che essere specialisti di pulizia professionale e di qualità degli ambienti di lavoro, siamo una famiglia. E nella nostra famiglia la massima priorità è…",0,["Siamo una famiglia di specialisti della pulizia professionale e mettiamo al primo posto chi lavora in Socaf e chi si affida a noi."],0],
      ["P","Porsi oggi sul mercato della pulizia e dell’igienizzazione professionale significa in primo luogo essere in grado di ascoltare con attenzione ogni richiesta della…",0,["Un ufficio studi interno cerca nel panorama mondiale del cleaning le soluzioni da portare nella gamma Socaf, come i robot per la pulizia."],0],
      ["P","L’impegno, in Socaf, è fatto di tante cose: tutela e condivisione del territorio, promozione dello sport e dei suoi valori, sostegno alle iniziative educative rivolte…",0,["L'impegno di Socaf comprende la tutela del territorio, la promozione dello sport, il sostegno alle iniziative educative per i più giovani e la cura dell'ambiente."],0],
      ["P","In Socaf crediamo che la nostra vera forza siano le persone: ognuna porta con sé competenze, passioni e storie che arricchiscono il nostro quotidiano e rendono unico…",0,["Le persone sono la nostra forza: ognuna porta in Socaf competenze, passioni e storie che arricchiscono il lavoro di ogni giorno."],0]
    ],
  },
  "/azienda/certificazioni/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["DD","[DA SOCAF: sedi di Verona e Pordenone]",0,0,1],
      ["SPAN","18/09/2024 → 17/09/2027 · ancora circa 9 mesi",0,["18/09/2024 → 17/09/2027"],0],
      ["P","L'Ecolabel UE è il marchio europeo di qualità ecologica che identifica prodotti e servizi a ridotto impatto ambientale durante l'intero ciclo di vita. Questa certificazione garantisce il rispetto di rigorosi criteri ambientali, favorendo un utilizzo responsabile delle risorse naturali e standard elevati di sostenibilità.",0,["L'Ecolabel UE è il marchio europeo di qualità ecologica: identifica i prodotti a ridotto impatto ambientale lungo l'intero ciclo di vita. Lo hanno i dieci detergenti GREEN CLEAN, la linea Ecolabel di Bclean."],0]
    ],
  },
  "/azienda/chi-siamo/": {
    /* toppe del copywriter: cercano questo testo esatto nella pagina; se non lo trovano la console avvisa */
    ritocchi: [
      ["P","",0,["Il percorso di fusione è stato annunciato il 21 maggio 2025."],0],
      ["SPAN","Il percorso di fusione è stato annunciato il 21 maggio 2025.",0,[""],0],
      ["FIGCAPTION","",0,0,1],
      ["FIGCAPTION","",1,0,1],
      ["FIGCAPTION","",2,0,1],
      ["FIGCAPTION","",3,0,1],
      ["FIGCAPTION","",4,0,1],
      ["FIGCAPTION","",5,0,1]
    ],
  },
};

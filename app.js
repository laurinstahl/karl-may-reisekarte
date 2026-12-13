const books=[
 {id:1,title:'Durch die Wüste',region:'Ägypten · Sinai · Arabische Halbinsel',source:'Textabgleich offen',continuity:'Die Erzählung Giölgeda padishanün beginnt in Band 1 und setzt sich in Band 2, Kapitel 1–4, fort.'},
 {id:2,title:'Durchs wilde Kurdistan',region:'Kurdistan · Nordmesopotamien',source:'Textabgleich offen',continuity:'Band 2 schließt Giölgeda padishanün ab und enthält anschließend Reise-Abenteuer in Kurdistan. Band 3 beginnt mit einem neuen Erzählabschnitt.'},
 {id:3,title:'Von Bagdad nach Stambul',region:'Mesopotamien · Anatolien · Istanbul',source:'Textabgleich offen',continuity:'Band 3 bündelt Die Todes-Karavane, In Damaskus und Baalbeck, Stambul und den Anfang von Der letzte Ritt. Der letzte Ritt läuft in Band 4 weiter.'},
 {id:4,title:'In den Schluchten des Balkan',region:'Istanbul · Balkan',source:'Textabgleich offen',continuity:'Band 4 enthält den Hauptteil von Der letzte Ritt und bereits den Anfang von Durch das Land der Skipetaren; diese Erzählung setzt sich in Band 5 fort.'},
 {id:5,title:'Durch das Land der Skipetaren',region:'Albanien · Westbalkan',source:'Textabgleich offen',continuity:'Die Skipetaren-Erzählung geht aus Band 4 hervor und setzt sich in Band 6 fort.'},
 {id:6,title:'Der Schut',region:'Westbalkan · Adriaraum',source:'Textabgleich offen',continuity:'Der Schut schließt die Skipetaren-Erzählung ab. Der Anhang über Rihs Tod ist laut Karl-May-Gesellschaft nur lose mit der Haupterzählung verbunden.'}
];
const works=window.KM_WORKS;
const places=[
 // Band 1 – vorhandene Arbeitsanker, keine bestätigte Figurenroute
 {id:'1-cairo',book:1,name:'Kairo',lat:30.0444,lng:31.2357,region:'Ägypten',note:'Geografischer Orientierungsanker. Konkrete Szene und Kapitelposition noch nicht verifiziert.'},
 {id:'1-suez',book:1,name:'Suez',lat:29.9668,lng:32.5498,region:'Ägypten · Rotes Meer',note:'Geografischer Orientierungsanker am nördlichen Ende des Roten Meeres; Textbezug offen.'},
 {id:'1-sinai',book:1,name:'Sinai',lat:29.5,lng:33.8,region:'Sinai-Halbinsel',note:'Großräumige Landschaftsreferenz, kein punktgenauer Schauplatz.'},
 {id:'1-aqaba',book:1,name:'Golf von Aqaba',lat:29.53,lng:34.95,region:'Rotes Meer',note:'Geografischer Referenzpunkt; konkrete Reiseabfolge noch zu prüfen.'},
 {id:'1-mecca',book:1,name:'Mekka',lat:21.3891,lng:39.8579,region:'Arabische Halbinsel',note:'Orientierungsanker. Textbezug und Reiseabfolge ausdrücklich noch offen.'},
 // Band 2 – räumliche Orientierung Kurdistan / Nordmesopotamien
 {id:'2-diyarbakir',book:2,name:'Diyarbakır',lat:37.9144,lng:40.2306,region:'Südostanatolien',note:'Regionaler Orientierungsanker für den kurdischen Handlungsraum; genaue Station/Kapitel offen.'},
 {id:'2-mardin',book:2,name:'Mardin',lat:37.3122,lng:40.7351,region:'Nordmesopotamien',note:'Geografischer Anker in der Region; keine verifizierte Szenenposition.'},
 {id:'2-mosul',book:2,name:'Mosul',lat:36.34,lng:43.13,region:'Nordirak',note:'Orientierungsanker im weiteren Nordmesopotamien; Textabgleich offen.'},
 {id:'2-kurdistan',book:2,name:'Kurdistan',lat:37.3,lng:43.0,region:'Historische Region',note:'Großräumige Regionsmarkierung; Grenzen historisch nicht eindeutig und keine exakte Route.'},
 // Band 3 – Titelraum Bagdad bis Istanbul, dazwischen vorläufige Referenzorte
 {id:'3-baghdad',book:3,name:'Bagdad',lat:33.3152,lng:44.3661,region:'Irak',note:'Im Buchtitel genannter Ausgangsraum; konkrete Szene und Kapitelposition werden noch belegt.'},
 {id:'3-mosul',book:3,name:'Mosul',lat:36.34,lng:43.13,region:'Nordirak',note:'Geografischer Zwischenanker; Verlauf und genaue Textstelle offen.'},
 {id:'3-aleppo',book:3,name:'Aleppo',lat:36.2021,lng:37.1343,region:'Syrien',note:'Orientierungsanker auf der weiteren Westverbindung; Textbezug nicht kapitelgenau geprüft.'},
 {id:'3-istanbul',book:3,name:'Istanbul',lat:41.0082,lng:28.9784,region:'Türkei',note:'Im Buchtitel genannter Zielraum; genaue Ankunfts- und Szenenfolge offen.'},
 // Band 4 – Balkanraum
 {id:'4-istanbul',book:4,name:'Istanbul',lat:41.0082,lng:28.9784,region:'Türkei',note:'Geografischer Ausgangsanker für den Balkanraum; Kapitelzuordnung offen.'},
 {id:'4-edirne',book:4,name:'Edirne',lat:41.6771,lng:26.5557,region:'Thrakien',note:'Regionaler Orientierungsanker; konkrete Station im Primärtext zu prüfen.'},
 {id:'4-plovdiv',book:4,name:'Plowdiw',lat:42.1354,lng:24.7453,region:'Bulgarien',note:'Orientierungsanker im Balkan; keine bestätigte Szene oder Reihenfolge.'},
 {id:'4-sofia',book:4,name:'Sofia',lat:42.6977,lng:23.3219,region:'Bulgarien',note:'Geografischer Referenzpunkt; Textabgleich offen.'},
 // Band 5 – Albanien / Skipetaren
 {id:'5-shkoder',book:5,name:'Skutari',modernName:'Shkodër',aliases:['Scutari','Schkodra','Shkodra'],lat:42.0683,lng:19.5126,region:'Albanien',note:'Im Roman steht die historische Namensform „Skutari“. Shkodër/Shkodra ist die heutige Namensform, nicht der hier verwendete Romanname.'},
 {id:'5-tirana',book:5,name:'Tirana',lat:41.3275,lng:19.8187,region:'Albanien',note:'Geografischer Referenzpunkt; nicht als belegter Handlungsschauplatz markiert.'},
 {id:'5-durres',book:5,name:'Durrës',lat:41.3246,lng:19.4565,region:'Albanien · Adriaküste',note:'Küstenanker zur Orientierung; konkrete Station/Kapitel offen.'},
 {id:'5-montenegro',book:5,name:'Montenegro',lat:42.7087,lng:19.3744,region:'Westbalkan',note:'Großräumiger Referenzanker; keine exakte Route.'},
 // Band 6: belegte Textnamen (Hausschatz-Text); ungeklärte Ortslagen bleiben ohne Koordinate
 {id:'6-treska',book:6,name:'Treska',modernName:'Treska (Fluss)',lat:41.85,lng:21.45,region:'Nordmazedonien',note:'Im Text genannter Fluss; Marker nur regional.',sourcePage:'GR06 (1892), S. 1–3'},
 {id:'6-wardar',book:6,name:'Wardar',modernName:'Vardar (Fluss)',lat:41.5,lng:21.5,region:'Nordmazedonien',note:'Historischer Flussname; regionale Markierung.',sourcePage:'GR06 (1892), S. 1–3'},
 {id:'6-mustafa',book:6,name:'Mustafa-Ebene',region:'Treska-Gebiet',note:'Im Text genannte Ebene; keine Stadt.',sourcePage:'GR06 (1892), S. 1–3'},
 {id:'6-banja',book:6,name:'Banja',lat:41.55,lng:21.35,region:'Treska-Ebene',note:'Im Text genannter Ort; heutige Identifikation und Koordinate nur ungefähr.',sourcePage:'GR06 (1892), S. 1–3'},
 {id:'6-treska-konak',book:6,name:'Treska-Konak',region:'Treska-Gebiet',note:'Textname eines Konaks; nicht sicher modern identifiziert.',sourcePage:'GR06 (1892), S. 1–3'},
 {id:'6-glogovik',book:6,name:'Glogovik',region:'Balkan · genaue Lage offen',note:'Mehrfach genannter Ort; moderne Identifikation unsicher.',sourcePage:'GR06 (1892), S. 51–57'},
 {id:'6-fandina',book:6,name:'Fandina',region:'Jenseits des Drin (Textangabe)',note:'Im Text genannt, in der Szene aber als irreführende Wegangabe behandelt.',sourcePage:'GR06 (1892), S. 51–52'},
 {id:'6-toli-monastir',book:6,name:'Toli Monastir',modernName:'wahrscheinlich Bitola',lat:41.03,lng:21.34,region:'Nordmazedonien',note:'Wahrscheinliche, noch zu prüfende moderne Entsprechung.',sourcePage:'GR06 (1892), S. 57'},
 {id:'6-kakandelen',book:6,name:'Kalkandelen',modernName:'Tetovo',aliases:['Kakandelen'],lat:42.006,lng:20.971,region:'Nordmazedonien',note:'Historische Namensform für Tetovo.',sourcePage:'GR06 (1892), S. 57'},
 {id:'6-ibali',book:6,name:'Ibali',region:'Balkan · Lage offen',note:'Textgenannter Ort; nicht modern identifiziert.',sourcePage:'GR06 (1892), S. 225–227'},
 {id:'6-rugova',book:6,name:'Rugova',modernName:'Rugova-Gebiet bei Peja',lat:42.67,lng:20.25,region:'Kosovo',note:'Im Text genannter Handlungsraum; Marker zeigt nur das Gebiet.',sourcePage:'GR06 (1892), S. 201–203'},
 {id:'6-menlik',book:6,name:'Menlik',region:'Balkan · Lage offen',note:'Textname; moderne Identifikation noch offen.',sourcePage:'GR06 (1892), S. 320'},
 {id:'6-alessio',book:6,name:'Alessio',modernName:'Lezhë',lat:41.783,lng:19.643,region:'Albanien',note:'Historischer Ortsname für Lezhë.',sourcePage:'GR06 (1892), S. 201–203'},
 {id:'6-skutari',book:6,name:'Skutari',modernName:'Shkodër',aliases:['Scutari','Schkodra','Shkodra'],lat:42.0683,lng:19.5126,region:'Albanien',note:'Romanname: Skutari. Moderne Entsprechung: Shkodër; die Aliasformen sind Suchhilfen, keine Roman-Schreibweise.',sourcePage:'GR06 (1892), S. 201–203, 307, 324'},
 {id:'6-antivari',book:6,name:'Antivari',modernName:'Bar',lat:42.093,lng:19.1,region:'Montenegro',note:'Historischer Name für Bar; im Text als Hafen/Abfahrtsort.',sourcePage:'GR06 (1892), S. 170–172'},
 {id:'6-saloniki',book:6,name:'Saloniki',modernName:'Thessaloniki',lat:40.6401,lng:22.9444,region:'Griechenland',note:'Historischer deutscher Ortsname; Weiterreise per Schiff/Bahn.',sourcePage:'GR06 (1892), S. 513'},
 {id:'6-uskub',book:6,name:'Uskub',modernName:'Skopje',lat:41.9981,lng:21.4254,region:'Nordmazedonien',note:'Historische Namensform für Skopje.',sourcePage:'GR06 (1892), S. 513'},
 {id:'6-kolutschin',book:6,name:'Kolutschin',region:'Drin-Gebiet · Lage offen',note:'Im Primärtext genannter Ort; genaue moderne Identifikation wird geprüft.',sourcePage:'GR06 (1892), S. 307'},
 {id:'6-kukus',book:6,name:'Küküs',region:'Drin-Gebiet · Lage offen',note:'Im Text genannter Ort am Zusammenfluss des schwarzen und weißen Drin.',sourcePage:'GR06 (1892), S. 307'},
 {id:'6-obrida',book:6,name:'Obrida',modernName:'wahrscheinlich Ohrid',lat:41.123,lng:20.801,region:'Nordmazedonien',note:'Historische Namensform; moderne Zuordnung wahrscheinlich, aber zu prüfen.',sourcePage:'GR06 (1892), S. 307'},
 {id:'6-spasia',book:6,name:'Spasia',aliases:['Spassa'],region:'Albanien · Lage offen',note:'Originalschreibweise der Buchausgabe 1892; genaue moderne Lage offen.',sourcePage:'GR06 (1892), S. 307'},
 {id:'6-rossi',book:6,name:'Orossi',region:'Balkan · Lage offen',note:'Im Primärtext genannter Ort; moderne Identifikation offen.',sourcePage:'GR06 (1892), S. 188, 435'},
 {id:'6-dibri',book:6,name:'Dibri',region:'Balkan · Lage offen',note:'Im Text als falsche/alternative Reiserichtung erwähnt; nicht als tatsächliche Route festgelegt.',sourcePage:'GR06 (1892), S. 485'},
 {id:'6-podalista-han',book:6,name:'Podalista-Han',region:'Balkan · Lage offen',note:'Im Text genannter Han; alternative Wegangabe, keine bestätigte Reiseroute.',sourcePage:'GR06 (1892), S. 225'},
 {id:'6-newera-khan',book:6,name:'Newera-Khan',region:'Kerubiberge · genaue Lage offen',note:'Im Text genannter Khan am Newera-Felsen; kein sicherer moderner Kartenpunkt.',sourcePage:'GR06 (1892), S. 485–490'},
 {id:'6-kerubiberge',book:6,name:'Kerubiberge',region:'Balkan · Gebirgsregion',note:'Im Text genannte Gebirgsregion; großräumig und nicht punktgenau.',sourcePage:'GR06 (1892), S. 490'},
 {id:'6-fandigebirge',book:6,name:'Fandigebirge',region:'Balkan · Gebirgsregion',note:'Im Text genannte Gebirgsregion zwischen Rugova und Pacha.',sourcePage:'GR06 (1892), S. 474'},
 {id:'6-drin',book:6,name:'Drin',modernName:'Drin (Fluss)',lat:42.1,lng:20.2,region:'Albanien · Kosovo',note:'Im Text mehrfach genannter Fluss; Marker ist regional.',sourcePage:'GR06 (1892), S. 225, 307, 474'},
 {id:'6-pristina',book:6,name:'Pristina',modernName:'Prishtina',lat:42.6629,lng:21.1655,region:'Kosovo',note:'Im Text genannte Stadt und Bezugspunkt für den Getreidehandel.',sourcePage:'GR06 (1892), S. 324, 332'},
 {id:'6-batera',book:6,name:'Batera',region:'Balkan · Lage offen',note:'Im Text genannter Ort; moderne Identifikation offen.',sourcePage:'GR06 (1892), S. 435'},
 {id:'6-prisrendi',book:6,name:'Prisrendi',modernName:'Prizren (wahrscheinliche Entsprechung)',lat:42.2139,lng:20.7397,region:'Kosovo',note:'Historische Namensform; moderne Zuordnung wahrscheinlich, noch zu prüfen.',sourcePage:'GR06 (1892), S. 435'},
 {id:'6-karaul',book:6,name:'Karaul',region:'Rugova · Landmarke',note:'Im Text ein alter Wachtturm, kein Ortsname einer Stadt; Schauplatz bei Rugova.',sourcePage:'GR06 (1892), S. 201, 244, 447'},
 {id:'6-edreneh',book:6,name:'Edreneh',modernName:'Edirne',lat:41.6771,lng:26.5557,region:'Türkei',note:'Historische Namensform für Edirne.',sourcePage:'GR06 (1892), S. 320'},
 {id:'6-stambul',book:6,name:'Stambul',modernName:'Istanbul',lat:41.0082,lng:28.9784,region:'Türkei',note:'Romanname für Istanbul.',sourcePage:'GR06 (1892), S. 320'},
 {id:'6-gori',book:6,name:'Gori',region:'Westbalkan · Lage offen',note:'Textgenannter Ort; nicht mit dem georgischen Gori gleichgesetzt.',sourcePage:'GR06 (1892), S. 484–485'},
 {id:'6-skala',book:6,name:'Skala',region:'Westbalkan · Lage offen',note:'Textgenannter Ort; moderne Identifikation offen.',sourcePage:'GR06 (1892), S. 152, 474'},
 {id:'6-allia',book:6,name:'Allia',region:'Westbalkan · Lage offen',note:'Textgenannter Ort; keine Koordinate bis zur Identifikation.',stationSource:'Hausschatz-Variante; im GR06-Text noch nicht verifiziert'},
 {id:'6-plavnicza',book:6,name:'Plavnicza',region:'Westbalkan · Lage offen',note:'Historische Schreibform; moderne Entsprechung nicht verifiziert.',sourcePage:'GR06 (1892), S. 474'},
 {id:'6-rieka',book:6,name:'Rieka',region:'Westbalkan · Lage offen',note:'Textgenannter Ort; nicht ohne Prüfung modern verortet.',stationSource:'Hausschatz-Variante; im GR06-Text noch nicht verifiziert'},
 {id:'6-pacha',book:6,name:'Pacha',region:'Albanien · Lage offen',note:'Textname; mögliche Gleichsetzung mit Puka ist in der Forschung nicht sicher.',sourcePage:'GR06 (1892), S. 152'},
 {id:'6-spassa',book:6,name:'Spasia',aliases:['Spassa'],region:'Albanien · Lage offen',note:'Textgenannter Ort; keine sichere moderne Entsprechung.',sourcePage:'GR06 (1892), S. 307, 474'},
 {id:'6-joska',book:6,name:'Joska',region:'Westbalkan · Lage offen',note:'Im Text genannter Tal-/Flussname; nicht präzise georeferenziert.',sourcePage:'GR06 (1892), S. 474'},
 {id:'6-karanirwan-khan',book:6,name:'Karanirwan-Khan',region:'Fiktiver/unsicherer Schauplatz',note:'Textgenannter Khan; kein bestätigter heutiger Ort, daher ohne Koordinate.',sourcePage:'GR06 (1892), S. 4, 201–203'},


];
// Ergänzte Amerika- und Südamerika-Ortsanker; unsichere Schauplätze sind ausdrücklich markiert.
const americaPlaces = [
  {
    "id": "america-37-little-rock",
    "book": 37,
    "name": "Little Rock",
    "lat": 34.7465,
    "lng": -92.2896,
    "region": "Arkansas · USA",
    "travelers": ["Old Firehand", "Thomas Großer (Tom)", "Winnetou", "Nintropan-hauey"],
    "joins": "Hobble-Frank kommt im frühen Reiseabschnitt hinzu.",
    "note": "Auftakt im Roman: Der Dampfer Dogfish fährt den Arkansas nordwärts. Mit an Bord: Old Firehand, Thomas Großer (Tom), Winnetou und Nintropan-hauey; Hobble-Frank stößt im frühen Reiseabschnitt dazu.",
    "sourcePage": "KMG-Text, Kap. 1–2",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_1.htm"
  },
  {
    "id": "america-37-lewisburg",
    "book": 37,
    "name": "Lewisburg",
    "lat": 35.0868,
    "lng": -92.4368,
    "region": "Arkansas · USA",
    "travelers": ["Old Firehand", "Thomas Großer (Tom)", "Winnetou", "Nintropan-hauey"],
    "joins": "Hobble-Frank stößt zur Reisegruppe.",
    "note": "Romanhalt am Arkansas. Die historische Ortslage Lewisburg ist durch den späteren Lake Conway überprägt; der Punkt ist daher nur eine ungefähre Text-Ortung. Dieselbe Dampfergruppe wie ab Little Rock.",
    "sourcePage": "KMG-Text, Kap. 1",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_1.htm"
  },
  {
    "id": "america-37-van-buren",
    "book": 37,
    "name": "Van Buren",
    "lat": 35.4368,
    "lng": -94.3483,
    "region": "Arkansas River · Arkansas, USA",
    "travelers": ["Old Firehand", "Thomas Großer (Tom)", "Winnetou", "Nintropan-hauey", "Osage-Abgesandte"],
    "joins": "Der westwärts führende Handlungsstrang verknüpft die Osagen mit den Reisenden.",
    "note": "Der Roman nennt Van Buren als Ausgangspunkt der Osage und erwähnt die Weiterreise auf dem Arkansas. Hier beginnt der Westland-Abschnitt der Hauptachsen.",
    "sourcePage": "KMG-Text, Kap. 4–5",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_4.htm"
  },
  {
    "id": "america-37-osage-nook",
    "book": 37,
    "name": "Osage-nook",
    "lat": 37.2,
    "lng": -98.0,
    "region": "Kansas · ungefähre Romanlage",
    "travelers": ["Old Firehand", "Humply-Bill", "Gunstick-Uncle", "Lord Castlepool", "Osage-Häuptling", "Hobble-Frank"],
    "joins": "Lord Castlepool und der Osage-Häuptling treten in diese Achse ein; Hobble-Frank reist mit den Westmännern.",
    "note": "Der Text verortet den Waldwinkel hinter Harper; Osage-nook selbst ist ein Romanname, keine sicher identifizierte heutige Ortschaft. Hier kreuzen sich die Wege von Humply-Bill, Gunstick-Uncle, Lord Castlepool, Osage-Häuptling und Old Firehands Gruppe. Die Osagen sind Verbündete; der Roman verknüpft ihren Schauplatz mit einem historischen Überfall auf ihre Häuptlinge.",
    "sourcePage": "KMG-Text, Kap. 4–6",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_4.htm"
  },
  {
    "id": "america-37-butler-farm",
    "book": 37,
    "name": "Butlers Farm",
    "lat": 37.0,
    "lng": -98.0,
    "region": "Kansas · fiktiver Hof, Lage offen",
    "travelers": ["Old Firehand", "Humply-Bill", "Gunstick-Uncle", "Lord Castlepool", "Osage-Häuptling", "Ellen Butler", "Butler-Familie"],
    "joins": "Ellen und ihre Familie kommen am Farm-Handlungsstrang hinzu.",
    "note": "Romanfarm in der Nähe der Osage-nook-Handlung, aber nicht präzise verortet. Old Firehand, Humply-Bill, Gunstick-Uncle und Lord Castlepool verteidigen sie; der Osage-Häuptling warnt vor dem Angriff. Die Butler-Familie und Ellen kommen hinzu.",
    "sourcePage": "KMG-Text, Kap. 4–8",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_6.htm"
  },
  {
    "id": "america-37-black-bear",
    "book": 37,
    "name": "Black-bear-Fluß",
    "lat": 36.2,
    "lng": -96.0,
    "region": "Arkansas-Zufluss · genauer Verlauf unklar",
    "travelers": ["Old Firehand", "Thomas Großer (Tom)", "Tante Droll", "Fred", "Rafters"],
    "joins": "Tante Droll und Fred schließen sich Old Firehand und Tom bei der Verfolgung an.",
    "note": "Im Text: ein Zufluss des Arkansas unterhalb des Romanorts Tuloi; dort arbeiten die Rafters um Thomas Großer. Kein sicher identifizierter moderner Fluss. Old Firehand, Tom, Tante Droll und Fred nehmen die Verfolgung der Tramps auf.",
    "sourcePage": "KMG-Text, Kap. 2, 6",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_2.htm"
  },
  {
    "id": "america-37-sheridan",
    "book": 37,
    "name": "Sheridan / Eagle-tail",
    "lat": 39.05,
    "lng": -101.35,
    "region": "West-Kansas · Bahnlinie und Fluss-Canyon, Romanlage",
    "travelers": ["Old Firehand", "Winnetou", "Rafters", "Hobble-Frank", "Gunstick-Uncle", "Humply-Bill"],
    "joins": "Winnetou und Verbündete wirken bei der Zug-Aktion mit; danach setzt die Gruppe die Suche fort.",
    "note": "Sheridan und Eagle-tail sind Romanorte an einer Bahnlinie; der genaue Canyon ist nicht sicher identifiziert. Old Firehand, Winnetou, Rafters und weitere Verbündete vereiteln den Überfall auf den Zug. Die Spur der Tramps weist danach über Colorado zum Silbersee.",
    "sourcePage": "KMG-Text, Kap. 9–10",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_10.htm"
  },
  {
    "id": "america-37-fort-wallace",
    "book": 37,
    "name": "Fort Wallace",
    "lat": 38.91,
    "lng": -101.77,
    "region": "Kansas · USA",
    "travelers": ["Old Firehand", "Winnetou", "Rafters", "Old Shatterhand"],
    "joins": "Die Gruppe wird kurz für die Aussage aufgehalten und reitet danach weiter.",
    "note": "Realer Fort- und Militärposten in West-Kansas. Nach der Zug-Aktion wird Old Firehands Gruppe hier kurz aufgehalten; anschließend reitet sie direkt Richtung Silbersee.",
    "sourcePage": "KMG-Text, Kap. 10",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_10.htm"
  },
  {
    "id": "america-37-la-veta",
    "book": 37,
    "name": "La Veta-Pass",
    "lat": 37.51,
    "lng": -105.18,
    "region": "Colorado · Rocky Mountains",
    "travelers": ["Cornel", "Knox", "Hilton", "Tramps"],
    "joins": "Der Cornel teilt die Tramps; diese Route führt über La Veta.",
    "note": "Einer der beiden vom Cornel gewählten Übergänge über die Rockies. Er teilt seine Bande: eine Hälfte zieht über La Veta, die andere über Morrison, Georgetown und Breckenridge. Dies ist die Route der Tramps, nicht die Anreise der Helden.",
    "sourcePage": "KMG-Text, Kap. 11",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_11.htm"
  },
  {
    "id": "america-37-georgetown",
    "book": 37,
    "name": "Morrison · Georgetown · Breckenridge",
    "lat": 39.57,
    "lng": -105.7,
    "region": "Colorado · Rocky Mountains",
    "travelers": ["Knox", "Hilton", "zweite Tramp-Abteilung"],
    "joins": "Diese Abteilung folgt über Morrison, Georgetown und Breckenridge.",
    "note": "Zweite Tramp-Route über die Berge. Knox und Hilton führen diese Abteilung; bei Breckenridge verlieren sie ihre Pferde. Die Helden folgen einer eigenen, nicht kapitelgenau rekonstruierbaren Achse.",
    "sourcePage": "KMG-Text, Kap. 11",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_11.htm"
  },
  {
    "id": "america-37-utah-navajo",
    "book": 37,
    "name": "Utah-Gebiet · Navajo-Station",
    "lat": 37.0,
    "lng": -109.0,
    "region": "Four Corners · USA, regionaler Anker",
    "travelers": ["Old Shatterhand", "Winnetou", "Old Firehand", "Navajo", "Utah"],
    "joins": "Die zuvor getrennten Fährten laufen in der Silbersee-Handlung zusammen; indigene Gruppen sind Romanfiguren, keine Kartenrouten.",
    "note": "Der Text führt die Reise in Utah-Gebiet und schildert Begegnungen mit Utahs und Navajo. Großräumige Orientierung, keine präzise Siedlung oder Stammesgrenze. Old Shatterhand und Winnetou treten als zentrale Vermittler und Beschützer auf; weitere Figuren kommen in den Kapiteln hinzu.",
    "sourcePage": "KMG-Text, Kap. 12–15",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_12.htm"
  },
  {
    "id": "america-37-17",
    "book": 37,
    "name": "Silbersee",
    "lat": 37.5,
    "lng": -110.5,
    "region": "Rocky Mountains / Colorado-Plateau · fiktiver See",
    "travelers": ["Old Shatterhand", "Winnetou", "Old Firehand", "Hobble-Frank", "Tante Droll", "Humply-Bill", "Gunstick-Uncle", "Lord Castlepool", "Ellen Butler", "Verbündete"],
    "joins": "Die Hauptfiguren erreichen das Ziel über verschiedene Handlungsachsen.",
    "note": "Ziel der getrennten Reiseachsen. Der See ist ein literarischer Schauplatz ohne sichere reale Identifikation; Koordinate nur als symbolischer Regionalanker. Am Ziel treffen Old Shatterhand, Winnetou, Old Firehand, Hobble-Frank, Tante Droll, Humply-Bill, Gunstick-Uncle, Lord Castlepool und ihre wechselnden Verbündeten aufeinander.",
    "sourcePage": "KMG-Text, Kap. 16",
    "stationSource": "https://www.karl-may-gesellschaft.de/kmg/primlit/jugend/silbers/kptl_16.htm"
  },
  {
    "id": "america-31-0",
    "book": 31,
    "name": "St. Louis",
    "lat": 38.627,
    "lng": -90.199,
    "region": "Missouri",
    "note": "Winnetou I: geografischer Ausgangsanker; keine exakte Szenenposition.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-31-1",
    "book": 31,
    "name": "Rio Pecos",
    "lat": 32.3,
    "lng": -104.3,
    "region": "New Mexico / Texas",
    "note": "Textlich wiederkehrender Fluss-/Apache-Region-Anker; Marker zeigt nur einen regionalen Abschnitt.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-31-2",
    "book": 31,
    "name": "Rocky Mountains",
    "lat": 39,
    "lng": -106,
    "region": "Rocky Mountains",
    "note": "Gebirgsregion, keine punktgenaue Station.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-32-3",
    "book": 32,
    "name": "Rio Pecos",
    "lat": 32.3,
    "lng": -104.3,
    "region": "New Mexico / Texas",
    "note": "Textlich wiederkehrender Reise- und Apache-Region-Anker; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-32-4",
    "book": 32,
    "name": "Llano Estacado",
    "lat": 33.5,
    "lng": -102.5,
    "region": "Texas / New Mexico",
    "note": "Im Text genannte Hochebene; Marker zeigt nur das Zentrum der Region.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-32-5",
    "book": 32,
    "name": "Santa Fe",
    "lat": 35.687,
    "lng": -105.937,
    "region": "New Mexico",
    "note": "Geografischer Bezugspunkt; Kapitel-/Szenenposition noch abzugleichen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-33-6",
    "book": 33,
    "name": "Rio Pecos",
    "lat": 32.3,
    "lng": -104.3,
    "region": "New Mexico / Texas",
    "note": "Im Text genannter Fluss; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-33-7",
    "book": 33,
    "name": "Sierra Guadalupe",
    "lat": 32,
    "lng": -104.8,
    "region": "Texas / New Mexico",
    "note": "Im Text genannte Gebirgsregion; Koordinate ist nur ein grober Gebietsanker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-33-8",
    "book": 33,
    "name": "Fort Griffin",
    "lat": 32.9,
    "lng": -99.2,
    "region": "Texas",
    "note": "Im Text genannter Fort-Ort; heutige Ortskoordinate, historische Fort-Lage separat zu prüfen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-34-9",
    "book": 34,
    "name": "Llano Estacado",
    "lat": 33.5,
    "lng": -102.5,
    "region": "Texas / New Mexico",
    "note": "Old-Surehand-Handlungsraum; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-34-10",
    "book": 34,
    "name": "Mistake-Cañon",
    "lat": 32.5,
    "lng": -104.6,
    "region": "New Mexico",
    "note": "Im Old-Surehand-Text genannter Schauplatz; exakte moderne Lage unsicher.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-34-11",
    "book": 34,
    "name": "Rio Pecos",
    "lat": 32.3,
    "lng": -104.3,
    "region": "New Mexico / Texas",
    "note": "Im Text genannter Fluss; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-35-12",
    "book": 35,
    "name": "Llano Estacado",
    "lat": 33.5,
    "lng": -102.5,
    "region": "Texas / New Mexico",
    "note": "Im Text genannte Hochebene; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-35-13",
    "book": 35,
    "name": "Rio Pecos",
    "lat": 32.3,
    "lng": -104.3,
    "region": "New Mexico / Texas",
    "note": "Im Text genannter Fluss; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-36-14",
    "book": 36,
    "name": "Llano Estacado",
    "lat": 33.5,
    "lng": -102.5,
    "region": "Texas / New Mexico",
    "note": "Old-Surehand-Handlungsraum; regionaler Marker.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-36-15",
    "book": 36,
    "name": "Fort Davis",
    "lat": 30.6,
    "lng": -103.9,
    "region": "Texas",
    "note": "Im Text genannter Ort; historische Fort-Koordinate separat zu prüfen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-36-16",
    "book": 36,
    "name": "Fort Dodge",
    "lat": 37.75,
    "lng": -100,
    "region": "Kansas",
    "note": "Im Text genannter Ort; historische Fort-Koordinate separat zu prüfen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-38-18",
    "book": 38,
    "name": "St. Louis",
    "lat": 38.627,
    "lng": -90.199,
    "region": "Missouri",
    "note": "Amerika-Referenzanker; konkrete Szene und Route noch zu prüfen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-38-19",
    "book": 38,
    "name": "Dresden",
    "lat": 51.0504,
    "lng": 13.7373,
    "region": "Deutschland",
    "note": "Werkübergreifender Schauplatz im Satan-und-Ischariot-Komplex; genaue Band-/Kapitelzuordnung offen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-39-20",
    "book": 39,
    "name": "Cairo",
    "lat": 30.0444,
    "lng": 31.2357,
    "region": "Ägypten",
    "note": "Satan-und-Ischariot-Handlung verbindet Nordamerika, Europa und Nordafrika; Kapitelreihenfolge noch abzugleichen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-39-21",
    "book": 39,
    "name": "St. Louis",
    "lat": 38.627,
    "lng": -90.199,
    "region": "Missouri",
    "note": "Amerika-Referenzanker; konkrete Szene und Route noch zu prüfen.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-40-22",
    "book": 40,
    "name": "Buenos Aires",
    "lat": -34.6037,
    "lng": -58.3816,
    "region": "Argentinien",
    "note": "Rio-de-la-Plata-Erzählung; Stadtmarker als regionaler Orientierungspunkt.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-40-23",
    "book": 40,
    "name": "Rio de la Plata",
    "lat": -34,
    "lng": -57.5,
    "region": "Argentinien / Uruguay",
    "note": "Flussmündungsgebiet; Marker ist großräumig.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-40-24",
    "book": 40,
    "name": "Pampas",
    "lat": -36,
    "lng": -62,
    "region": "Argentinien",
    "note": "Großräumige Landschaftsreferenz, keine punktgenaue Station.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  },
  {
    "id": "america-41-25",
    "book": 41,
    "name": "Anden",
    "lat": -20,
    "lng": -69,
    "region": "Südamerika",
    "note": "Gebirgsregion im Titelraum; Marker ist großräumig und keine exakte Route.",
    "stationSource": "Karl-May-Gesellschaft: Primärtext/Originalausgaben; geografischer Arbeitsanker, keine kapitelgenaue Route"
  }
];
places.push(...americaPlaces);
// Stationenlisten nach Band; Sekundärregister zur Volltextprüfung, Originalschreibweise erhalten.
const stationNames={
 1:'Dschebel Aures|Dra el Haua|Wadi Tarfaui|Seddada|Kris|Dgasche|Schott Dscherid|Fetnassa|Beschni|Negua|Mansurah|Kbilli|Tripolis|Kufarah|Kairo|Dschidda|Mekka|Wüste El Nahman|Maskat|Basra|Bagdad|Stromschnellen von Chelab|Wadi Dschehennem|Wadi Murr|Aïn el Khalkhan|El Kasr|Mossul|Baadri|Scheik Adi',
 2:'Kaloni|Bebozi|Cheloki|Spandareh|Bebadi|Amadijah|Hajis|Maglana|Tiah|Gumri|Mia|Seraruh|Lizan|Schohrd',
 3:'Großer Zab|Garran|Djalah|Beni Seyd|Ghadhim|Bagdad|Hilla|Birs Nimrud|Samara|Tekrit|Thatar|El Deïr|Damaskus|Salehiëh|Kubbet en Nassr|Dümar|Es Suk|Sebdani|Schijit|Sorheïr|Baalbeck|Dschead|Aïn Ata|Tripoli|Beirut|Stambul|Tschatalsche|Indschigis|Wisa|Kirkilissar|Adrianopel',
 4:'Bu-kiöj|Geren|Dere-Kiöj|Koschikawak|Dschnibaschlü|Kabatsch|Mastanly|Stajanowa|Maden|Topoklu|Ismilan|Nastan|Kara-Bulak|Barutin|Dubnitza|Nevrekup|Menlik|Derbend|Jenikoi|Tekirlik|Radowa|Dabila|Ostromdscha',
 5:'Radowitsch|Karbinzy|Warzy|Sbiganzy|Jerßely|Kilissely|Guriler|Rumelia',
 6:'Treska-Konak|Glogovik|Juwelenhöhle|Kolutschin|Rugova|Pacha|Newera-Khan|Gori|Skala|Skutari|Antivari|Saloniki|Uskub'
};
const knownCoordinates={
 'Kairo':[30.0444,31.2357],'Tripolis':[32.8872,13.1913],'Kufarah':[24.18,23.31],
 'Dschidda':[21.4858,39.1925],'Mekka':[21.3891,39.8579],'Maskat':[23.588,58.3829],
 'Basra':[30.5085,47.7804],'Bagdad':[33.3152,44.3661],'Mossul':[36.34,43.13],
 'Scheik Adi':[36.77,43.29],'Amadijah':[37.09,43.49],'Gumri':[40.79,43.84],
 'Hilla':[32.48,44.43],'Damaskus':[33.5138,36.2765],'Baalbeck':[34.0058,36.2181],
 'Tripoli':[34.4367,35.8497],'Beirut':[33.8938,35.5018],'Stambul':[41.0082,28.9784],
 'Adrianopel':[41.6771,26.5557],'Tschatalsche':[41.14,28.46],'Wisa':[41.57,27.77],
 'Kirkilissar':[41.735,27.225],'Kalkandelen':[42.006,20.971],'Radowitsch':[41.638,22.464],'Menlik':[41.52,23.39],
 'Rugova':[42.67,20.25],'Skutari':[42.0683,19.5126],'Antivari':[42.093,19.1],'Saloniki':[40.6401,22.9444],'Uskub':[41.9981,21.4254]
};
const stationRecords=Object.entries(stationNames).flatMap(([book,names])=>names.split('|').map((name,order)=>{
 const coord=knownCoordinates[name];
 return {id:'route-station-'+book+'-'+order,book:Number(book),name,routeOrder:order,
  ...(coord?{lat:coord[0],lng:coord[1]}:{}),
  region:'Reise-Station · Identifikation/Georeferenzierung wird geprüft',
  note:'Aus einer sekundären Stationenliste übernommen. Originalschreibweise bleibt erhalten; Primärtext, Kapitel und moderne Identifikation werden noch einzeln geprüft.',
  stationSource:'Karl-May-Wiki: Stationen der Reise der Helden im Orientzyklus'};
}));
stationRecords.forEach(p=>{
 if(!places.some(x=>x.book===p.book&&x.name.toLocaleLowerCase('de')===p.name.toLocaleLowerCase('de')))places.push(p);
});
const stopNumberById=new Map(),stopCountsByBook=new Map();
places.forEach(p=>{const n=(stopCountsByBook.get(p.book)||0)+1;stopCountsByBook.set(p.book,n);stopNumberById.set(p.id,n);});
function loadSelectedWorks(){
 try{
  const saved=JSON.parse(localStorage.getItem('km-selected-works'));
  if(Array.isArray(saved))return new Set(saved.map(Number).filter(id=>works.some(w=>w.id===id)));
 }catch(_error){}
 return new Set([37]);
}
let selectedWorks=loadSelectedWorks(),activeId=null,labelsVisible=true,progress=100;
const mapNode=document.getElementById('map'),mapHealth=document.getElementById('mapHealth');
let map=null,markers={},routeLayers=[],loadedTiles=0,failedTiles=0;
function health(message,error=false){if(!mapHealth)return;mapHealth.textContent=message;mapHealth.classList.toggle('is-error',error);}
function visiblePlaces(){return places.filter(p=>selectedWorks.has(p.book));}
function initMap(){
 if(!window.L){health('KARTE FEHLER · Leaflet konnte nicht geladen werden',true);return;}
 map=L.map(mapNode,{zoomControl:true,scrollWheelZoom:true,preferCanvas:true}).setView([37.2,34.2],5);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>',crossOrigin:true})
 .on('tileload',()=>{loadedTiles++;updateHealth();}).on('tileerror',()=>{failedTiles++;updateHealth();}).addTo(map);
 places.forEach((p,i)=>{
  if(!Number.isFinite(p.lat)||!Number.isFinite(p.lng))return;
  const icon=L.divIcon({className:'km-marker-wrap',html:'<div class="km-marker uncertain"><span>'+String(stopNumberById.get(p.id)||0).padStart(2,'0')+'</span></div>',iconSize:[28,28],iconAnchor:[14,27],popupAnchor:[0,-25]});
  const marker=L.marker([p.lat,p.lng],{icon,title:p.name,alt:p.name});
  marker.bindPopup('<div class="popup-title">'+p.name+(p.modernName?' · '+p.modernName:'')+'</div><span class="popup-tag">WERK '+String(p.book).padStart(2,'0')+' · TEXTORT</span><div class="popup-copy">'+p.note+(p.travelers?'<br><b>Unterwegs:</b> '+p.travelers.join(', '):'')+(p.joins?'<br><b>Wer dazukommt:</b> '+p.joins:'')+(p.sourcePage?'<br>Textstelle: '+p.sourcePage:p.stationSource?'<br>Quelle: '+p.stationSource:'')+'</div>');
  marker.on('click',()=>selectPlace(p.id,false));marker.bindTooltip(p.name,{permanent:labelsVisible,direction:'right',offset:[8,-10],className:'km-tooltip'});
  markers[p.id]=marker;
 });
 drawRoute();renderMapLayers();
 map.whenReady(()=>{setTimeout(()=>{map.invalidateSize();updateHealth();fitPlaces();},180);});
}
function renderMapLayers(){
 if(!map)return;
 Object.values(markers).forEach(m=>{if(map.hasLayer(m))map.removeLayer(m);});
 routeLayers.forEach(l=>map.removeLayer(l));routeLayers=[];
 visiblePlaces().filter(p=>markers[p.id]).forEach(p=>markers[p.id].addTo(map));
 drawRoute();
 updateHealth();
}
function updateHealth(){
 if(!map)return;const size=map.getSize();
 if(size.x<2||size.y<2){health('KARTE FEHLER · Kartenfläche '+size.x+' × '+size.y+' px',true);return;}
 const count=visiblePlaces().length;
 if(failedTiles>0&&loadedTiles===0)health('KARTE FEHLER · Kartendaten nicht erreichbar ('+failedTiles+' Kacheln)',true);
 else if(loadedTiles>0)health('KARTE GELADEN · '+loadedTiles+' Kacheln · '+count+' Ortsanker',false);
 else health('KARTE LÄDT · '+count+' Ortsanker · warte auf Kartenkacheln');
}
function drawRoute(){
 routeLayers.forEach(layer=>{if(map)map.removeLayer(layer);});routeLayers=[];
 if(!map)return;
 const ids=[...selectedWorks];
 const routeConfig=window.KM_ROUTES;
 ids.forEach(bookId=>{
  if(bookId===6){
   // Band 6: connect every mapped place that has a primary-text page reference,
   // in the order of its earliest cited page. Places without reliable coordinates
   // remain visible as markers but are omitted from the line.
   const mapped=places.filter(p=>p.book===6&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.sourcePage);
   const pageNumber=p=>{
    const match=String(p.sourcePage).match(/S\.\s*(\d+)/);
    return match?Number(match[1]):Number.MAX_SAFE_INTEGER;
   };
   mapped.sort((a,b)=>pageNumber(a)-pageNumber(b));
   const count=Math.max(1,Math.ceil(mapped.length*progress/100));
   const coords=mapped.slice(0,count).map(p=>[p.lat,p.lng]);
   if(coords.length>1)routeLayers.push(L.polyline(coords,{color:'#3f5c4d',weight:4,dashArray:'7 7',opacity:.9,interactive:false}).addTo(map));
   return; // skip remaining volume logic for this book inside forEach
  }
  if(bookId===37){
   const axes=routeConfig.axes['37']||[];
   axes.forEach((axis,index)=>{
    const sequence=axis.stops.map(id=>places.find(p=>p.id===id)).filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng));
    const shown=Math.max(1,Math.ceil(sequence.length*progress/100));
    const coords=sequence.slice(0,shown).map(p=>[p.lat,p.lng]);
    if(coords.length>1)routeLayers.push(L.polyline(coords,{color:axis.color||'#b88945',weight:index===0?4:3,dashArray:index===0?'':'7 7',opacity:.88,interactive:false}).addTo(map));
   });
   return;
  }
  // Use the georeferenced book-specific anchor stops as a visible provisional route.
  // The anchors are explicitly marked as approximate until checked chapter by chapter.
  const routeStopIds=routeConfig.byBook;
  const routeEntry=routeStopIds[bookId]||[];
  const sequence=(routeEntry==='stationRecords'?stationRecords.filter(p=>p.book===1&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)).sort((a,b)=>a.routeOrder-b.routeOrder):routeEntry).map(item=>typeof item==='string'?places.find(p=>p.id===item):item).filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng));
  const total=sequence.length,shown=Math.max(1,Math.ceil(total*progress/100));
  const coords=sequence.slice(0,shown).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)).map(p=>[p.lat,p.lng]);
  if(coords.length>1)routeLayers.push(L.polyline(coords,{color:'#b88945',weight:3,dashArray:'6 7',opacity:.82,interactive:false}).addTo(map));
 });
 // Band 1 -> Band 2 continuity in the Mosul / Sheikh Adi / Amadijah area.
 // These are the mapped textual station markers; intermediate places without
 // secure coordinates are omitted, so this is a provisional dashed connection.
 if(selectedWorks.has(1)||selectedWorks.has(2)){
  const continuationIds=routeConfig.continuity.orient;
  const continuation=continuationIds.map(id=>places.find(p=>p.id===id)).filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng));
  const shown=Math.max(1,Math.ceil(continuation.length*progress/100));
  const coords=continuation.slice(0,shown).map(p=>[p.lat,p.lng]);
  if(coords.length>1)routeLayers.push(L.polyline(coords,{color:'#b88945',weight:4,dashArray:'5 6',opacity:.95,interactive:false}).addTo(map));
 }
 // Volume-to-volume continuity bridges:
 // 3→4 meets at Istanbul; 5→6 meets at Shkodër/Skutari (same mapped city).
 // 4→5 continues from Menlik to Radowitsch. This connector is provisional.
 if(selectedWorks.has(4)||selectedWorks.has(5)){
  const bridgeIds=routeConfig.continuity.balkans;
  const bridge=bridgeIds.map(id=>places.find(p=>p.id===id)).filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng));
  if(bridge.length===2)routeLayers.push(L.polyline(bridge.map(p=>[p.lat,p.lng]),{color:'#b88945',weight:4,dashArray:'5 6',opacity:.95,interactive:false}).addTo(map));
 }
}
function fitPlaces(){
 if(!map)return;const list=visiblePlaces();
 const mapped=list.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng));if(mapped.length)map.fitBounds(L.latLngBounds(mapped.map(p=>[p.lat,p.lng])).pad(.16),{animate:false});
}
function renderList(){
 const list=visiblePlaces(),container=document.getElementById('places');
 const filter=document.getElementById('chapter').value;
 const query=document.getElementById('placeSearch').value.trim().toLocaleLowerCase('de');
 const sourced=filter==='review'?list.filter(p=>p.sourcePage||p.stationSource):list;
 const filtered=query?sourced.filter(p=>[p.name,p.modernName,p.region,p.note,...(p.aliases||[])].filter(Boolean).join(' ').toLocaleLowerCase('de').includes(query)):sourced;
 let previousBook=null;const bookCounters=new Map();
 container.innerHTML=filtered.map(p=>{
  const number=(bookCounters.get(p.book)||0)+1;bookCounters.set(p.book,number);
  const heading=previousBook!==p.book?'<div class="places-book-heading">'+(works.find(w=>w.id===p.book)?.title||('Werk '+p.book))+'</div>':'';
  previousBook=p.book;
  return heading+'<div class="place '+(p.id===activeId?'active':'')+'" data-id="'+p.id+'"><div class="place-index">'+String(number).padStart(2,'0')+'</div><div><div class="place-name">'+p.name+(p.modernName?' · '+p.modernName:'')+'</div><div class="place-meta">Werk '+p.book+' · '+p.region+'<br>'+p.note+(p.travelers?'<br><b>Unterwegs:</b> '+p.travelers.join(', '):'')+(p.joins?'<br><b>Dazukommen:</b> '+p.joins:'')+(p.aliases&&p.aliases.length?'<br>Alias: '+p.aliases.join(', '):'')+(p.sourcePage?'<br>Textstelle: '+p.sourcePage:'')+'</div></div><div class="place-state">'+(p.sourcePage?'TEXT':p.stationSource?'REGISTER':'OFFEN')+'</div></div>';
 }).join('');
 container.querySelectorAll('.place').forEach(el=>el.addEventListener('click',()=>selectPlace(el.dataset.id,true)));
 document.getElementById('stopCount').textContent=filtered.length+' ORTSNAMEN';
}
function selectPlace(id,pan=true){
 activeId=id;renderList();
 places.forEach(p=>{const marker=markers[p.id],el=marker?.getElement(),pin=el?.querySelector('.km-marker');if(pin)pin.classList.toggle('selected',p.id===id);});
 const p=places.find(x=>x.id===id);
 if(p&&map&&pan&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&markers[id]){map.flyTo([p.lat,p.lng],Math.max(map.getZoom(),7),{duration:.5});markers[id].openPopup();}
}
function renderWorkControls(){
 const host=document.getElementById('workChecks');
 if(!host)return;
 const query=document.getElementById('workSearch').value.trim().toLocaleLowerCase('de');
 const groups=[...new Set(works.map(w=>w.group))];
 host.innerHTML=groups.map(group=>{
  const items=works.filter(w=>w.group===group);
  const matches=items.filter(w=>(w.title+' '+w.group).toLocaleLowerCase('de').includes(query));
  if(!matches.length)return '';
  return '<details class="work-group" '+(matches.some(w=>selectedWorks.has(w.id))||query?'open':'')+'><summary class="work-group-title">'+group+' <span>'+matches.length+'</span></summary><div class="work-group-items">'+matches.map(w=>'<label class="work-option"><input type="checkbox" data-work-id="'+w.id+'" '+(selectedWorks.has(w.id)?'checked':'')+'><span>'+w.title+'</span></label>').join('')+'</div></details>';
 }).join('');
 const all=selectedWorks.size===works.length;
 document.getElementById('selectAllWorks').textContent=all?'Alle ausgewählt':'Alle Werke';
 document.getElementById('selectedWorkSummary').textContent=selectedWorks.size+' von '+works.length+' Werken ausgewählt · '+visiblePlaces().length+' Ortsanker derzeit erfasst.';
 const label=all?'Alle Werke der Karl-May-Hauptfigur':selectedWorks.size+' ausgewählte Werke';
 document.getElementById('bookNumber').textContent=all?'ALL':String(selectedWorks.size).padStart(2,'0');
 document.getElementById('bookTitle').textContent=label;
 document.querySelector('.map-top .eyebrow').textContent='KARTE / '+(all?'ALLE':'AUSWAHL');
 document.querySelector('.map-top strong').textContent=label;
 document.getElementById('map').setAttribute('aria-label','Karte der ausgewählten Karl-May-Werke');
 document.getElementById('bookContinuity').textContent='Kara Ben Nemsi, Old Shatterhand und weitere Namen werden hier als Namen derselben Karl-May-Heldenfigur behandelt. Werkfilter steuern gemeinsam die sichtbaren Stationen.';
 document.getElementById('journeySummary').textContent='Orientzyklus · Mahdi-Romane · Silberner Löwe · Spätwerk · Erzählungen';
 if(selectedWorks.size===1&&selectedWorks.has(37)){
  document.getElementById('bookContinuity').textContent='Vier Reiseachsen: Arkansas-Dampfer, Westland-Gruppe, dazu die zwei getrennten Tramp-Routen über La Veta und Morrison–Georgetown–Breckenridge. Die Figurenliste an jedem Ort zeigt, wer dazukommt oder die Gruppe verlässt.';
  document.getElementById('journeySummary').textContent='Arkansas → Osage-nook → Kansas → Rocky Mountains → Silbersee';
  document.querySelector('.map-note span:last-child').textContent='Der Roman spielt zunächst auf dem Arkansas und führt dann nach Kansas und in die Rocky Mountains. Blau: Dampferfahrt; Ocker: Helden-/Westlandgruppe; Rot und Violett: die getrennten Tramp-Routen. Osage-nook, Black-bear-Fluß, Eagle-tail und Silbersee sind nicht sicher georeferenzierte Romanorte; ihre Punkte zeigen nur die erzählerische Region. Quellen und Figurenwechsel stehen im Ortsregister.';
 }else{
  document.querySelector('.map-note span:last-child').textContent='Orte und Routen aus verschiedenen Karl-May-Werken. Gestrichelte Linien sind Arbeitsrekonstruktionen; unklare Romanorte sind als ungefähre Regionalanker markiert. Wähle ein Werk aus, um dessen Stationen und Reisegruppe zu sehen.';
 }
}
function changeWorks(){
 activeId=null;
 localStorage.setItem('km-selected-works',JSON.stringify([...selectedWorks]));
 renderWorkControls();
 renderList();
 renderMapLayers();
 drawRoute();
 fitPlaces();
}
document.getElementById('workChecks').addEventListener('change',e=>{const box=e.target.closest('input[data-work-id]');if(!box)return;const id=Number(box.dataset.workId);if(box.checked)selectedWorks.add(id);else selectedWorks.delete(id);changeWorks();});
document.getElementById('selectAllWorks').addEventListener('click',()=>{selectedWorks=new Set(works.map(w=>w.id));changeWorks();});
document.getElementById('clearWorks').addEventListener('click',()=>{selectedWorks.clear();changeWorks();});
document.getElementById('progress').addEventListener('input',e=>{progress=Number(e.target.value);document.getElementById('progressLabel').textContent=progress+'%';drawRoute();});
document.getElementById('chapter').addEventListener('change',()=>renderList());
document.getElementById('placeSearch').addEventListener('input',()=>renderList());
document.getElementById('workSearch').addEventListener('input',()=>renderWorkControls());
document.getElementById('fit').addEventListener('click',()=>{activeId=null;renderList();fitPlaces();});
document.getElementById('toggleLabels').addEventListener('click',e=>{
 labelsVisible=!labelsVisible;e.currentTarget.setAttribute('aria-pressed',String(labelsVisible));e.currentTarget.textContent=labelsVisible?'Ortsnamen':'Namen aus';
 Object.values(markers).forEach(marker=>{if(labelsVisible)marker.openTooltip();else marker.closeTooltip();});
});
initMap();renderWorkControls();renderList();
window.addEventListener('resize',()=>{if(map){map.invalidateSize();updateHealth();}});

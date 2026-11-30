const places=[
{id:'cairo',name:'Kairo',lat:30.0444,lng:31.2357,region:'Ägypten',note:'Geografischer Referenzpunkt für den Raum Ägypten.'},
{id:'suez',name:'Suez',lat:29.9668,lng:32.5498,region:'Ägypten · Rotes Meer',note:'Orientierungsanker am nördlichen Ende des Roten Meeres.'},
{id:'sinai',name:'Sinai',lat:29.5,lng:33.8,region:'Sinai-Halbinsel',note:'Großräumige Landschaftsreferenz; kein punktgenauer Schauplatz.'},
{id:'aqaba',name:'Golf von Aqaba',lat:29.53,lng:34.95,region:'Rotes Meer',note:'Geografischer Referenzpunkt zur Orientierung im Gebiet.'},
{id:'mecca',name:'Mekka',lat:21.3891,lng:39.8579,region:'Arabische Halbinsel',note:'Geografischer Referenzpunkt. Textbezug und Reiseabfolge werden separat verifiziert.'}
];
const W=1000,H=700;
const project=(lng,lat)=>[(lng-25)/20*W,(35-lat)/20*H];
const pathFrom=points=>points.map((p,i)=>{const [x,y]=project(p[0],p[1]);return (i?'L':'M')+x.toFixed(1)+','+y.toFixed(1)}).join(' ')+' Z';
const land=[
[[25,35],[31,35],[32,33],[32,31],[34,30],[35,28],[34,26],[33,24],[32,21],[30,18],[28,15],[25,15]],
[[32,35],[45,35],[45,32],[43,31],[42,29],[41,27],[40,24],[39,21],[38,18],[35,15],[33,18],[34,22],[35,26],[34,29],[32,31]],
[[32,31],[33,30],[34.2,29.8],[34.8,28.5],[35,27],[34.2,26],[33.2,27],[32.5,29],[32,30]],
[[25,35],[45,35],[45,34],[43,33],[41,33],[39,34],[36,34],[34,35]]
];
let activeId=null,labelsVisible=true,progress=100;
const map=document.getElementById('map');
function drawMap(){
 const grid=[];
 for(let lng=25;lng<=45;lng+=5){const [x]=project(lng,15);grid.push('<line class="gridline" x1="'+x+'" y1="0" x2="'+x+'" y2="'+H+'"/><text class="coord" x="'+x+'" y="25">'+lng+'°E</text>');}
 for(let lat=15;lat<=35;lat+=5){const [,y]=project(25,lat);grid.push('<line class="gridline" x1="0" y1="'+y+'" x2="'+W+'" y2="'+y+'"/><text class="coord" x="12" y="'+(y-8)+'">'+lat+'°N</text>');}
 const landPaths=land.map((p,i)=>'<path class="land land-'+i+'" d="'+pathFrom(p)+'"/>').join('');
 const routePoints=places.slice(0,Math.max(1,Math.ceil(places.length*progress/100))).map(p=>project(p.lng,p.lat).join(',')).join(' ');
 const markers=places.map((p,i)=>{const [x,y]=project(p.lng,p.lat);const selected=p.id===activeId;const label=labelsVisible?'<text class="map-label" x="'+(x+17)+'" y="'+(y-13)+'">'+p.name+'</text>':'';return '<g class="map-point '+(selected?'is-selected':'')+'" data-id="'+p.id+'" tabindex="0" role="button" aria-label="'+p.name+'"><circle class="marker-halo" cx="'+x+'" cy="'+y+'" r="15"/><circle class="marker-dot" cx="'+x+'" cy="'+y+'" r="10"/><text class="marker-number" x="'+x+'" y="'+(y+4)+'">'+(i+1)+'</text>'+label+'</g>';}).join('');
 map.innerHTML='<svg class="atlas-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Schematische geografische Karte von Ägypten, Sinai und der Arabischen Halbinsel"><rect class="sea" width="'+W+'" height="'+H+'"/>'+grid.join('')+landPaths+'<text class="water-label" x="360" y="170">MITTELMEER</text><text class="water-label" x="460" y="470" transform="rotate(-72 460 470)">ROTES MEER</text><text class="region-label" x="115" y="480">NORDOSTAFRIKA</text><text class="region-label" x="670" y="510">ARABISCHE HALBINSEL</text><polyline class="route-line" points="'+routePoints+'"/>'+markers+'<text class="map-disclaimer" x="24" y="675">SCHEMATISCHE ORIENTIERUNG · NICHT MASSSTABSGETREU</text></svg>';
 map.querySelectorAll('.map-point').forEach(el=>{const activate=()=>selectPlace(el.dataset.id);el.addEventListener('click',activate);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});});
}
function renderList(){const container=document.getElementById('places');container.innerHTML=places.map((p,i)=>'<div class="place '+(p.id===activeId?'active':'')+'" data-id="'+p.id+'" data-review="true"><div class="place-index">'+String(i+1).padStart(2,'0')+'</div><div><div class="place-name">'+p.name+'</div><div class="place-meta">'+p.region+'<br>'+p.note+'</div></div><div class="place-state">OFFEN</div></div>').join('');container.querySelectorAll('.place').forEach(el=>el.addEventListener('click',()=>selectPlace(el.dataset.id)));document.getElementById('stopCount').textContent=places.length+' ORTSANKER';}
function selectPlace(id){activeId=id;renderList();drawMap();const el=map.querySelector('[data-id="'+id+'"]');if(el)el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'});}
document.getElementById('progress').addEventListener('input',e=>{progress=Number(e.target.value);document.getElementById('progressLabel').textContent=progress+'%';drawMap();});
document.getElementById('chapter').innerHTML='<option value="all">Alle Ortsanker · unzugeordnet</option><option value="review">Nur offene Quellenprüfung</option>';
document.getElementById('chapter').addEventListener('change',e=>{document.querySelectorAll('.place').forEach(el=>el.style.display='');});
document.getElementById('fit').addEventListener('click',()=>{activeId=null;renderList();drawMap();});
document.getElementById('toggleLabels').addEventListener('click',e=>{labelsVisible=!labelsVisible;e.currentTarget.setAttribute('aria-pressed',String(labelsVisible));e.currentTarget.textContent=labelsVisible?'Ortsnamen':'Namen aus';drawMap();});
drawMap();renderList();
function reportMapHealth(){
 const status=document.getElementById('mapHealth');
 const svg=map.querySelector('svg.atlas-svg');
 if(!status)return;
 if(!svg){status.textContent='KARTE FEHLER · SVG fehlt';status.classList.add('is-error');return;}
 const rect=svg.getBoundingClientRect();
 const markerCount=svg.querySelectorAll('.map-point').length;
 const visible=rect.width>1&&rect.height>1&&getComputedStyle(svg).display!=='none'&&getComputedStyle(svg).visibility!=='hidden';
 if(visible){status.textContent='KARTE IM LAYOUT · '+Math.round(rect.width)+' × '+Math.round(rect.height)+' px · '+markerCount+' Marker';status.classList.remove('is-error');}
 else{status.textContent='KARTE FEHLER · SVG '+Math.round(rect.width)+' × '+Math.round(rect.height)+' px';status.classList.add('is-error');}
}
requestAnimationFrame(reportMapHealth);
window.addEventListener('resize',()=>requestAnimationFrame(reportMapHealth));


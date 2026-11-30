const places=[
{id:'cairo',name:'Kairo',lat:30.0444,lng:31.2357,region:'Ägypten',note:'Geografischer Referenzpunkt für den Raum Ägypten.'},
{id:'suez',name:'Suez',lat:29.9668,lng:32.5498,region:'Ägypten · Rotes Meer',note:'Orientierungsanker am nördlichen Ende des Roten Meeres.'},
{id:'sinai',name:'Sinai',lat:29.5,lng:33.8,region:'Sinai-Halbinsel',note:'Großräumige Landschaftsreferenz; kein punktgenauer Schauplatz.'},
{id:'aqaba',name:'Golf von Aqaba',lat:29.53,lng:34.95,region:'Rotes Meer',note:'Geografischer Referenzpunkt zur Orientierung im Gebiet.'},
{id:'mecca',name:'Mekka',lat:21.3891,lng:39.8579,region:'Arabische Halbinsel',note:'Geografischer Referenzpunkt. Textbezug und Reiseabfolge werden separat verifiziert.'}
];
let activeId=null,labelsVisible=true,progress=100;
const mapNode=document.getElementById('map');
const mapHealth=document.getElementById('mapHealth');
let map=null,markers={},routeLayer=null,loadedTiles=0,failedTiles=0;
function health(message,error=false){if(!mapHealth)return;mapHealth.textContent=message;mapHealth.classList.toggle('is-error',error);}
function initMap(){
 if(!window.L){health('KARTE FEHLER · Leaflet konnte nicht geladen werden',true);return;}
 map=L.map(mapNode,{zoomControl:true,scrollWheelZoom:true,preferCanvas:true}).setView([27.2,36.2],5);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  maxZoom:19,
  attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>',
  crossOrigin:true
 }).on('tileload',()=>{loadedTiles++;updateHealth();}).on('tileerror',()=>{failedTiles++;updateHealth();}).addTo(map);
 routeLayer=L.polyline([],{color:'#b88945',weight:3,dashArray:'6 8',opacity:.75,interactive:false}).addTo(map);
 places.forEach((p,i)=>{
  const icon=L.divIcon({className:'km-marker-wrap',html:'<div class="km-marker '+(i>0?'uncertain':'')+'"><span>'+(i+1)+'</span></div>',iconSize:[28,28],iconAnchor:[14,27],popupAnchor:[0,-25]});
  const marker=L.marker([p.lat,p.lng],{icon,title:p.name,alt:p.name}).addTo(map);
  marker.bindPopup('<div class="popup-title">'+p.name+'</div><span class="popup-tag">GEOGRAFISCHER ORTSANKER · OFFEN</span><div class="popup-copy">'+p.note+'</div>');
  marker.on('click',()=>selectPlace(p.id,false));
  marker.bindTooltip(p.name,{permanent:labelsVisible,direction:'right',offset:[8,-10],className:'km-tooltip'});
  markers[p.id]=marker;
 });
 drawRoute();
 map.whenReady(()=>{setTimeout(()=>{map.invalidateSize();updateHealth();fitPlaces();},150);});
}
function updateHealth(){
 if(!map)return;
 const size=map.getSize();
 if(size.x<2||size.y<2){health('KARTE FEHLER · Kartenfläche '+size.x+' × '+size.y+' px',true);return;}
 const count=Object.keys(markers).length;
 if(failedTiles>0&&loadedTiles===0)health('KARTE FEHLER · Kartendaten nicht erreichbar ('+failedTiles+' Kacheln)',true);
 else if(loadedTiles>0)health('KARTE GELADEN · '+loadedTiles+' Kacheln · '+count+' Marker'+(failedTiles?' · '+failedTiles+' fehlgeschlagen':''),failedTiles>loadedTiles);
 else health('KARTE LÄDT · '+count+' Marker · warte auf Kartenkacheln');
}
function drawRoute(){
 if(!routeLayer)return;
 const visible=places.slice(0,Math.max(1,Math.ceil(places.length*progress/100))).map(p=>[p.lat,p.lng]);
 routeLayer.setLatLngs(visible);
}
function fitPlaces(){
 if(!map)return;
 const bounds=L.latLngBounds(places.map(p=>[p.lat,p.lng]));
 map.fitBounds(bounds.pad(.16),{animate:false});
}
function renderList(){
 const container=document.getElementById('places');
 container.innerHTML=places.map((p,i)=>'<div class="place '+(p.id===activeId?'active':'')+'" data-id="'+p.id+'" data-review="true"><div class="place-index">'+String(i+1).padStart(2,'0')+'</div><div><div class="place-name">'+p.name+'</div><div class="place-meta">'+p.region+'<br>'+p.note+'</div></div><div class="place-state">OFFEN</div></div>').join('');
 container.querySelectorAll('.place').forEach(el=>el.addEventListener('click',()=>selectPlace(el.dataset.id,true)));
 document.getElementById('stopCount').textContent=places.length+' ORTSANKER';
}
function selectPlace(id,pan=true){
 activeId=id;renderList();
 places.forEach(p=>{const marker=markers[p.id];if(!marker)return;const el=marker.getElement();const pin=el?.querySelector('.km-marker');if(pin)pin.classList.toggle('selected',p.id===id);});
 const p=places.find(x=>x.id===id);
 if(p&&map&&pan){map.flyTo([p.lat,p.lng],Math.max(map.getZoom(),7),{duration:.5});markers[id].openPopup();}
}
document.getElementById('progress').addEventListener('input',e=>{progress=Number(e.target.value);document.getElementById('progressLabel').textContent=progress+'%';drawRoute();});
document.getElementById('chapter').addEventListener('change',e=>{document.querySelectorAll('.place').forEach(el=>el.style.display=e.target.value==='review'?'':'');});
document.getElementById('fit').addEventListener('click',()=>{activeId=null;renderList();fitPlaces();});
document.getElementById('toggleLabels').addEventListener('click',e=>{
 labelsVisible=!labelsVisible;e.currentTarget.setAttribute('aria-pressed',String(labelsVisible));e.currentTarget.textContent=labelsVisible?'Ortsnamen':'Namen aus';
 Object.values(markers).forEach(marker=>{if(labelsVisible)marker.openTooltip();else marker.closeTooltip();});
});
initMap();renderList();
window.addEventListener('resize',()=>{if(map){map.invalidateSize();updateHealth();}});

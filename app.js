{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
const sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Снимки &copy; Esri, Maxar, Earthstar Geographics'});
const map=L.map('map',{zoomControl:false,layers:[osm],zoomSnap:.5,minZoom:5});
L.control.zoom({position:'bottomright',zoomInTitle:'Приблизить',zoomOutTitle:'Отдалить'}).addTo(map);
L.control.layers({'Карта':osm,'Спутник':sat},null,{position:'bottomright',collapsed:innerWidth<=760}).addTo(map);
const V={miami:[[25.715,-80.27],[25.86,-80.11]],center:[[25.762,-80.2],[25.793,-80.18]],beach:[[25.774,-80.14],[25.799,-80.124]],keys:[[24.5,-81.85],[25.3,-80.2]],fl:[[24.5,-86],[30.8,-80]],se:[[29.6,-86.5],[36.1,-80.8]]};
const SURE=['','Прототип назван в источнике','Собирательный образ, точного прототипа нет'];
// вид точки: d — район, r — город или регион, p — место
const kind=p=>p.group==='Города и регионы'?'r':p.group.startsWith('Районы')?'d':'p';
const cluster=L.markerClusterGroup({maxClusterRadius:46,showCoverageOnHover:false,disableClusteringAtZoom:17,animate:!calm,iconCreateFunction:c=>L.divIcon({html:`<div class="cl">${c.getChildCount()}</div>`,className:'',iconSize:[38,38]})}).addTo(map);
PLACES.forEach((p,i)=>{p.i=i;p.k=kind(p);
 const own=p.k==='d'&&DISTRICTS[p.name];
 p.m=L.marker([p.lat,p.lng],{title:`${p.name}: ${p.real}`,alt:p.name,zIndexOffset:p.k==='p'?0:500,icon:L.divIcon({className:'',iconSize:[18,18],html:`${own?'':`<div class="pin ${p.k} c${p.sure}"></div>`}<div class="tag ${p.k} no"><b>${p.name}</b><i>${p.real}</i></div>`})});
 const at=`${p.lat},${p.lng}`;
 p.m.bindPopup(`<h3>${p.name}</h3><p>Прототип: <b>${p.real}</b></p>${p.note?`<p>${p.note}</p>`:''}<small>${SURE[p.sure]}.<br>Источник: <a target="_blank" rel="noopener" href="${p.source}">${p.sourceName}</a></small><div class="links"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${at}">Google Maps</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${at}">Street View</a></div>`,{maxWidth:290,minWidth:250,autoPanPaddingTopLeft:[16,120],autoPanPaddingBottomRight:[16,90]});
 p.m.on('popupopen',()=>mark(p)).on('popupclose',()=>mark(null));
 if(own)p.poly=L.geoJSON(DISTRICTS[p.name],{style:{className:'district'}}).on('click',()=>p.m.openPopup());
});
let shown=[];
function mark(p){PLACES.forEach(o=>o.poly&&o.poly.eachLayer(l=>l._path&&l._path.classList.toggle('on',o===p)));document.querySelectorAll('#list button').forEach(b=>b.setAttribute('aria-current',!!p&&+b.dataset.i===p.i))}
const onZoom=(p,z)=>p.k==='d'?z>=11.5:p.k==='r'?(p.name!=='Vice City'||z<11.5):true;
function layers(){const z=map.getZoom();for(const p of PLACES){if(p.k==='p')continue;const on=shown.includes(p)&&onZoom(p,z);
 for(const l of[p.poly,p.m])if(l&&map.hasLayer(l)!==on&&!(l===p.m&&!on&&p.m.isPopupOpen()))on?l.addTo(map):l.remove()}tags()}
function tags(){ // подписи ставятся без наложений, районы в приоритете
 const S=map.getSize(),box=[],vis=[];
 for(const e of[$('hero'),$('bar'),$('views'),$('panel'),document.querySelector('.leaflet-bottom.leaflet-right')]){const r=e.getBoundingClientRect();if(r.width)box.push({x:r.x,y:r.y,w:r.width,h:r.height})}
 document.querySelectorAll('.cl').forEach(c=>{const r=c.getBoundingClientRect();box.push({x:r.x,y:r.y,w:r.width,h:r.height})});
 for(const p of shown){const e=p.m._icon;e&&e.querySelector('.tag').classList.add('no');if(!e||(p.k==='p'&&cluster.getVisibleParent(p.m)!==p.m))continue;const c=map.latLngToContainerPoint([p.lat,p.lng]);if(c.x<0||c.y<0||c.x>S.x||c.y>S.y)continue;vis.push({p,c,t:e.querySelector('.tag'),own:!!p.poly});if(!p.poly)box.push({x:c.x-11,y:c.y-11,w:22,h:22,p})}
 vis.sort((a,b)=>(a.p.k==='p')-(b.p.k==='p')||a.p.i-b.p.i);
 for(const {p,c,t,own} of vis){const w=t.offsetWidth,h=t.offsetHeight;let ok=null;
  for(const [dx,dy] of own?[[-w/2,-h/2],[-w/2,-h*1.4],[-w/2,h*.4]]:[[15,-h/2],[-w-15,-h/2],[-w/2,15],[-w/2,-h-15],[28,-h/2],[-w-28,-h/2],[-w/2,28],[-w/2,-h-28]]){const x=c.x+dx,y=c.y+dy;
   if(box.some(o=>o.p!==p&&!(p.k==='r'&&o.p)&&x<o.x+o.w+3&&o.x<x+w+3&&y<o.y+o.h+3&&o.y<y+h+3)||x<0||x+w>S.x)continue;ok=[dx,dy];box.push({x,y,w,h});break}
  t.classList.toggle('no',!ok);if(ok){t.style.left=ok[0]+9+'px';t.style.top=ok[1]+9+'px'}}
}
const G=[...new Set(PLACES.map(p=>p.group))];
$('groups').innerHTML=G.map((g,i)=>`<label><input type="checkbox" id="g${i}" checked> ${g}</label>`).join('');
function filter(){const q=$('q').value.trim().toLowerCase();
 shown=PLACES.filter(p=>$('g'+G.indexOf(p.group)).checked&&(!$('sure').checked||p.sure===1)&&(!q||[p.name,p.real,p.q,p.note].join(' ').toLowerCase().includes(q)));
 cluster.clearLayers();cluster.addLayers(shown.filter(p=>p.k==='p').map(p=>p.m));
 let h='',g='';for(const p of shown){if(p.group!==g)h+=`<h2>${g=p.group}</h2>`;h+=`<div class="row"><button data-i="${p.i}"><b>${p.name}</b><span>${p.real}</span></button><a class="src" target="_blank" rel="noopener" href="${p.source}" aria-label="Источник для ${p.name}">${p.sourceName}</a></div>`}
 $('list').innerHTML=h||'<p style="padding:0 8px">Ничего не нашлось. Попробуйте другое название.</p>';$('count').textContent=shown.length;layers()}
function go(p){press('');const z=p.k==='p'?(p.group==='Леонида'||p.group==='За пределами Флориды'?14:17):p.k==='d'?14:10;
 if(innerWidth<=760)panel(false);
 map.once('moveend',()=>{layers();p.k==='p'?cluster.zoomToShowLayer(p.m,()=>p.m.openPopup()):p.m.openPopup()});
 map.setView([p.lat,p.lng],z===map.getZoom()?z+.5:z,{animate:false})}
function panel(on){$('panel').hidden=!on;$('open').setAttribute('aria-expanded',on);tags()}
const press=v=>document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
$('open').onclick=()=>panel($('panel').hidden);$('close').onclick=()=>panel(false);
$('list').onclick=e=>{const b=e.target.closest('button');if(b)go(PLACES[b.dataset.i])};
$('q').oninput=()=>{if($('q').value)$('panel').hidden=false;filter()};
$('q').onkeydown=e=>{if(e.key==='Enter'&&shown[0])go(shown[0])};
$('groups').onchange=$('sure').onchange=filter;
$('views').onclick=e=>{const v=e.target.dataset.v;if(!v)return;map.closePopup();map.fitBounds(V[v],{animate:!calm});press(v)};
map.fitBounds(V.miami);press('miami');filter();
map.on('zoomend',layers);map.on('moveend resize',tags);cluster.on('animationend',tags);map.on('dragstart',()=>press(''));
document.fonts&&document.fonts.ready.then(tags);
}

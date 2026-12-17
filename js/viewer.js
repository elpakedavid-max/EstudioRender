// Visor de imágenes a pantalla completa: se usa en la app y va incrustado en la presentación del cliente.
// Abre cualquier imagen sin deformarla, pasa de una a otra (deslizar, flechas, miniaturas),
// amplía con doble toque o pellizco y permite compartir, descargar o copiar la imagen abierta.
// Se exporta como texto (CSS + script sin dependencias) para poder meterlo tal cual en el archivo HTML del cliente.

export const VIEWER_CSS = `
.erv{position:fixed;inset:0;z-index:2147483000;background:#0b0b0b;color:#fff;display:none;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.erv.on{display:flex}
.erv-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;background:linear-gradient(#000c,#0000);position:absolute;left:0;right:0;top:0;z-index:3;transition:opacity .3s}
.erv-info{flex:1;min-width:0;line-height:1.25}
.erv-info b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.erv-info small{opacity:.7;font-size:12px}
.erv button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;height:42px;min-width:42px;padding:0 14px;font:600 14px inherit;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:6px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.erv button:active{background:rgba(255,255,255,.28)}
.erv .erv-x{font-size:20px;padding:0}
.erv-stage{position:absolute;inset:0;overflow:hidden;touch-action:none;display:flex;align-items:center;justify-content:center}
.erv-stage img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;transform-origin:0 0;will-change:transform;-webkit-user-drag:none;pointer-events:none}
.erv-stage.white{background:#fff}
.erv-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:48px;height:48px!important;padding:0!important;font-size:26px!important;transition:opacity .3s}
.erv-prev{left:10px}.erv-next{right:10px}
.erv-thumbs{position:absolute;left:0;right:0;bottom:0;z-index:3;display:flex;gap:6px;overflow-x:auto;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(#0000,#000c);scrollbar-width:none;transition:opacity .3s}
.erv-thumbs::-webkit-scrollbar{display:none}
.erv-thumbs img{height:54px;width:72px;object-fit:cover;border-radius:6px;opacity:.55;flex:none;cursor:pointer;border:2px solid transparent;background:#222}
.erv-thumbs img.cur{opacity:1;border-color:#fff}
.erv.zoomed .erv-thumbs,.erv.zoomed .erv-nav,.erv.hideui .erv-top,.erv.hideui .erv-thumbs,.erv.hideui .erv-nav{opacity:0;pointer-events:none}
.erv-toast{position:absolute;left:50%;bottom:90px;transform:translateX(-50%);background:#fff;color:#111;padding:10px 16px;border-radius:999px;font-size:14px;z-index:4;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
.erv-toast.on{opacity:1}
@media (max-width:560px){.erv .erv-lbl{display:none}.erv button{padding:0 12px}}
`;

export const VIEWER_JS = String.raw`(function(){
if(window.ERViewer)return;
var el,stage,img,thumbs,info,tst,items=[],i=0,files={},s=1,tx=0,ty=0,pts=new Map(),start=null,lastTap=0,pushed=false;
function q(c){return el.querySelector(c)}
function build(){
  el=document.createElement('div');el.className='erv';el.setAttribute('role','dialog');el.setAttribute('aria-label','Visor de imágenes');
  el.innerHTML='<div class="erv-stage"><img alt=""></div>'+
  '<div class="erv-top"><div class="erv-info"><b></b><small></small></div>'+
  '<button class="erv-share" title="Compartir">⤴<span class="erv-lbl">Compartir</span></button>'+
  '<button class="erv-dl" title="Guardar">⬇<span class="erv-lbl">Guardar</span></button>'+
  (window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write?'<button class="erv-copy" title="Copiar imagen">⧉<span class="erv-lbl">Copiar</span></button>':'')+
  '<button class="erv-x" title="Cerrar (Esc)">✕</button></div>'+
  '<button class="erv-nav erv-prev" aria-label="Anterior">‹</button><button class="erv-nav erv-next" aria-label="Siguiente">›</button>'+
  '<div class="erv-thumbs"></div><div class="erv-toast"></div>';
  document.body.appendChild(el);
  stage=q('.erv-stage');img=stage.querySelector('img');thumbs=q('.erv-thumbs');info=q('.erv-info');tst=q('.erv-toast');
  q('.erv-x').onclick=close;
  q('.erv-prev').onclick=function(e){e.stopPropagation();go(i-1)};
  q('.erv-next').onclick=function(e){e.stopPropagation();go(i+1)};
  q('.erv-share').onclick=share;q('.erv-dl').onclick=save;
  var cp=q('.erv-copy');if(cp)cp.onclick=copy;
  thumbs.onclick=function(e){var t=e.target.closest('img');if(t)go(+t.dataset.k)};
  stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',move);
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('wheel',function(e){e.preventDefault();zoomAt(e.clientX,e.clientY,s*(e.deltaY<0?1.15:1/1.15))},{passive:false});
  document.addEventListener('keydown',function(e){if(!el.classList.contains('on'))return;
    if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(i+1);else if(e.key==='ArrowLeft')go(i-1);});
  window.addEventListener('popstate',function(){if(el.classList.contains('on')){pushed=false;close()}});
  window.addEventListener('resize',function(){if(el.classList.contains('on'))reset()});
}
function toast(m){tst.textContent=m;tst.classList.add('on');clearTimeout(tst._t);tst._t=setTimeout(function(){tst.classList.remove('on')},2200)}
function nameOf(it,type){var b=(it.name||it.caption||'imagen').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'imagen';
  var ext=/png/.test(type)?'png':/webp/.test(type)?'webp':'jpg';return b+'.'+ext}
function fileOf(k){ // se prepara al mostrar la imagen: así compartir funciona al primer toque en iPhone/iPad
  if(!files[k])files[k]=fetch(items[k].src).then(function(r){return r.blob()}).then(function(b){var f=new File([b],nameOf(items[k],b.type),{type:b.type||'image/jpeg'});files[k].ready=f;return f});
  return files[k]}
function apply(){img.style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')';el.classList.toggle('zoomed',s>1.01)}
function reset(){s=1;tx=0;ty=0;apply()}
function clamp(){var w=stage.clientWidth,h=stage.clientHeight;
  if(s<=1){s=1;tx=0;ty=0;return}
  tx=Math.min(0,Math.max(w-w*s,tx));ty=Math.min(0,Math.max(h-h*s,ty))}
function zoomAt(x,y,ns){ns=Math.max(1,Math.min(5,ns));var r=stage.getBoundingClientRect();x-=r.left;y-=r.top;
  tx=x-(x-tx)*ns/s;ty=y-(y-ty)*ns/s;s=ns;clamp();apply()}
function down(e){stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1){start={x:e.clientX,y:e.clientY,tx:tx,ty:ty,t:Date.now(),moved:false}}
  if(pts.size===2){var a=[].concat(Array.from(pts.values()));start={pinch:true,d:dist(a),s:s,cx:(a[0].x+a[1].x)/2,cy:(a[0].y+a[1].y)/2,tx:tx,ty:ty}}}
function dist(a){return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}
function move(e){if(!pts.has(e.pointerId)||!start)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(start.pinch&&pts.size===2){var a=Array.from(pts.values());var ns=Math.max(1,Math.min(5,start.s*dist(a)/start.d));
    var r=stage.getBoundingClientRect(),cx=start.cx-r.left,cy=start.cy-r.top;
    tx=cx-(cx-start.tx)*ns/start.s;ty=cy-(cy-start.ty)*ns/start.s;s=ns;clamp();apply();return}
  var dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>6)start.moved=true;
  if(s>1){tx=start.tx+dx;ty=start.ty+dy;clamp();apply()}
  else{img.style.transform='translate('+dx+'px,0)'}}
function up(e){pts.delete(e.pointerId);if(!start)return;
  if(start.pinch){if(pts.size<2){start=null;if(s<1.05)reset()}return}
  var dx=e.clientX-start.x,dy=e.clientY-start.y,dt=Date.now()-start.t;
  if(s<=1&&start.moved){img.style.transform='';if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(dx<0?i+1:i-1);else if(dy>120&&Math.abs(dy)>Math.abs(dx))close()}
  else if(!start.moved&&dt<300){var now=Date.now();
    if(now-lastTap<320){lastTap=0;clearTimeout(up._t);if(s>1)reset();else zoomAt(e.clientX,e.clientY,2.5)}
    else{lastTap=now;up._t=setTimeout(function(){el.classList.toggle('hideui')},330)}}
  start=null}
function go(k){if(!items.length)return;i=(k+items.length)%items.length;var it=items[i];
  img.src=it.src;img.alt=it.caption||'';reset();stage.classList.toggle('white',!!it.white);
  info.querySelector('b').textContent=it.caption||it.name||'Imagen';
  info.querySelector('small').textContent=items.length>1?(i+1)+' de '+items.length:'';
  Array.prototype.forEach.call(thumbs.children,function(t,n){t.classList.toggle('cur',n===i)});
  var c=thumbs.children[i];if(c&&c.scrollIntoView)c.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
  var nav=items.length>1;q('.erv-prev').style.display=q('.erv-next').style.display=thumbs.style.display=nav?'':'none';
  fileOf(i);}
function open(list,k){if(!el)build();(document.fullscreenElement||document.webkitFullscreenElement||document.body).appendChild(el);items=list||[];files={};
  thumbs.innerHTML=items.map(function(it,n){return '<img data-k="'+n+'" src="'+it.src+'" alt="">'}).join('');
  el.classList.remove('hideui');el.classList.add('on');document.documentElement.style.overflow='hidden';go(k||0);
  try{history.pushState({erv:1},'');pushed=true}catch(e){pushed=false}}
function close(){if(!el||!el.classList.contains('on'))return;el.classList.remove('on');document.documentElement.style.overflow='';
  if(pushed){pushed=false;try{history.back()}catch(e){}}}
function share(e){e&&e.stopPropagation();var it=items[i],p=fileOf(i),f=p.ready;
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:it.caption||it.name||''}).catch(function(err){if(err.name!=='AbortError')save()});return}
  if(!f){p.then(function(){toast('Listo, pulsa otra vez Compartir')});return}
  save();toast('Este navegador no comparte archivos: se ha guardado la imagen')}
function save(e){e&&e.stopPropagation();fileOf(i).then(function(f){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast('Imagen guardada')})}
function copy(e){e&&e.stopPropagation();fileOf(i).then(function(f){
  var toPng=f.type==='image/png'?Promise.resolve(f):createImageBitmap(f).then(function(bm){var c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);return new Promise(function(r){c.toBlob(r,'image/png')})});
  return toPng.then(function(png){return navigator.clipboard.write([new ClipboardItem({'image/png':png})])})}).then(function(){toast('Imagen copiada: pégala en WhatsApp, correo…')}).catch(function(){toast('No se pudo copiar; usa Guardar')})}
window.ERViewer={open:open,close:close};
})();`;

// Para la app: carga el visor una vez y lo abre.
let loaded = false;
export function openViewer(items, index = 0) {
  if (!loaded) {
    const st = document.createElement('style'); st.textContent = VIEWER_CSS; document.head.append(st);
    const sc = document.createElement('script'); sc.textContent = VIEWER_JS; document.head.append(sc);
    loaded = true;
  }
  window.ERViewer.open(items, index);
}

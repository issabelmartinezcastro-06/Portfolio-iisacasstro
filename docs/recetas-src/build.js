const fs=require('fs'),path=require('path');
const root='C:/Users/isabe/Desktop/Proyectos/Skills claude/';
const src=root+'recetas-src/';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');
const kinds={lanyard:["Tarjeta","Una credencial colgante con cuerda física: cae, se lanza y gira.","#0f1f10"],versiones:['Sección','Historial de versiones con una línea de días que sigue tu scroll.','#0f1f10'],mapa:['Sección','Elige un proyecto y se iluminan sus herramientas, unidas por líneas.','#0f1f10'],deslizador:['Botón','Desliza hasta el final y se abre tu correo.','#0f1f10'],pendulo:['Cabecera','Un cordón que se balancea y parte la cabecera en normal y negativo.','#ffffff'],contador:['Tarjeta','Días, horas y segundos hasta la próxima clase, en cada zona horaria.','#f1ecf8'],lista:['Sección','Lista de proyectos: al pasar por cada uno cambia su vista previa.','#0f1218'],terminal:['Ventana','Una terminal que teclea y ejecuta un comando, en bucle.','#0a110c'],editor:['Ventana','Tu perfil escrito como código, con líneas que entran una a una.','#0f1f10'],mar:['Fondo','Un mar en canvas donde un pez salta, con cinco niveles hasta la tormenta.','#0f1f10']};
const thumbH={lanyard:600,versiones:560,mapa:599,deslizador:221,pendulo:528,contador:423,lista:661,terminal:308,editor:421,mar:560};
const order=['mapa','deslizador','pendulo','contador','lista','terminal','editor','mar','versiones','lanyard'];
const extra={
  mapa:{demoTitle:'mapa-herramientas.html',frameH:700,sumHtml:'HTML de ejemplo (izquierda + mapa)',
    hint:'Pasa el ratón por un proyecto (o haz clic para fijarlo) y acerca el ratón a las fichas. En el ejemplo los logos son iniciales: pon tus SVG.',
    demoCss:'.stack{padding:40px 28px}@media(min-width:760px){.stack{grid-template-columns:5fr 7fr}}',
    demoHtml:h=>h.replace(/<img[^>]*src="icons\/([a-z]+)\.svg"[^>]*>/g,(m,n)=>'<span class="tool__mono">'+n[0].toUpperCase()+n[1]+'</span>')},
  deslizador:{demoTitle:'deslizador-contacto.html',frameH:260,sumHtml:'HTML de ejemplo',
    hint:'Arrastra el botón hasta el final. Aquí no abre ningún correo: en tu web abrirá el enlace de data-href.',
    demoCss:'body{padding:24px 28px}.slide{margin-inline:0}',
    demoHtml:h=>h.replace(/data-href="mailto:[^"]*"/,'data-href="#demo"')},
  pendulo:{demoTitle:'cabecera-pendulo.html',frameH:480,sumHtml:'HTML de ejemplo',
    hint:'Agarra la carta y lánzala, o enfócala con el teclado y usa las flechas. El botón de la esquina pausa el balanceo.'},
  contador:{demoTitle:'cuenta-atras.html',frameH:380,sumHtml:'HTML de ejemplo',
    hint:'Cuenta hasta el próximo sábado a las 19:00 (hora de Santiago de Chile); la fecha de debajo sale en tu zona horaria.',
    demoCss:'body{padding:24px 16px}'},
  lista:{demoTitle:'lista-proyectos.html',frameH:600,sumHtml:'HTML de ejemplo',
    hint:'Pasa el ratón por las filas, enfócalas con el teclado o tócalas. Las capturas son degradados de ejemplo.'},
};
extra.terminal={demoTitle:'terminal.html',frameH:360,sumHtml:'HTML de ejemplo',
  hint:'Mira una vuelta entera: teclea el comando, suelta las líneas y sube la pantalla. Con «reducir movimiento» se queda la imagen final.',
  demoCss:'body{background:#0a110c;padding:32px 24px}.term{margin:0 auto}'};
extra.editor={demoTitle:'editor-codigo.html',frameH:420,sumHtml:'HTML de ejemplo',
  hint:'Pasa el ratón por las líneas: se resalta la de debajo. Las líneas entran una a una cuando la ventana llega a pantalla.',
  demoCss:'body{background:#0f1f10;padding:32px 24px}'};
extra.lanyard={demoTitle:'tarjeta-colgante.html',frameH:620,sumHtml:'HTML de ejemplo',hint:'Espera a que caiga, luego agárrala y lánzala; pulsa para darle la vuelta.',demoCss:'body{background:#0f1f10;padding:0}'};
extra.versiones={demoTitle:'versiones.html',frameH:560,sumHtml:'HTML de ejemplo',noResize:true,hint:'Haz scroll dentro de la ventana: cambia la versión activa y su punto en la línea. Pulsa un punto para saltar a esa versión.',demoCss:'body{min-height:0}'};
extra.mar={demoTitle:'mar-vivo.html',frameH:560,sumHtml:'HTML de ejemplo',
  hint:'Haz clic en el mar (o pulsa ↑ o Espacio con la ventana enfocada) para que el pez salte. Prueba los niveles 1 a 5.',
  demoCss:':root{--sea-h:560px}'};
const resizer=`(function(){var max=0;function send(){var h=Math.ceil(document.body.getBoundingClientRect().height);if(h>max){max=h;parent.postMessage({demoH:h},'*');}}
if(window.ResizeObserver)new ResizeObserver(send).observe(document.body);addEventListener('load',send);send();})();`;
const recipes=order.map(id=>{
  const d=src+id+'/', r=f=>fs.readFileSync(d+f,'utf8').replace(/\r\n/g,'\n');
  const meta=JSON.parse(r('meta.json'));
  return {...meta,...extra[id],id,prompt:r('prompt.txt'),html:r('html.html'),css:r('css.css'),js:r('js.js')};
});
// demos
fs.mkdirSync(root+'demos',{recursive:true});
for(const R of recipes){
  let body=(R.demoHtml?R.demoHtml(R.html):R.html).replace(/<script src="[^"]+"[^>]*><\/script>[^\n]*\n?/,'');
  const doc=`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ejemplo: ${esc(R.title)}</title>
<style>
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0}
body{display:flow-root;background:var(--bg,#fff);color:var(--ink,#111);font-family:system-ui,sans-serif}
${R.css}
${R.demoCss||''}
</style></head><body>
${body}
<script>
${R.js}
</script>
${R.noResize?'':'<script>'+resizer+'</script>'}
</body></html>
`;
  fs.writeFileSync(root+'demos/'+R.id+'-v2.html',doc);
}
const blk=(tab,label,code)=>`<div class="blk" data-tab="${tab}"><div class="blk-top"><b>${esc(label)}</b><button class="copy" type="button">Copiar</button></div><pre><code>${esc(code)}</code></pre></div>`;
const tile=R=>{
  const [kind,short,tbg]=kinds[R.id];
  return `      <button class="rtile ${R.cls}" type="button" data-id="${R.id}" data-title="${esc(R.title)}" data-file="${R.demoTitle}" data-demo="demos/${R.id}-v2.html" data-h="${R.frameH}" data-th="${thumbH[R.id]}" data-k="${R.k}">
        <span class="rwin"><span class="rbar" aria-hidden="true"><span class="win__dots"><i></i><i></i><i></i></span><span class="rfile">${R.demoTitle}</span></span>
        <span class="rshot" style="--tbg:${tbg}"><img src="demos/thumbs/${R.id}.jpg" alt="" width="940" height="${thumbH[R.id]}" loading="lazy"></span></span>
        <span class="rtext"><span class="rname">${esc(R.title)}</span><span class="rkind">${kind}</span><span class="rdesc">${esc(short)}</span></span>
      </button>
`;};
const tpl=R=>{
  const jsFile=(R.html.match(/<script src="([^"]+)"/)||[])[1]||'script.js';
  return `<template id="tpl-${R.id}"><p class="m-desc">${esc(R.desc)}</p><p class="m-hint">${esc(R.hint)}</p>${blk('Prompt','Prompt',R.prompt)}${blk('HTML','HTML',R.html)}${blk('CSS','CSS',R.css)}${blk('JS','JavaScript · '+jsFile,R.js)}</template>
`;};
let html=fs.readFileSync(root+'mis-skills.html','utf8');
const a=html.indexOf('<section id="recetas">'), b=html.indexOf('<section id="webs">');
const sec=`<section id="recetas">
    <div class="sec-head">
      <p class="eyebrow">${recipes.length} recetas · pasa el ratón y míralas moverse</p>
      <h2>Recetas para <span class="hl">reusar</span></h2>
      <p class="when">Haz clic en una ventana para abrir su ejemplo en grande, con el prompt y el código listos para copiar.</p>
    </div>
    <div class="rgrid">
${recipes.map(tile).join('')}    </div>
${recipes.map(tpl).join('')}  </section>

  `;
html=html.slice(0,a)+sec+html.slice(b);
// modal
const modal=`<!--modal-start-->
<div class="rmodal" id="rmodal" hidden>
  <div class="rmodal__panel" role="dialog" aria-modal="true" aria-labelledby="rm-title">
    <div class="rmodal__bar"><span class="win__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="rm-file" aria-hidden="true"></span><button type="button" class="rm-close">Cerrar ✕</button></div>
    <div class="rmodal__body"><h3 id="rm-title"></h3><div id="rm-content"></div></div>
  </div>
</div>
<!--modal-end-->
`;
if(html.includes('<!--modal-start-->')) html=html.replace(/<!--modal-start-->[\s\S]*?<!--modal-end-->\n?/,modal); else html=html.replace('<footer class="pad">',modal+'<footer class="pad">');
// CSS
const css=`/*win-start*/
/* pared de recetas: miniaturas con captura real, que se ven moverse al pasar el ratón */
.win__dots{display:flex;gap:6px;flex:none}
.win__dots i{width:12px;height:12px;border-radius:50%;border:2px solid var(--ink);background:var(--pink)}
.win__dots i:nth-child(2){background:var(--yellow)} .win__dots i:nth-child(3){background:var(--mint)}
.rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:44px 30px;padding-top:8px}
.rtile{position:relative;display:grid;gap:14px;align-content:start;text-align:left;background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;cursor:pointer;min-width:0}
.rtile::before{content:"";position:absolute;z-index:3;top:-10px;left:22px;width:88px;height:22px;background:var(--tape,var(--yellow));opacity:.88;transform:rotate(-3deg);border-radius:2px;transition:transform .35s}
.rtile:nth-child(even)::before{left:auto;right:22px;transform:rotate(4deg)}
.rwin{display:block;border:2px solid var(--ink);border-radius:12px;overflow:hidden;background:#fff;box-shadow:5px 5px 0 var(--ink-20);transform:rotate(var(--rot,-1deg));transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
.rtile:nth-child(even) .rwin{--rot:1deg}
.rtile:hover .rwin,.rtile:focus-visible .rwin{transform:rotate(0) translateY(-5px);box-shadow:9px 12px 0 var(--ink-20)}
.rtile:hover::before,.rtile:focus-visible::before{transform:rotate(0) translateY(-5px)}
.rtile:focus-visible{outline:none}
.rtile:focus-visible .rwin{outline:3px solid var(--royal);outline-offset:3px}
.rbar{display:flex;align-items:center;gap:10px;padding:7px 10px;background:var(--bar);border-bottom:2px solid var(--ink)}
.rbar .win__dots i{width:9px;height:9px;border-width:1.5px}
.rfile{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font:500 .7rem var(--f-mono);color:var(--ink-80)}
.rshot{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:var(--tbg,#111)}
.rshot img{display:block;width:100%;height:100%;object-fit:contain}
.rshot iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;pointer-events:none;opacity:0;transition:opacity .25s;background:var(--tbg,#111)}
.rshot iframe.on{opacity:1}
.rtext{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;padding-inline:4px}
.rname{font-family:var(--f-display);font-size:1.3rem;line-height:1.1;overflow-wrap:anywhere}
.rkind{font-size:.7rem;font-weight:800;text-transform:uppercase;letter-spacing:.12em;background:var(--tape,var(--yellow));padding:3px 10px;border-radius:999px;transform:rotate(2deg);white-space:nowrap}
.rdesc{grid-column:1 / -1;color:var(--ink-70);font-size:.95rem;font-weight:500}
.rtile:hover .rname{color:var(--royal)}
/* ventana grande con el ejemplo, el prompt y el código */
.rmodal{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:oklch(0.2 0.03 290 / .6)}
.rmodal[hidden]{display:none}
.rmodal__panel{width:min(1020px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:var(--bg);border:2px solid var(--ink);border-radius:16px;box-shadow:8px 8px 0 var(--ink-20);animation:rm-in .3s cubic-bezier(.2,.7,.2,1)}
@keyframes rm-in{from{opacity:0;transform:translateY(14px) scale(.97)}}
.rmodal__bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--bar);border-bottom:2px solid var(--ink)}
.rm-file{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font:500 .8rem var(--f-mono);color:var(--ink-80)}
.rm-close{font:inherit;font-size:.85rem;font-weight:800;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:999px;padding:6px 14px;cursor:pointer}
.rm-close:hover{background:var(--pink)} .rm-close:focus-visible{outline:3px solid var(--royal);outline-offset:2px}
.rmodal__body{display:grid;gap:16px;padding:clamp(16px,3vw,28px)}
.rmodal__body h3{font-family:var(--f-display);font-weight:400;font-size:clamp(1.7rem,4vw,2.4rem)}
#rm-content{display:grid;gap:16px;min-width:0}
.m-desc{max-width:70ch;color:var(--ink-80)} .m-hint{font-size:.9rem;font-weight:600;color:var(--ink-70)}
.win{border:2px solid var(--ink);border-radius:12px;overflow:hidden;background:#fff;box-shadow:6px 6px 0 var(--ink-20)}
.win__bar{display:flex;align-items:center;gap:12px;padding:8px 12px;background:var(--bar);border-bottom:2px solid var(--ink)}
.win__title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font:500 .78rem var(--f-mono);color:var(--ink-80)}
.win__live{flex:none;font:800 .68rem var(--f-body);text-transform:uppercase;letter-spacing:.12em;background:var(--mint);border:2px solid var(--ink);border-radius:999px;padding:2px 10px;transform:rotate(2deg)}
.win__frame{display:block;width:100%;border:0;background:#fff}
.blk[hidden]{display:none}
.rtabs{display:flex;flex-wrap:wrap;gap:8px}
.rtabs button{font:inherit;font-size:.9rem;font-weight:800;border:2px solid var(--ink-80);background:#fff;color:var(--ink);border-radius:999px;padding:6px 16px;cursor:pointer;transition:transform .2s}
.rtabs button:hover{transform:rotate(-2deg)}
.rtabs button[aria-selected="true"]{background:var(--yellow);border-color:var(--ink)}
.rtabs button:focus-visible{outline:3px solid var(--royal);outline-offset:2px}
.rm-note{font-size:.88rem;color:var(--ink-70);font-weight:500}
@media (max-width:640px){.win__live{display:none}.rmodal{padding:0}.rmodal__panel{max-height:100dvh;border-radius:0;border-width:0}}
@media (prefers-reduced-motion:reduce){.rmodal__panel{animation:none}.rwin,.rtile::before{transition:none}}
/*win-end*/`;
// JS
const js=`//win-start
addEventListener('message',function(e){
  var d=e.data; if(!d||typeof d.demoH!=='number') return;
  document.querySelectorAll('iframe.win__frame').forEach(function(f){ if(f.contentWindow===e.source) f.style.height=Math.min(Math.max(d.demoH,120),1600)+'px'; });
});
(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 1) al pasar el ratón, la miniatura se anima de verdad (un ejemplo vivo a la vez)
  document.querySelectorAll('.rtile').forEach(function(t){
    var shot=t.querySelector('.rshot'), fr=null;
    function place(){ if(!fr) return; var bw=shot.clientWidth,bh=shot.clientHeight,w=940,h=+t.dataset.th,s=Math.min(bw/w,bh/h);
      fr.style.left=((bw-w*s)/2)+'px'; fr.style.top=((bh-h*s)/2)+'px'; fr.style.transform='scale('+s+')'; }
    t.addEventListener('pointerenter',function(e){
      if(e.pointerType!=='mouse'||reduced||fr) return;
      fr=document.createElement('iframe'); fr.src=t.dataset.demo; fr.width=940; fr.height=t.dataset.th; fr.tabIndex=-1; fr.setAttribute('aria-hidden','true'); fr.title='';
      fr.addEventListener('load',function(){ if(fr) fr.classList.add('on'); }); shot.appendChild(fr); place();
    });
    t.addEventListener('pointerleave',function(){ if(fr){ fr.remove(); fr=null; } });
  });
  // 2) al hacer clic se abre la ventana grande con el ejemplo y las pestañas Prompt, HTML, CSS y JS
  var modal=document.getElementById('rmodal'); if(!modal) return;
  var panel=modal.querySelector('.rmodal__panel'), content=document.getElementById('rm-content'), ttl=document.getElementById('rm-title'), fileEl=modal.querySelector('.rm-file'), closeBtn=modal.querySelector('.rm-close'), last=null;
  function close(){ modal.hidden=true; content.textContent=''; document.documentElement.style.overflow=''; if(last) last.focus(); }
  function open(t){
    last=t; ttl.textContent=t.dataset.title; fileEl.textContent=t.dataset.file; content.textContent='';
    var frag=document.getElementById('tpl-'+t.dataset.id).content.cloneNode(true);
    var desc=frag.querySelector('.m-desc'), hint=frag.querySelector('.m-hint'), blks=[].slice.call(frag.querySelectorAll('.blk'));
    var win=document.createElement('div'); win.className='win';
    win.innerHTML='<div class="win__bar"><span class="win__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="win__title"></span><span class="win__live">En vivo</span></div>';
    win.querySelector('.win__title').textContent='ejemplo · '+t.dataset.file;
    var fr=document.createElement('iframe'); fr.className='win__frame'; fr.src=t.dataset.demo; fr.height=t.dataset.h; fr.title='Ejemplo en vivo: '+t.dataset.title; win.appendChild(fr);
    var tabs=document.createElement('div'); tabs.className='rtabs'; tabs.setAttribute('role','tablist');
    function pick(i){ blks.forEach(function(b,j){ b.hidden=j!==i; }); [].forEach.call(tabs.children,function(x,j){ x.setAttribute('aria-selected',String(j===i)); x.tabIndex=j===i?0:-1; }); }
    blks.forEach(function(b,i){ var x=document.createElement('button'); x.type='button'; x.setAttribute('role','tab'); x.textContent=b.dataset.tab; x.addEventListener('click',function(){pick(i);});
      x.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); var n=(i+(e.key==='ArrowRight'?1:blks.length-1))%blks.length; pick(n); tabs.children[n].focus(); } }); tabs.appendChild(x); });
    var note=document.createElement('p'); note.className='rm-note'; note.textContent='Pega el prompt en Claude Code dentro de tu proyecto y añade el código como referencia.';
    content.append(desc,win,hint,tabs); blks.forEach(function(b){content.appendChild(b);}); content.appendChild(note); pick(0);
    modal.hidden=false; panel.scrollTop=0; document.documentElement.style.overflow='hidden'; closeBtn.focus();
  }
  document.querySelectorAll('.rtile').forEach(function(t){ t.addEventListener('click',function(){ open(t); }); });
  closeBtn.addEventListener('click',close);
  modal.addEventListener('pointerdown',function(e){ if(e.target===modal) close(); });
  addEventListener('keydown',function(e){
    if(modal.hidden) return;
    if(e.key==='Escape'){ e.preventDefault(); close(); }
    else if(e.key==='Tab'){ var f=[].filter.call(panel.querySelectorAll('button,a[href],iframe,[tabindex]:not([tabindex="-1"])'),function(x){return !x.disabled&&x.offsetParent!==null;}); if(!f.length) return;
      var i=f.indexOf(document.activeElement); if(e.shiftKey&&i<=0){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&i===f.length-1){ e.preventDefault(); f[0].focus(); } }
  });
})();
//win-end
`;
const rep=(s,startM,endM,block,anchor)=>{
  const i=s.indexOf(startM);
  if(i>=0){const j=s.indexOf(endM,i)+endM.length;return s.slice(0,i)+block+s.slice(j);}
  const k=s.indexOf(anchor); if(k<0) throw new Error('anchor '+anchor);
  return s.slice(0,k)+block+'\n'+s.slice(k);
};
html=rep(html,'/*win-start*/','/*win-end*/',css,'/* webs */');
html=rep(html,'//win-start','//win-end\n',js,"var input = document.getElementById('filtro');");
// copiar: ahora por delegación (las pestañas se crean al abrir)
const copy=`//copy-start
document.addEventListener('click', function(e){
  var btn = e.target.closest('button.copy'); if (!btn) return;
  var code = btn.closest('.cmd, .blk').querySelector('code');
  var text = code.textContent;
  function done(){ btn.textContent = 'Copiado'; setTimeout(function(){ btn.textContent = 'Copiar'; }, 1400); }
  function fallback(){ var r = document.createRange(); r.selectNodeContents(code); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Pulsa Ctrl+C'; }
  try { navigator.clipboard.writeText(text).then(done, fallback); } catch(err){ fallback(); }
});
//copy-end
`;
if(html.includes('//copy-start')) html=html.replace(/\/\/copy-start[\s\S]*?\/\/copy-end\n/,copy);
else { const m=html.match(/document\.querySelectorAll\('button\.copy'\)\.forEach\(function\(btn\)\{[\s\S]*?\n\}\);\n/); if(!m) throw new Error('copy handler'); html=html.replace(m[0],copy); }
if(!html.includes('.skill, .rtile')){
  html=html.split("'.skill, a.tool, .builtin div'").join("'.skill, .rtile, a.tool, .builtin div'");
  html=html.replace("'.skill:not([hidden]), a.tool:not([hidden]), .builtin div:not([hidden])'","'.skill:not([hidden]), .rtile:not([hidden]), a.tool:not([hidden]), .builtin div:not([hidden])'");
}
fs.writeFileSync(root+'mis-skills.html',html);
fs.mkdirSync(root+'demos/thumbs',{recursive:true});
for(const R of recipes) fs.copyFileSync('C:/Users/isabe/AppData/Local/Temp/claude/s/629729214823/scratchpad/thumbs/'+R.id+'.jpg',root+'demos/thumbs/'+R.id+'.jpg');
console.log('ok',html.length,(html.match(/\.rtile/g)||[]).length);

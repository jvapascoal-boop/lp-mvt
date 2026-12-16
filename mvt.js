const $=id=>document.getElementById(id)
function toggleMenu(open){$('menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('show',open)}
$('menu').onclick=()=>toggleMenu(!$('nav').classList.contains('show'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})

const film=document.querySelector('video'),play=$('play'),progress=document.querySelector('.meter span')
if(film){function update(){play.textContent=film.ended?'Rever':film.paused?'Reproduzir':'Pausar'}
function tick(){progress.style.transform='scaleX('+(film.currentTime/film.duration||0)+')';if(!film.paused)requestAnimationFrame(tick)}
for(const ev of ['pause','play','ended'])film.addEventListener(ev,update)
film.addEventListener('playing',tick)
function run(){film.muted=true;film.play().catch(update)}
play.onclick=()=>film.paused?run():film.pause()
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)run()
}
const areas=[...document.querySelectorAll('.area')]
for(const a of areas){
 const b=a.querySelector('button')
 b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')
}
const search=document.querySelector('#areas input')
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
if(search)search.oninput=()=>{for(const a of areas)a.hidden=!norm(a.textContent).includes(norm(search.value));$('empty').hidden=areas.some(a=>!a.hidden)}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const dialog=$(b.dataset.open);dialog.showModal();dialog.scrollTop=0})
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
const track=document.querySelector('.track')
if(track){function scrollCards(i){track.scrollBy({left:i*(track.children[1].offsetLeft-track.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
$('back').onclick=()=>scrollCards(-1)
$('next').onclick=()=>scrollCards(1)
function sync(){$('back').disabled=track.scrollLeft<2;$('next').disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2}
track.onscroll=sync
new ResizeObserver(sync).observe(track)
sync()
}
document.querySelector('#news form').onsubmit=e=>{
 e.preventDefault()
 const form=e.target
 const body='Solicito o cadastro de '+form.querySelector('input').value+' na newsletter do MVT Advogados. Interesse em '+form.querySelector('select').value+'.'
 form.querySelector('[role=status]').textContent='Envie o pedido pelo seu aplicativo de e-mail. Se ele não abrir, escreva para contato@mvtadvogados.com.br.'
 location.href='mailto:contato@mvtadvogados.com.br?subject=Newsletter%20MVT&body='+encodeURIComponent(body)
}

if($('find')){
 const people=[...document.querySelectorAll('.profile')]
 $('find').oninput=()=>{people.forEach(p=>p.hidden=!norm(p.textContent).includes(norm($('find').value)));$('none').hidden=people.some(p=>!p.hidden)}
}
if($('contactform'))$('contactform').onsubmit=e=>{
 e.preventDefault()
 const txt=[...new FormData(e.target)].map(([k,v])=>k+' — '+v).join('\n')
 e.target.querySelector('[role=status]').textContent='Conclua o envio no seu aplicativo. Se ele não abrir, escreva para contato@mvtadvogados.com.br.'
 location.href='mailto:contato@mvtadvogados.com.br?subject=Contato%20pelo%20site&body='+encodeURIComponent(txt)
}
if($('prSearch')){
 const query=$('prSearch'),select=$('mobilePractice'),buttons=[...document.querySelectorAll('.picks button')],sheets=[...document.querySelectorAll('.sheet')]
 function display(i){
  sheets.forEach((sheet,k)=>{sheet.hidden=k!==i;buttons[k].setAttribute('aria-pressed',String(i===k))})
  select.value=String(i)
  $('noPractice').hidden=i!==-1
  select.disabled=i===-1
 }
 function filter(){
  const q=norm(query.value)
  let first=-1
  sheets.forEach((sheet,k)=>{
   const match=norm(sheet.querySelector('h2').textContent+' '+sheet.querySelector('ul').textContent+' '+sheet.querySelector('.lead').textContent).includes(q)
   buttons[k].hidden=!match;select.options[k].hidden=!match;select.options[k].disabled=!match
   if(match&&first===-1)first=k
  })
  display(first)
 }
 query.oninput=filter
 $('resetSearch').onclick=()=>{query.value='';filter();query.focus()}
 select.onchange=()=>display(Number(select.value))
 document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.pr)
  if(b.closest('.related')){query.value='';filter()}
  display(i)
  const y=sheets[i].getBoundingClientRect().top
  if(y<0||y>innerHeight*.6)sheets[i].scrollIntoView({block:'start'})
 })
}

if($('term')){
 const posts=[...document.querySelectorAll('[data-category]')]
 function applyFilters(){
  posts.forEach(p=>p.hidden=!!($('topic').value && p.dataset.category!==$('topic').value)||!norm(p.textContent).includes(norm($('term').value)))
  $('noResults').hidden=posts.some(p=>!p.hidden)
 }
 $('term').oninput=$('topic').onchange=applyFilters
 $('clearFilter').onclick=()=>{$('term').value='';$('topic').value='';applyFilters();$('term').focus()}
}
if($('printArticle'))$('printArticle').onclick=()=>window.print()
